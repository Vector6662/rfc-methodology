---
name: rfc
description: >-
  Write, update, or review an RFC (a design-decision document). Use when
  creating or editing any file under the project's rfcs/ directory, recording a
  design decision, or checking an RFC for conformance. Ships a template and a
  zero-dependency linter.
---

# RFC skill

RFCs (design-decision documents) live in the project's root `rfcs/` directory.
This skill gives you a starting template and a conformance linter.

## How to write an RFC

1. Copy this skill's `template.md` to `rfcs/<name>.md`.
2. Fill it in. The structure and authoring rules live in the template's top
   comment — follow them; they are not repeated here (one fact, one place).
3. Validate before finishing (see below); fix every ERROR.

## How to use the linter

- The linter is `lint.mjs`, in this skill's own directory (next to this file).
  It is zero-dependency Node and only needs `node` on PATH.
- Run it on your RFC (accepts several files or a glob):

  ```sh
  node <this-skill-dir>/lint.mjs rfcs/<name>.md
  ```

- Each file is marked `✓` (clean), `⚠` (warnings only), or `✗` (has errors):
  - **ERROR** — violates the schema. Fix and re-run until `✓`/`⚠`.
  - **WARN** — advisory, e.g. missing `Rejected alternatives`, a phase that
    restates a decision, or the doc exceeding 250 lines. Address if it applies.
- Exit code is `1` if any file has an ERROR, else `0`. Use it in CI if desired.

## Notes

- Do not hand-edit `template.md` to change the structure — it is generated from
  `schema.mjs`, which is the single source of truth for both the template and
  the linter.
