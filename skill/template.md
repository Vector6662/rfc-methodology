<!--
RFC authoring rules (delete this block once filled):
- State decisions positively ("what to do"); put "what NOT to do" in §3 or as a Decision's rejected alternative.
- A decision may be high-level or a load-bearing design choice (data model / flow / interfaces); record the choice and its why, but don't duplicate code — full schemas / signatures / steps stay in code, the source of truth for "how".
- Fold process into conclusion: keep only the "so …" plus one grounding fact; drop the "we worried X, then found Y" narrative.
- Facts must be traceable and falsifiable; mark anything unsourced as "inferred", never as established fact.
- Separate status (§5, changes) from facts (§4, stable); editing code normally touches only §5.
- One fact, one place — reference, do not copy.
- A functional RFC ≤150 lines is healthy; >250 triggers a warning.
Status machine: Draft → Accepted → Implemented → Verified (+ Superseded). Accepted = decided, maybe no code yet; Implemented = code + offline tests; Verified = passed in a real environment.
Validate: node <this skill dir>/lint.mjs <this file>
-->

# <one-line title: problem + solution>

| | |
|---|---|
| Status | Draft |
| Updated | YYYY-MM-DD |
| Related | <links to other RFCs / code entry points> |

## 1. Background & Motivation

<!-- Why this exists and the pain. State the problem, not the solution. 1–3 paragraphs. -->

<...>

## 2. Decisions

<!-- The core. One "### Decision N" per decision, with a positive short title. -->

### Decision 1: <...>

**Basis**:<Verifiable fact / official behavior / measured result (reference §4); for trade-offs, name the dimensions weighed.>
**Rejected alternatives**:<Considered X, rejected because Y; write "none" if there are none.>
**Side effects**:<New cost / new constraint / required follow-up; delete this line if none.>

## 3. Scope & Non-goals

<!-- In scope: … / Out of scope: … (the single home for every "what we do NOT do"). -->

<...>

## 4. Facts

<!-- Traceable hard evidence: official links + key conclusions, measured samples, run IDs. The §2 "Basis" references here. -->

<...>

## 5. Implementation Status

Overall:Draft

### Phase 1: <...>

- Status:Draft
- Verification:<Acceptance criterion / test / real link>

## 6. Open Questions

<!-- Still needs external confirmation or a call; move into §2 or §4 once closed. -->

<...>
