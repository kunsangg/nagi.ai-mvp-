# Contributing to Nagi

Bug reports, documentation, design and code are all welcome.

## Before you start

- For a small fix, open a pull request directly.
- For a feature or a large change, open an issue first so we can agree on the approach.
- Comment on an issue before you work on it, so two people don't do the same thing.

## Set up

Follow [Getting started](README.md#getting-started). You can work on search, the map and most of the UI
without AI keys. A free OpenAlex key helps if search is rate-limited.

## Make a change

1. Fork the repository and create a branch from `main`.
2. Keep the pull request to one topic.
3. Run the checks:

   ```bash
   npm run typecheck
   npm run build
   npx eslint path/to/files/you/changed
   ```

4. Explain what changed, why, and how you tested it. Add a screenshot for UI changes.

The type check and build must pass. The codebase still has older lint errors, so CI reports lint without
blocking on it. Please don't add new ones.

Never commit API keys, `.env.local`, or content you don't have the right to license.

## Licensing

Contributions are accepted under the project's [Apache License 2.0](LICENSE). You keep your copyright.

## AI tools

You may use them, within the [AI policy](AI_POLICY.md).
