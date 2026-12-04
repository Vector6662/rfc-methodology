// Single source of truth for the RFC schema.
// lint.mjs, scripts/generate-template.mjs and test/ all derive from this.

export const STATUS = ['Draft', 'Accepted', 'Implemented', 'Verified', 'Superseded'];

export const schema = {
  titleRequired: true,
  maxLines: 250,

  // File-naming conventions (advisory only). The linter identifies an RFC by
  // content — a Status metadata row (see lint.mjs looksLikeRfc) — not by name,
  // so phase / sub-docs with an established filename still validate.
  rfcFileName: { pattern: '^rfc-\\d{3}-.+\\.md$', example: 'rfc-001-my-decision.md' },
  reviewFileName: { pattern: '^review-rfc-\\d{3}-.+\\.md$', example: 'review-rfc-001-my-decision.md' },

  meta: [
    { key: 'Status', required: true, enum: STATUS },
    { key: 'Updated', required: false, placeholder: 'YYYY-MM-DD' },
    { key: 'Related', required: false, placeholder: '<links to other RFCs / code entry points>' },
  ],

  // Rendered as the template's top comment block (authoring guidance).
  foldingRules: [
    'State decisions positively ("what to do"); put "what NOT to do" in §3 or as a Decision\'s rejected alternative.',
    'A decision may be high-level or a load-bearing design choice (data model / flow / interfaces); record the choice and its why, but don\'t duplicate code — full schemas / signatures / steps stay in code, the source of truth for "how".',
    'Fold process into conclusion: keep only the "so …" plus one grounding fact; drop the "we worried X, then found Y" narrative.',
    'Facts must be traceable and falsifiable; mark anything unsourced as "inferred", never as established fact.',
    'Separate status (§5, changes) from facts (§4, stable); editing code normally touches only §5.',
    'One fact, one place — reference, do not copy.',
    'A functional RFC ≤150 lines is healthy; >250 triggers a warning.',
  ],
  statusMachine:
    'Draft → Accepted → Implemented → Verified (+ Superseded). '
    + 'Accepted = decided, maybe no code yet; Implemented = code + offline tests; Verified = passed in a real environment.',

  sections: [
    { n: 1, name: 'Background & Motivation', hint: 'Why this exists and the pain. State the problem, not the solution. 1–3 paragraphs.' },
    {
      n: 2, name: 'Decisions',
      hint: 'The core. One "### Decision N" per decision, with a positive short title.',
      repeat: {
        heading: 'Decision',
        minCount: 1,
        slots: [
          { label: 'Basis', required: true, hint: 'Verifiable fact / official behavior / measured result (reference §4); for trade-offs, name the dimensions weighed.' },
          { label: 'Rejected alternatives', severity: 'warn', hint: 'Considered X, rejected because Y; write "none" if there are none.' },
          { label: 'Side effects', required: false, hint: 'New cost / new constraint / required follow-up; delete this line if none.' },
        ],
      },
    },
    { n: 3, name: 'Scope & Non-goals', hint: 'In scope: … / Out of scope: … (the single home for every "what we do NOT do").' },
    { n: 4, name: 'Facts', hint: 'Traceable hard evidence: official links + key conclusions, measured samples, run IDs. The §2 "Basis" references here.' },
    {
      n: 5, name: 'Implementation Status',
      pre: [{ label: 'Overall', severity: 'warn', enum: STATUS }],
      repeat: {
        heading: 'Phase',
        minCount: 1,
        fields: [
          { label: 'Status', required: true, enum: STATUS },
          { label: 'Verification', required: true, hint: 'Acceptance criterion / test / real link' },
        ],
        // A phase block must not restate a decision.
        forbidTokens: ['**Basis**', 'Rejected alternatives', 'Side effects'],
      },
    },
    { n: 6, name: 'Open Questions', hint: 'Still needs external confirmation or a call; move into §2 or §4 once closed.' },
  ],
};
