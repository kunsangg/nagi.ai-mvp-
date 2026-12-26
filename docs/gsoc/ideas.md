# Project ideas (draft for GSoC 2028)

Nagi has not been accepted into GSoC. These ideas are also open to anyone who wants to contribute now.

Every idea needs a named mentor before we apply. Sizes are 90, 175 or 350 hours.

## 1. Full-text evidence with source links

Nagi's agents read only a paper's abstract, so they miss methods, results and limitations. Researchers
also need to check a claim against the exact passage it came from.

- **Outcomes:** open access papers are parsed into sections; Evidence and Gaps use the full text; each
  claim links to its source passage; a small test set measures accuracy.
- **Skills:** TypeScript, document parsing, basic retrieval
- **Size and difficulty:** 350 hours, hard
- **Mentors:** needed

## 2. Saved and shareable research canvases

Work on a canvas is lost when the page closes, and the Writer's Save button doesn't store anything yet.

- **Outcomes:** canvases and drafts persist between visits; import and export in a documented format;
  read-only sharing; tests for saving and loading.
- **Skills:** React, TypeScript, data modeling
- **Size and difficulty:** 175 hours, medium
- **Mentors:** needed

## 3. Better search ranking, with measurements

Search re-ranks results with simple title and abstract matching, which can hide foundational papers. We
need a way to tell whether a ranking change actually helps.

- **Outcomes:** a labeled query set and repeatable evaluation; an improved ranker compared with today's;
  results merged from a second source such as Semantic Scholar.
- **Skills:** TypeScript, information retrieval
- **Size and difficulty:** 175 or 350 hours, medium
- **Mentors:** needed

## 4. Local and pluggable AI models

AI features depend on two hosted providers and a fixed model list that goes stale. Some researchers can't
send unpublished work to a hosted service.

- **Outcomes:** a documented provider interface; support for a local model server; model choice through
  configuration; clear errors when a provider or model is unavailable.
- **Skills:** TypeScript, HTTP APIs, running local models
- **Size and difficulty:** 90 or 175 hours, easy to medium
- **Mentors:** needed

## 5. Reference manager integration

Researchers already keep libraries in tools such as Zotero. Nagi should fit into that workflow.

- **Outcomes:** BibTeX and RIS import and export; Zotero library sync; formatted citations in the Writer.
- **Skills:** TypeScript, REST APIs
- **Size and difficulty:** 175 hours, medium
- **Mentors:** needed

## 6. Accessible, tested canvas

The canvas relies on a mouse, and the project has no automated interface tests.

- **Outcomes:** keyboard navigation; a screen reader friendly list view of the graph; an accessibility
  audit with fixes; browser tests in CI.
- **Skills:** React, D3, accessibility, browser testing
- **Size and difficulty:** 175 hours, medium
- **Mentors:** needed

## Your own idea

Open an issue describing the research problem and discuss it with us before writing a proposal. Please
read the [AI policy](../../AI_POLICY.md) first.
