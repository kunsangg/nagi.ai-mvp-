<div align="center">
  <img src="public/nagi-logo.png" alt="Nagi logo" width="120" height="120" />
  <h1>Nagi</h1>
  <p><strong>An open source, AI-assisted workspace for finding, mapping and synthesizing academic papers.</strong></p>

  [Try it](https://nagi-ai-mvp.vercel.app) · [Good first issues](https://github.com/kunsangg/nagi/contribute) · [Discussions](https://github.com/kunsangg/nagi/discussions) · [Contributing](CONTRIBUTING.md)

  <img src="docs/images/demo.gif" alt="Searching for papers in Nagi, opening one, and exploring related work on the map" width="800" />
</div>

Nagi puts papers on a visual canvas instead of in a chat thread. You search the
[OpenAlex](https://openalex.org) catalog, lay out related work as a graph, and use AI agents to
compare papers, look for gaps and draft a review.

Nagi is an early MVP, first built for the AMD Developer Hackathon: ACT II. Expect rough edges, and check
AI output against the papers themselves.

## Features

| Page | What it does |
|---|---|
| Search | Finds papers through OpenAlex and re-ranks them |
| Map | Shows a paper and related work as an interactive graph, with a canvas agent |
| Citations | Lists the papers that cite a work, and the ones it references |
| Compare | Builds a side-by-side comparison of papers |
| Evidence | Pulls data sources, metrics and claims from one paper's abstract |
| Gaps | Suggests limitations and open questions for one paper |
| Review | Drafts a literature review |
| Writer | Edits a draft with an AI assistant |

## Getting started

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/kunsangg/nagi.git
cd nagi
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Search can run without a key, but OpenAlex sometimes
rate-limits anonymous requests; a free `OPENALEX_API_KEY` avoids that. AI features need `GROQ_API_KEY` or
`FIREWORKS_API_KEY`. Put keys in `.env.local`.

## Project layout

```
src/app/            Pages, plus API routes in src/app/api/
src/components/     Shared UI
src/lib/ai/         AI provider client and canvas actions
src/lib/providers/  OpenAlex and Semantic Scholar clients
src/lib/utils/      Canvas layout helpers
src/types/          Shared types
```

Built with Next.js, React, TypeScript, Tailwind CSS and D3.

## Contributing

New here? Pick a [good first issue](https://github.com/kunsangg/nagi/contribute), or ask in
[Discussions](https://github.com/kunsangg/nagi/discussions). Start with [CONTRIBUTING.md](CONTRIBUTING.md),
and please also read the [AI policy](AI_POLICY.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Report
security problems as described in [SECURITY.md](SECURITY.md).

## License

[Apache License 2.0](LICENSE).
