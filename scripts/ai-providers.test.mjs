// node --test scripts/ai-providers.test.mjs
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { callAI } from '../src/lib/ai/providers.ts';

const realFetch = globalThis.fetch;
const realKey = process.env.GROQ_API_KEY;
let sent;

function mockResponses(...replies) {
  sent = [];
  globalThis.fetch = async (_url, init) => {
    sent.push(JSON.parse(init.body));
    const { status = 200, body } = replies[sent.length - 1];
    return new Response(JSON.stringify(body), { status });
  };
}

const ok = { body: { choices: [{ message: { content: '{"a":1}' } }] } };
const badJson = { status: 400, body: { error: { message: 'Failed to generate JSON.', code: 'json_validate_failed' } } };
const request = { messages: [{ role: 'user', content: 'hi' }], jsonMode: true, maxTokens: 100 };

beforeEach(() => { process.env.GROQ_API_KEY = 'test'; });
afterEach(() => {
  globalThis.fetch = realFetch;
  if (realKey === undefined) delete process.env.GROQ_API_KEY;
  else process.env.GROQ_API_KEY = realKey;
});

test('GPT-OSS models use low reasoning effort, others do not set it', async () => {
  mockResponses(ok, ok);
  await callAI('groq', { ...request, model: 'openai/gpt-oss-20b' });
  await callAI('groq', { ...request, model: 'some/other-model' });
  assert.equal(sent[0].reasoning_effort, 'low');
  assert.equal('reasoning_effort' in sent[1], false);
});

test('retries once when Groq rejects malformed JSON', async () => {
  mockResponses(badJson, ok);
  assert.equal((await callAI('groq', request)).content, '{"a":1}');
  assert.equal(sent.length, 2);
});

test('gives up after one retry', async () => {
  mockResponses(badJson, badJson);
  await assert.rejects(callAI('groq', request), /Failed to generate JSON/);
  assert.equal(sent.length, 2);
});

test('rate limits are not retried and do not leak account details', async () => {
  mockResponses({ status: 429, body: { error: { message: 'Rate limit reached in organization `org_123`' } } });
  await assert.rejects(callAI('groq', request), e => e.status === 429 && !e.message.includes('org_'));
  assert.equal(sent.length, 1);
});
