---
name: rfc
description: >-
  Write, update, or review an RFC (a design-decision document). Use when
  creating or editing any file under the project's rfcs/ directory, recording a
  design decision, or reviewing an implemented RFC. Ships templates and a
  zero-dependency linter.
---

# RFC skill

RFCs (design-decision documents) live in the project's root `rfcs/` directory.

## Naming

- RFC: `rfcs/rfc-NNN-<slug>.md` — `NNN` is a zero-padded 3-digit number; use the
  next unused one (rfc-001, rfc-002, …).
- Review: `rfcs/review-rfc-NNN-<slug>.md` — a review of the RFC with that number.

## Write an RFC

1. Copy this skill's `template.md` to `rfcs/rfc-NNN-<slug>.md`.
2. Fill it in. Structure and authoring rules live in the template's top comment.
3. Validate (see "Linter"); fix every ERROR.

## Review an RFC

**Only when the user explicitly asks. Never start a review on your own** — an RFC
having implemented phases is not, by itself, a signal to review it.

Once some or all of an RFC's phases are implemented, review the whole RFC against
reality in a separate document:

1. Copy this skill's `review-template.md` to `rfcs/review-rfc-NNN-<slug>.md`.
2. Log each finding as one entry: an ID, a status from the legend, and a short
   Problem / Analysis / Decision / Resolution. Keep it traceable — cite the
   commit/code path and which `Decision N` / `Phase N` it relates to.
3. A review drives the RFC: write accepted changes back into `rfc-NNN-…` and
   update its §5 phase statuses. Every DEFERRED finding must name where it goes.
4. Fold as you resolve: once a finding is DONE, collapse it to one-line
   Problem + Resolution (+ ref).

## Linter

- `lint.mjs` is in this skill's directory (zero-dependency Node).
- `node <this-skill-dir>/lint.mjs rfcs/*.md` validates any file that has a
  `| Status | … |` metadata row (i.e. an RFC) and skips the rest — reviews,
  overviews, drafts — with a `⊘` note. The filename does not matter.
- Marks: `✓` clean · `⚠` warnings only · `✗` has errors · `⊘` skipped. Fix every
  ERROR; WARNs are advisory. Exit code is `1` if any file has an ERROR.

## Notes

- A large or phased initiative may split into an overview plus per-phase
  sub-docs. Each sub-doc follows this schema and keeps its established filename;
  its `Related` row links the overview, design basis and review, and §6 may
  point to the review. The linter validates each by its Status row (see above).
- Do not hand-edit `template.md`; it is generated from `schema.mjs` (the single
  source of truth for the template and the linter).
- The review doc is a flexible log and is not schema-linted.
