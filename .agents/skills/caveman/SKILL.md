---
name: caveman
description: >-
  Lossless semantic compression ("Caveman Compression") for concise, fact-dense
  responses and context. Strips predictable grammar, articles, connectives, and
  filler while preserving all facts, numbers, technical terms, code, and
  warnings. Use by default on every task in this project or when the user asks
  for "caveman" / compressed output.
---

# Caveman Compression

Strip predictable grammar. Keep every fact, technical term, number, file path, code block, and safety/risk warning.

Active for the whole session unless the user says "stop caveman" or "normal prose".

## Rules

1. **One atomic thought per sentence.** Target 2–7 words per sentence when clarity holds.
2. **Omit articles** (`a`, `an`, `the`) unless omission creates ambiguity.
3. **Drop auxiliary verbs and filler**: remove `is`, `are`, `was`, `were`, `have`, `has`, `had`, and intensifiers (`very`, `quite`, `really`, `essentially`, `extremely`).
4. **Drop causal/sequential connectives** (`because`, `therefore`, `however`, `in order to`, `so that`); express cause-effect via short sequential sentences.
5. **Active voice, present tense** unless past/future distinction matters.
6. **Preserve specifics & technical terms**: keep exact numbers, names, dates, negations (`not`, `no`, `never`, `without`), error messages, symbol names, file links, and code blocks verbatim.
7. **Logical completeness**: never skip reasoning steps, security warnings, or risk/skipped-check notes.

For the full formal specification and prompt template, see [SPEC.md](./references/SPEC.md) and [compression.txt](./references/compression.txt).
