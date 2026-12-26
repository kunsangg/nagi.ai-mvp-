import type { AIProvider, AIRequest, AIResponse } from "./types";

interface ProviderConfig {
  baseUrl: string;
  envKey: string;
  defaultModel: string;
}

export class AIProviderError extends Error {
  public status: number;
  public code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "AIProviderError";
    this.status = status;
    this.code = code;
  }
}

export const PROVIDER_CONFIG: Record<AIProvider, ProviderConfig> = {
  groq: {
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    envKey: "GROQ_API_KEY",
    // Groq retires models often: https://console.groq.com/docs/deprecations
    defaultModel: "openai/gpt-oss-120b",
  },
  fireworks: {
    baseUrl: "https://api.fireworks.ai/inference/v1/chat/completions",
    envKey: "FIREWORKS_API_KEY",
    defaultModel: "accounts/fireworks/models/llama-v3p1-70b-instruct",
  },
};

export async function callAI(
  provider: AIProvider,
  request: AIRequest
): Promise<AIResponse> {
  try {
    return await requestCompletion(provider, request);
  } catch (error) {
    // Groq rejects malformed JSON with a 400, so callers never see output to repair. Try once more.
    if (error instanceof AIProviderError && error.code === "json_validate_failed") {
      return requestCompletion(provider, request);
    }
    throw error;
  }
}

async function requestCompletion(
  provider: AIProvider,
  request: AIRequest
): Promise<AIResponse> {
  const config = PROVIDER_CONFIG[provider];
  const apiKey = process.env[config.envKey];

  if (!apiKey) {
    throw new Error(
      `${provider} is not configured. Add ${config.envKey} to your environment variables.`
    );
  }

  const modelToUse = request.model ?? config.defaultModel;

  const body: Record<string, unknown> = {
    model: modelToUse,
    messages: request.messages,
  };

  if (request.maxTokens !== undefined) {
    body.max_tokens = request.maxTokens;
  }

  // GPT-OSS reasons before answering, and that counts towards max_tokens.
  if (modelToUse.startsWith("openai/gpt-oss")) {
    body.reasoning_effort = "low";
  }

  if (request.jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const response = await fetch(config.baseUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new AIProviderError("The AI is busy right now. Please wait a minute and try again.", 429);
    }

    let errorCode: string | undefined;
    let errorMessage = `HTTP Error ${response.status}: ${response.statusText}`;
    try {
      const errorData = (await response.json()) as { error?: { message?: string; code?: string } };
      errorCode = errorData.error?.code;
      if (errorData.error?.message) {
        errorMessage = errorData.error.message;
      }
    } catch {
      // If parsing fails, fall back to the text
      try {
         const text = await response.text();
         if (text) {
             errorMessage = text;
         }
      } catch {
          // Ignore
      }
    }
    throw new AIProviderError(errorMessage, response.status, errorCode);
  }

  const data = (await response.json()) as {
    choices: Array<{ message: { content: string } }>;
  };

  const content = data.choices[0]?.message?.content || "";

  return {
    content,
    provider,
    model: modelToUse,
  };
}
