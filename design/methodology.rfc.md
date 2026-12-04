# The RFC methodology itself: motivation, decisions, scope

| | |
|---|---|
| Status | Accepted |
| Updated | 2026-12-04 |
| Related | prior-art.md (lineage/facts), background.md (AI-era survey & insights), madr-analysis.md (MADR mapping), ../skill/ (the deliverable) |

> This file documents the methodology using the methodology's own RFC format
> (dogfood). It conforms to the schema and passes `../skill/lint.mjs`.

## 1. Background & Motivation

Early RFCs mixed background, deliberation, repeated reviews, final conclusions and
implementation status into one 400–600 line document. Three pains:

- Every code change required re-reading the whole doc to find what to update → drift.
- The same "what NOT to do" was restated 3–5 times → bloat nobody reads.
- "We worried about X, then found Y" process narrative gave later readers (and models) no value.

Core thesis: **a document records decisions and facts, not the discussion; process is
folded into decisions and facts.** Goal: give a stable author one fixed structure so that
any (rotating) model can read and write it with zero learning — a human⇄model protocol,
not a history for humans.

## 2. Decisions

### Decision 1: Adopt a fixed six-section structure

Sections: Background → Decisions → Scope & Non-goals → Facts → Implementation Status → Open Questions.

**Basis**: a pragmatic merger of ADR + RFD + Diátaxis (see `prior-art.md`).
**Rejected alternatives**: free-form design doc — without fixed structure it cannot be linted and will drift.
**Side effects**: the author must start from a fixed skeleton (dissolved by `../skill/template.md`).

### Decision 2: Decision entries use four header-based slots, not a table

One `### Decision N` per decision, carrying Decision / Basis / Rejected alternatives / Side effects.

**Basis**: the Y-Statement form naturally covers these four; Diátaxis — a decision is explanation (header/prose), a fact is reference (table) (see `background.md`).
**Rejected alternatives**: table layout — unsuitable for prose-length "Basis".
**Side effects**: none.

### Decision 3: Slot names "Basis" (not "Rationale") and "Side effects" (not "Cost")

**Basis**: the slot's real content is verifiable fact / official behavior / measured result (+ weighing when a trade-off); "Rationale" skews subjective. "Side effects" takes MADR's broader Consequences semantics (new constraints / follow-ups, not only negative cost). See `madr-analysis.md` §3.1–3.2.
**Rejected alternatives**: Rationale; Drivers/factors; Facts (each rejection argued in `madr-analysis.md` §3.1).
**Side effects**: none.

### Decision 4: State decisions positively; "what NOT to do" goes to rejected alternatives or §3 Scope

**Basis**: a decision asserts "what to do". "Not choosing X" is classified by what X is: X is an alternative means to the same goal → Rejected alternatives; X is a whole separate responsibility → §3 Scope or rewrite as a positive decision. Recording negative information matters more under vibe coding — it stops agents re-proposing rejected options (context rot, see `background.md`).
**Rejected alternatives**: writing "do NOT do X" as a decision — inverts the semantics and cannot express "what to do".
**Side effects**: negative info can scatter → the single §3 home collects it.

### Decision 5: Status machine Draft→Accepted→Implemented→Verified (+Superseded), pushed down to phases

**Basis**: derived from ADR status enum and the Oxide RFD state machine; splitting Implemented/Verified cures the "code done ≠ verified" pain.
**Rejected alternatives**: Oxide's many states (prediscussion/ideation/discussion/…) — too heavy here.
**Side effects**: status must be maintained per phase.

### Decision 6: §5 Implementation Status is a phase list; each phase carries its own verification; phases do not restate decisions

**Basis**: the real unit of verification is the phase (independently verifiable vertical slices, cf. Spec Kit/Kiro); MADR's Confirmation becomes each phase's "Verification" (see `madr-analysis.md` §3.3).
**Rejected alternatives**: a decision-level Confirmation field — wrong verification granularity.
**Side effects**: models often copy decision conclusions into phases → caught by a rule + the linter.

### Decision 7: Name it RFC (document level) + Decision (unit, ADR-style); invent no new word

**Basis**: a name must be zero-lookup and self-explanatory; RFC's modern sense is "an internal, open-for-review design proposal" (drift evidence in `background.md`), and the content is essentially an ADR.
**Rejected alternatives**: CEDAR (an acronym adds cognitive load); brief (design brief = requirements intake, a semantic clash); context (too generic). See `background.md`.
**Side effects**: RFC carries a "proposal/snapshot" flavor → dissolved by the status machine making it a living doc.

### Decision 8: Deliver as a global Agent Skill; skill/ holds only instructions+template+linter, design/ holds the why

**Basis**: a skill's description is the only resident context, the body loads on demand = minimal footprint; a methodology is "implemented" only with a copyable artifact + an automated check (inspired by MADR's npm = template + markdownlint; four-layer model in `background.md`).
**Rejected alternatives**: submodule install (the author prefers a global install); putting design philosophy into the skill (adds context, misleads the model).
**Side effects**: skill and design are separated → avoid duplication via "reference, not copy".

### Decision 9: Number RFCs and reviews by filename (rfc-NNN, review-rfc-NNN); identify RFCs by content

**Basis**: numbering gives a stable short handle for cross-reference. But the linter identifies an RFC by content — a Status metadata row — not by filename, so a phase / sub-doc with an established name still validates (real multi-file RFCs can't always rename). Naming is therefore an advisory convention, not a linter gate.
**Rejected alternatives**: gating the linter on the `rfc-NNN-*` filename (skips legitimately-named sub-docs — found in real use); per-RFC subdirectories with internal numbered files (heavier); no numbering (hard to cross-reference).
**Side effects**: a non-RFC file that happens to carry a Status row would be validated — acceptable inside an rfcs/ directory.

### Decision 10: Reviews are a separate, non-schema-linted log, created once phases are implemented

**Basis**: real verification happens after implementation; an independent issue-tracking log keeps findings addressable and drives RFC updates (pattern proven in prior use). The linter skips review docs by name. A review is user-initiated — the model must not start one unprompted.
**Rejected alternatives**: fold review findings into the RFC itself (bloats it, mixes decisions with transient findings); schema-lint reviews (a flexible log gains little).
**Side effects**: a review and its RFC can drift → the review must write accepted changes back into the RFC.

### Decision 11: Decisions span the spectrum down to load-bearing design choices; full specs stay in code

**Basis**: code is the source of truth for "how", and design docs that mirror it rot through implementation/review/bug-fix; the durable, non-regenerable asset is the "why". A decision is one concept across architectural → design → implementation (Zimmermann, "ADR = Any Decision Record"); the test for §2 is a significance threshold — load-bearing (non-obvious / hard to reverse / its why would otherwise be lost) — not a category.
**Rejected alternatives**: a separate design-doc genre/section (rots, double-maintenance); sub-typing decisions as architectural/design/implementation (fuzzy boundaries, ceremony, no payoff).
**Side effects**: authors must judge "load-bearing"; a §2 folding rule encodes the threshold so any model applies it the same way.

## 3. Scope & Non-goals

- Governs only RFCs under each project's root `rfcs/` directory; not code comments, READMEs or commit messages.
- Does not force rewriting old docs; new docs follow this structure, old ones converge on their next substantive edit.
- No stable numbering, approval process or heavy toolchain; plain Markdown plus one zero-dependency linter.
- Design philosophy and discussion stay in this `design/`, not shipped with the skill.

## 4. Facts

Evidence is kept in one place each:

- Classical lineage and verified source quotes → `prior-art.md`
- AI-era survey and architectural insights (four-layer model, MADR-npm, RFC drift, brief clash, naming principle, three families) → `background.md`
- MADR 4.x section-by-section mapping → `madr-analysis.md`

## 5. Implementation Status

Overall:Implemented

### Phase 1: schema and template definition

- Status:Verified
- Verification: `../skill/template.md` is generated from `schema.mjs` and passes `lint.mjs`

### Phase 2: structural linter

- Status:Verified
- Verification: `lint.mjs` errors on broken fixtures and passes the template; covered by `../test/`

### Phase 3: skill packaging and global install

- Status:Implemented
- Verification: `skill/` is complete and `install.mjs` dry-run lists all targets; real global install and per-project adoption pending

## 6. Open Questions

- Introduce stable numbering (e.g. RFC-0001) for cross-references? Currently filenames are used.
- Converging the old `mmt-btp-iac/docs/rfc-*.md`: on their next substantive edit.
- License: to be decided.
