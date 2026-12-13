# DeepThinking MCP — API Reference

Complete reference for the DeepThinking MCP tool surface. For architecture and module layout see
the sibling architecture docs; for environment variables see `CLAUDE.md`.

---

## Table of Contents

1. [Overview](#overview)
2. [Shared thought fields](#shared-thought-fields)
3. [deepthinking_core](#deepthinking_core)
4. [deepthinking_standard](#deepthinking_standard)
5. [deepthinking_mathematics](#deepthinking_mathematics)
6. [deepthinking_temporal](#deepthinking_temporal)
7. [deepthinking_probabilistic](#deepthinking_probabilistic)
8. [deepthinking_causal](#deepthinking_causal)
9. [deepthinking_strategic](#deepthinking_strategic)
10. [deepthinking_analytical](#deepthinking_analytical)
11. [deepthinking_scientific](#deepthinking_scientific)
12. [deepthinking_engineering](#deepthinking_engineering)
13. [deepthinking_academic](#deepthinking_academic)
14. [deepthinking_session](#deepthinking_session)
15. [deepthinking_analyze](#deepthinking_analyze)
16. [Export formats](#export-formats)
17. [The legacy `deepthinking` tool](#the-legacy-deepthinking-tool)
18. [Input limits](#input-limits)
19. [npm package surface](#npm-package-surface)
20. [Source-verified facts](#source-verified-facts)
21. [Verification](#verification)

---

## Overview

DeepThinking MCP exposes its reasoning modes through the Model Context Protocol (MCP). A client
connects over stdio, completes the MCP `initialize` handshake, then calls tools by name through
`CallToolRequest`. `tools/list` returns 13 tools. A 14th tool, `deepthinking`, is
callable but hidden from `tools/list` (see
[The legacy `deepthinking` tool](#the-legacy-deepthinking-tool)).

### Request envelope

Every call is a JSON object matching one tool's input schema:

```json
{
  "name": "deepthinking_core",
  "arguments": {
    "mode": "deductive",
    "thought": "All humans are mortal. Socrates is human.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false
  }
}
```

The server validates `arguments` against a Zod schema before running any logic
(`src/tools/definitions.ts` maps each tool name to its Zod schema in `toolSchemas`). The JSON
Schema advertised by `tools/list` (`src/tools/json-schemas.ts`) is hand-written for client-side
display. The Zod schema (`src/tools/schemas/`) is the actual gate. Both schemas list the same
top-level fields for each tool, except the fields that the size cap leaves out of `tools/list` (pinned in `tests/unit/tools/schemas/advertised-omissions.ts`). They agree on the type, the enum members, the `required` list and
the length, count and numeric bounds of every nested string, array and number. They differ in two
details:

- The advertised JSON Schema sets `additionalProperties` to `false` for every tool except `deepthinking_academic` and `deepthinking_mathematics`. Those two roots are open, because their Zod schemas accept fields that `tools/list` does not list (the tool description names them). The Zod schema strips an
  unknown field and returns no error, so the server accepts a call with an unknown field and
  ignores the field.
- The Zod schema limits two things in a record (an object with dynamic keys). The two limits are
  the number of entries and the length of a key. Two records are `massFunction` and
  `events[].properties`. The advertised schema states neither limit. A call with too many entries
  passes the advertised schema and fails in the Zod schema.

The hand-written schema states the names, types, enums and descriptions. The bounds (`maxLength`,
`minLength`, `maxItems`, `minItems`, `minimum`, `maximum`) are not written twice. The server copies
each bound from the Zod schema onto the advertised schema when it loads the tool definitions
(`withZodBounds` in `src/tools/schema-bounds.ts`). A bound that the hand-written schema already
states is kept. The test `advertised-schema-conformance.test.ts` derives a JSON Schema from each
Zod schema and compares it with the advertised one at every depth.

**All inputs are bounded in the Zod schema.** Every free-text string, every array, and every record
(object with dynamic keys) carries a maximum size. A value in `events[].properties` of
`deepthinking_temporal` is a bounded string, a number, a boolean, `null`, or a bounded array of
those. A nested object is rejected there. The test `bounded-inputs.test.ts` fails on any string,
array or value of unknown type without a bound, for all 13 tools and for the legacy tool. See
[Input limits](#input-limits) for the concrete numbers.

### Response shape

A successful call returns:

```json
{
  "content": [
    { "type": "text", "text": "<JSON-encoded result, pretty-printed>" }
  ]
}
```

`content` is an array of MCP content blocks; this server returns one block, of type `text`. The
add-thought tools and `deepthinking_analyze` set `text` to a JSON string
(`JSON.stringify(response, null, 2)`). Among the `deepthinking_session` actions, `get_session` and
`export_all` return JSON, and `export` returns JSON in profile mode and in file mode. The actions
`summarize`, `switch_mode`, `recommend_mode` and `delete_session`, and `export` with a single
`exportFormat` in content mode, return plain text. Parse `content[0].text` as JSON only when the
section for that tool or action documents a JSON response. The exact shape of the parsed JSON
differs per tool and is documented in each section below.

### Error shape

On failure, the server returns:

```json
{
  "content": [
    { "type": "text", "text": "Error: <message>" }
  ],
  "isError": true
}
```

The server sets `isError: true` on every caught exception. Zod validation failures, unknown tool names, and runtime errors all take that path (`src/index.ts`, the `tools/call` handler's `catch` block). There is no structured error code; the message is the only detail. A client should treat
any response with `isError: true` as a failure regardless of what `content[0].text` says.

---

## Shared thought fields

Every "add a thought" tool extends the same base schema. The add-thought tools are all tools in this
document except `deepthinking_session` and `deepthinking_analyze`. The base schema is
`BaseThoughtSchema` in `src/tools/schemas/base.ts`. `baseThoughtProperties` in
`src/tools/json-schemas.ts` mirrors the base schema.
These fields are documented once here; each per-tool section below states only its
**mode-specific** fields on top of this base.

| Field | Type | Required | Description |
|---|---|---|---|
| `sessionId` | string | No | UUID of an existing session, as an earlier call returned it. Omit it to create a new session. The server returns an error for a value that is not a UUID and for a UUID that names no session. Bounded by `SessionIdSchema` (≤ 100 chars). |
| `thought` | string | **Yes** | The current thought or reasoning step. Non-empty. Bounded by `ThoughtTextSchema` (≤ 100,000 chars). |
| `thoughtNumber` | integer | **Yes** | Current thought number in sequence. Minimum 1. |
| `totalThoughts` | integer | **Yes** | Estimated total number of thoughts needed. Minimum 1. |
| `nextThoughtNeeded` | boolean | **Yes** | Whether another thought step is needed after this one. |
| `isRevision` | boolean | No | Whether this thought revises previous thinking. |
| `revisesThought` | string | No | ID of the thought being revised. Bounded by `IdSchema` (≤ 1,000 chars). |
| `revisionReason` | string | No | Explanation for why revision is needed. Bounded by `TextSchema` (≤ 10,000 chars). |
| `branchFrom` | string | No | ID of thought to branch from, for an alternative reasoning path. Bounded by `IdSchema`. |
| `branchId` | string | No | Identifier for this reasoning branch. Bounded by `IdSchema`. |
| `uncertainty` | number | No | Uncertainty about this thought, 0–1 (0 = certain, 1 = fully uncertain). The advisory validation confidence of the thought is multiplied by 1 minus this value. |
| `dependencies` | string[] | No | IDs of thoughts this one depends on. Array of `IdSchema`, ≤ 1,000 items. |
| `assumptions` | string[] | No | Key assumptions made in this thought. Array of `IdSchema`, ≤ 1,000 items. |

`thoughtNumber`, `totalThoughts`, and `nextThoughtNeeded` together let a client stream a multi-step
reasoning chain. Call the tool repeatedly with the same `sessionId`. Increment `thoughtNumber` each
time. Stop when `nextThoughtNeeded` is `false`.

The server stores `isRevision`, `revisesThought`, `revisionReason`, `branchFrom`, `branchId`,
`uncertainty`, `dependencies` and `assumptions` on the thought in every mode. A mode handler builds
its thought by hand and can leave one of the last six unset. `ModeHandlerRegistry.createThought`
then copies the value from the input. A value that the handler computed itself is kept. The server
runs no branch logic and no revision logic. The server does not create a branch. The server does
not replace the revised thought. The stored values are labels that the exporters and the client read. The field
`sessionId` selects the session that stores the thought and is not part of the thought.

Every "add a thought" tool requires a `mode` field. The enum values of `mode` differ per tool. Each
section below documents the enum values. Every "add a thought" tool also adds tool-specific fields
on top of the base set. Both the Zod schema and the advertised JSON Schema require `mode`.

The tables in this document list the fields that the server accepts. A mode handler can ignore an
accepted field. The rows for `deepthinking_mathematics` and `deepthinking_engineering` mark two
known groups. The test `field-reach.test.ts` finds every case. It changes one accepted field at a
time and checks that the stored thought changes in at least one mode of the tool. The list
`KNOWN_UNREACHED` in that test names each accepted field that no mode stores. The test fails when
a field joins the list or leaves it without a change to the list.

### Response shape for add-thought tools

Every tool that adds a thought (all tools except `deepthinking_session` and `deepthinking_analyze`)
returns the same response shape, parsed from `content[0].text`:

```jsonc
{
  "sessionId": "string",
  "thoughtId": "string",
  "thoughtNumber": 1,
  "mode": "deductive",
  "nextThoughtNeeded": false,
  "sessionComplete": true,   // true once the session holds a thought with nextThoughtNeeded false
  "totalThoughts": 1,        // number of thoughts now stored in the session
  "modeStatus": {
    "mode": "deductive",
    "isFullyImplemented": true,
    "hasSpecializedHandler": true,
    "note": "" // present only when the mode lacks a specialized handler, or is experimental
  },
  "validation": {},         // advisory validation; absent only when the session turns it off
  "proofAnalysis": {},      // advisory proof analysis; present only for a thought with proof content
  "decomposition": null,      // never present through the 13 tools (see below)
  "consistencyReport": null,  // never present through the 13 tools (see below)
  "gapAnalysis": null         // never present through the 13 tools (see below)
}
```

`sessionId` is either the ID you passed in, or a freshly created session ID when you omitted it.
`totalThoughts` is the number of thoughts now stored in the session. The response does not echo
the `totalThoughts` estimate of the request. `sessionComplete` is `true` once the session has stored a
thought with `nextThoughtNeeded` set to `false`.
`validation` is feedback from the mode validator on the stored thought. It never rejects the call.
When the validator ran, the object holds `available: true`, `isValid`, `confidence`, `issues`,
`totalIssues`, `issuesTruncated`, `strengthMetrics` and `suggestions`. The `issues` list holds at
most 20 entries, errors first, then warnings, then information. The `suggestions` list holds at
most 10 entries, without duplicates. A mode handler can replace
or ignore a value of the request. The handler records one sentence about the value in the
`inputWarnings` field of the stored thought. Each sentence appears in `issues` as a warning. The
field exists only on a thought that has a sentence. When no validator loads for
the mode, `issues` holds one warning, `No validator registered for thinking mode: <mode>`, and
`suggestions` lists the modes that have a validator. When the validator threw, the
object is `{ "available": false, "reason": "…" }`. The field is absent when the session sets
`enableValidation` to `false`. `proofAnalysis` is feedback on proof content. The `proofAnalysis` key is present only when the thought
holds proof content. The first case is a `mathematics` thought whose `proofSteps` has at least two entries. The second case is a `mathematics` thought whose `proofStrategy.steps` has at
least two entries. The third case is a `mathematics` or `formallogic` thought. Its `thoughtType` is
a proof-bearing type (`proof_construction` for `formallogic`), and its `thought` text holds at least
two statements. When the analysis ran, the object holds `available: true`, `source`, `decompositionSource`,
`theorem` (when known), `completeness`, `rigorLevel`, `maxDependencyDepth`, `gapCompleteness`,
`stepsAnalyzed`, `hasCircularReasoning`, `circularSummary`. The object also holds bounded lists
(`atoms`, `gaps`, `implicitAssumptions`, `suggestions`, `unjustifiedSteps`, `cycles`,
`inconsistencies`). The object also holds `totals` with the counts before truncation, and
`truncated`, with a flag for each capped list. The object also holds `extended` when the extended
analysis ran. When an analyser threw,
the object is `{ "available": false, "reason": "…" }`.
`modeStatus.note` explains when a mode is experimental or falls back to the generic handler. The
`modeStatus.note` key is absent when the mode is fully implemented with a specialized handler. `decomposition`,
`consistencyReport`, and `gapAnalysis` come from input fields that no tool schema declares, and
Zod strips undeclared keys. Through the 13 tools these three fields are therefore always absent:
they are `undefined`, which `JSON.stringify` drops from the output. They hold a value only for a
direct caller of the library.

Per-tool sections below describe only deviations from this shape. There are none among the 11
add-thought tools. The shape is identical across all 11 add-thought tools. Only the `mode` value and
the optional fields that populate differ.

---

## deepthinking_core

Fundamental reasoning modes: `inductive`, `deductive`, `abductive`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"inductive" \| "deductive" \| "abductive"` | **Yes** | all | Core reasoning mode. |
| `observations` | string[] | No | inductive, abductive | Specific cases observed. Array of `TextSchema` (≤ 10,000 chars each), ≤ 1,000 items. |
| `pattern` | string | No | inductive | Identified pattern. `TextSchema`. |
| `generalization` | string | No | inductive | General principle formed. `TextSchema`. |
| `confidence` | number | No | inductive | Strength of inference, 0–1. |
| `counterexamples` | string[] | No | inductive | Known exceptions. Array of `TextSchema`, ≤ 1,000 items. |
| `sampleSize` | integer | No | inductive | Number of observations. Minimum 1. |
| `premises` | string[] | No | deductive | General principles. Array of `TextSchema`, ≤ 1,000 items. |
| `conclusion` | string | No | deductive | Specific conclusion. `TextSchema`. |
| `logicForm` | string | No | deductive | Logic form, e.g. modus ponens, modus tollens. `TextSchema`. |
| `validityCheck` | boolean | No | deductive | Is the deduction logically valid? |
| `soundnessCheck` | boolean | No | deductive | Are the premises true? |
| `hypotheses` | object[] | No | abductive | Candidate explanations. Each item: `{ id: string, explanation: string, score?: number }`. `id` bounded by `IdSchema`, `explanation` by `TextSchema`. Array ≤ 500 items (`NESTED_ARRAY_ITEMS`). |
| `bestExplanation` | object | No | abductive | Best explanation chosen. Same shape as one `hypotheses` item. |
| `evidence` | object[] | No | abductive | Evidence about a hypothesis. Each item: `{ hypothesisId?: string, type?: "supporting" \| "contradicting" \| "neutral", description?: string, strength?: number }`. `strength` is from 0 to 1. Array ≤ 500 items. The handler stores `"neutral"` and 0.5 when `type` or `strength` is absent. |
| `evaluationCriteria` | object | No | abductive | `{ parsimony?, explanatoryPower?, plausibility?: number from 0 to 1, testability?: boolean }`. The handler stores 0.5 for an absent score and `true` for an absent `testability`. |

The advertised `inputSchema` sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — deductive

Request:

```json
{
  "name": "deepthinking_core",
  "arguments": {
    "mode": "deductive",
    "thought": "All humans are mortal. Socrates is human. Therefore Socrates is mortal.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "premises": ["All humans are mortal.", "Socrates is human."],
    "conclusion": "Socrates is mortal.",
    "logicForm": "modus ponens",
    "validityCheck": true,
    "soundnessCheck": true
  }
}
```

Response (`content[0].text`, parsed; shortened):

```json
{
  "sessionId": "a1b2c3d4-...",
  "thoughtId": "b4f1c2e8-...",
  "thoughtNumber": 1,
  "mode": "deductive",
  "nextThoughtNeeded": false,
  "sessionComplete": true,
  "totalThoughts": 1,
  "modeStatus": {
    "mode": "deductive",
    "isFullyImplemented": true,
    "hasSpecializedHandler": true
  },
  "validation": { /* advisory validation */ }
}
```

### Example — abductive

```json
{
  "name": "deepthinking_core",
  "arguments": {
    "mode": "abductive",
    "thought": "The lawn is wet. Best explanation: it rained overnight.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "observations": ["The lawn is wet.", "The sky is clear now.", "The car windshield is dry."],
    "hypotheses": [
      { "id": "h1", "explanation": "It rained overnight.", "score": 0.7 },
      { "id": "h2", "explanation": "The sprinkler ran.", "score": 0.3 }
    ],
    "bestExplanation": { "id": "h1", "explanation": "It rained overnight.", "score": 0.7 }
  }
}
```

---

## deepthinking_standard

Standard workflows: `sequential`, `shannon` (5-stage), `hybrid`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"sequential" \| "shannon" \| "hybrid"` | **Yes** | all | Thinking mode to use. |
| `stage` | `"problem_definition" \| "constraints" \| "model" \| "proof" \| "implementation"` | No | shannon only | Shannon methodology stage. |
| `activeModes` | string[] | No | hybrid only | Active sub-modes for hybrid mode. Array of `IdSchema`, ≤ 1,000 items. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — shannon

Request:

```json
{
  "name": "deepthinking_standard",
  "arguments": {
    "mode": "shannon",
    "stage": "constraints",
    "thought": "The system must operate within a 4GB memory budget and respond in under 200ms.",
    "thoughtNumber": 2,
    "totalThoughts": 5,
    "nextThoughtNeeded": true,
    "sessionId": "a1b2c3d4-..."
  }
}
```

Response shape is the [standard add-thought response](#response-shape-for-add-thought-tools), with
`"mode": "shannon"`.

---

## deepthinking_mathematics

Mathematics, physics and computability reasoning. The mode-specific fields cover proofs, LaTeX
models, tensors and conservation laws. Modes: `mathematics`, `physics`, `computability`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | `"mathematics" \| "physics" \| "computability"` | **Yes** | Mathematical reasoning mode. |
| `thoughtType` | string | No | Specific thought type for mathematics mode. Use `proof_decomposition`, `dependency_analysis`, `consistency_check`, `gap_identification`, or `assumption_trace` for proof analysis. `IdSchema` (≤ 1,000 chars). |
| `mathematicalModel` | object | No | `{ latex: string, symbolic: string, ascii?: string }`. `latex` and `symbolic` required; each `TextSchema` (≤ 10,000 chars). |
| `proofStrategy` | object | No | `{ type: ProofType, steps: string[] }`. `type` is one of `direct`, `contradiction`, `induction`, `construction`, `contrapositive`. `steps` is an array of `IdSchema` (≤ 1,000 items). Both fields required if the object is present. |
| `tensorProperties` | object | No | `{ rank: [number, number], components: string, latex: string, symmetries: string[], invariants: string[], transformation: "covariant" \| "contravariant" \| "mixed" }`. `rank`, `components`, `latex`, `transformation` required. |
| `physicalInterpretation` | object | No | `{ quantity: string, units: string, conservationLaws: string[] }`, all required. `quantity`/`units` are `IdSchema`; `conservationLaws` an `IdSchema[]` (≤ 1,000 items). |
| `proofSteps` | object[] | No | Structured proof steps. The handler stores it, and the proof analysis reads it as proof content. Each: `{ stepNumber: integer ≥ 1, statement: string, justification?: string, latex?: string, referencesSteps?: number[] }`. `statement`/`justification`/`latex` are `TextSchema`; `referencesSteps` ≤ 1,000 items. Array ≤ 500 items (`NESTED_ARRAY_ITEMS`). |
| `theorem` | string | No | The theorem being proved. The handler stores it, and the proof analysis reports it as `theorem`. `TextSchema`. |
| `hypotheses` | string[] | No | Starting hypotheses for the proof. The handler stores it. Array of `IdSchema`, ≤ 1,000 items. |
| `analysisDepth` | `"shallow" \| "standard" \| "deep"` | No | Depth of proof analysis. `shallow` leaves out `proofAnalysis.extended`. `standard`, `deep` and an absent field change nothing. |
| `includeConsistencyCheck` | boolean | No | Whether to run inconsistency detection. `false` leaves out `proofAnalysis.inconsistencies`. `true` and an absent field change nothing. |
| `traceAssumptions` | boolean | No | Whether to include assumption chain analysis. `false` leaves out `proofAnalysis.implicitAssumptions` and `extended.assumptions`. `true` and an absent field change nothing. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

In `computability` mode the tool has no mode-specific input field. The server accepts the shared
fields and `thoughtType`. The computability handler reads other fields, for example `machines` and
`decidabilityProof`. No tool schema declares those fields, so Zod strips them. The `physics` handler
reads `fieldTheoryContext`, which no tool schema declares either.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools). The proof analysis
comes from the thought itself, not from the six proof input fields above. When `mode` is `mathematics`, the response includes `proofAnalysis` if the thought carries proof
content. Proof content means either a `proofStrategy` with at least two `steps`, or a proof-type
`thoughtType` whose `thought` text holds at least two statements. The fields `decomposition`, `consistencyReport` and `gapAnalysis` stay
absent.

### Example — proof decomposition

Request:

```json
{
  "name": "deepthinking_mathematics",
  "arguments": {
    "mode": "mathematics",
    "thoughtType": "proof_decomposition",
    "thought": "Proving that sqrt(2) is irrational by contradiction.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "theorem": "sqrt(2) is irrational",
    "proofStrategy": {
      "type": "contradiction",
      "steps": [
        "Assume sqrt(2) = a/b in lowest terms",
        "Then 2b^2 = a^2, so a is even",
        "Write a = 2k, giving 2b^2 = 4k^2, so b is even",
        "Contradiction: a/b was not in lowest terms"
      ]
    },
    "proofSteps": [
      { "stepNumber": 1, "statement": "Assume sqrt(2) = a/b in lowest terms", "justification": "Proof by contradiction setup" },
      { "stepNumber": 2, "statement": "2b^2 = a^2", "justification": "Squaring both sides", "referencesSteps": [1] },
      { "stepNumber": 3, "statement": "a is even", "justification": "2 divides a^2 implies 2 divides a", "referencesSteps": [2] }
    ],
    "includeConsistencyCheck": true,
    "traceAssumptions": true,
    "analysisDepth": "standard"
  }
}
```

Response (`content[0].text`, parsed) follows the standard shape. `proofAnalysis` is present because
`proofSteps` holds three statements, so `source` is `proofSteps`. The three flags are on or standard, so
nothing is left out. No `decomposition`,
`consistencyReport` or `gapAnalysis` appears:

```jsonc
{
  "sessionId": "a1b2c3d4-...",
  "thoughtId": "b4f1c2e8-...",
  "thoughtNumber": 1,
  "mode": "mathematics",
  "nextThoughtNeeded": false,
  "sessionComplete": true,
  "totalThoughts": 1,
  "modeStatus": { "mode": "mathematics", "isFullyImplemented": true, "hasSpecializedHandler": true },
  "validation": { /* advisory validation */ },
  "proofAnalysis": { /* atoms, gaps, cycles, inconsistencies, extended analysis */ }
}
```

### Example — physics (tensor)

```json
{
  "name": "deepthinking_mathematics",
  "arguments": {
    "mode": "physics",
    "thought": "The stress-energy tensor is symmetric and its divergence vanishes (conservation of energy-momentum).",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "tensorProperties": {
      "rank": [0, 2],
      "components": "T_{mu nu}",
      "latex": "T_{\\mu\\nu}",
      "symmetries": ["T_{mu nu} = T_{nu mu}"],
      "invariants": ["trace"],
      "transformation": "covariant"
    },
    "physicalInterpretation": {
      "quantity": "stress-energy tensor",
      "units": "J/m^3",
      "conservationLaws": ["conservation of energy-momentum"]
    }
  }
}
```

---

## deepthinking_temporal

Timelines, Allen's interval algebra, event sequencing, and historical analysis. Modes: `temporal`,
`historical`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus a `mode` field and two
mode-specific groups of fields. All top-level object arrays below are bounded at 500 items (`NESTED_ARRAY_ITEMS`).
Scalar string fields inside those arrays use `IdSchema` (≤ 1,000 chars),
`NameSchema` (≤ 500 chars), or `TextSchema` (≤ 10,000 chars) as noted.

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | `"temporal" \| "historical"` | **Yes** | Temporal or historical reasoning mode. |

**Temporal-mode fields:**

| Field | Type | Description |
|---|---|---|
| `timeline` | object | `{ id, name, timeUnit, events: string[], startTime?: number, endTime?: number }`. `timeUnit` is one of `milliseconds, seconds, minutes, hours, days, months, years`. `id`/`name`/`timeUnit`/`events` required. |
| `events` | object[] | Temporal events. Each: `{ id, name, description, timestamp: number, type: "instant" \| "interval", duration?: number, properties?: record }`. `id`/`name`/`description`/`timestamp`/`type` required. `properties` is a bounded record (key `IdSchema`, ≤ 1,000 entries). Each value is a string (`TextSchema`), a number, a boolean, `null`, or an array of at most 1,000 of those. |
| `constraints` | object[] | Temporal constraints. Each: `{ id, type: "before" \| "after" \| "during" \| "overlaps" \| "meets" \| "starts" \| "finishes" \| "equals", subject: string, object: string, confidence: number 0–1 }`, all required. The advertised JSON Schema lists the same eight values. |
| `intervals` | object[] | Temporal intervals. Each: `{ id, name, start: number, end: number, contains?: string[], overlaps?: string[] }`, `id`/`name`/`start`/`end` required. |
| `relations` | object[] | Temporal relations, Allen's interval algebra. Each: `{ id, from, to, relationType, strength: number 0–1, delay?: number }`, all but `delay` required. `relationType` is one of `before, after, during, overlaps, meets, starts, finishes, equals, causes`. |

**Historical-mode fields:**

| Field | Type | Description |
|---|---|---|
| `thoughtType` | enum | Type of historical analysis: `event_analysis`, `source_evaluation`, `pattern_identification`, `causal_chain`, or `periodization`. The server rejects any other value. |
| `historicalEvents` | object[] | Each: `{ id, name, date: string \| { start, end, precision? }, location?, description?, actors?: string[], causes?: string[], effects?: string[], significance: "minor" \| "moderate" \| "major" \| "transformative", sources?: string[], tags?: string[] }`. `id`/`name`/`date`/`significance` required. `date.precision` is one of `exact, approximate, century, decade, year, month, day`. |
| `historicalSources` | object[] | Each: `{ id, title, type: "primary" \| "secondary" \| "tertiary", subtype?, author?, date?, reliability: number 0–1, bias?: { type, direction?, severity? }, corroboratedBy?: string[], contradictedBy?: string[] }`. `id`/`title`/`type`/`reliability` required. `subtype` is one of `document, artifact, oral, visual, archaeological, statistical`. `bias.type` is one of `political, religious, cultural, economic, nationalistic, ideological, personal`. |
| `periods` | object[] | Each: `{ id, name, startDate, endDate, characteristics: string[], keyEvents?, keyActors?, themes? }`. `id`/`name`/`startDate`/`endDate`/`characteristics` required. |
| `causalChains` | object[] | Each: `{ id, name, links: { cause, effect, mechanism?, confidence: number 0–1, evidence?: string[] }[], confidence: number 0–1, alternativeExplanations?: string[] }`. `id`/`name`/`links`/`confidence` required; each link's `cause`/`effect`/`confidence` required, `links` array ≤ 500 items. |
| `actors` | object[] | Each: `{ id, name, type: "individual" \| "group" \| "institution" \| "nation" \| "movement" \| "class", period?, roles?, motivations?, relationships?: { actorId, type, description? }[], significance? }`. `id`/`name`/`type` required. `relationships[].type` is one of `ally, rival, subordinate, superior, colleague, influenced_by, mentor, successor`, `relationships` array ≤ 500 items. |
| `historiographicalSchool` | string | Historiographical school of thought, e.g. Annales, Marxist, Postmodern. `IdSchema`. |
| `patterns` | object[] | Patterns across events: `{ id, name, type: cyclical\|linear\|dialectical\|contingent\|structural, instances: string[], description, confidence: 0..1, counterexamples?: string[] }`. ≤ 500 items. The handler stores the list as sent and detects patterns itself only when the list is absent or empty. |
| `interpretations` | object[] | `{ id, claim, school?, evidence: string[] (source IDs), counterarguments?: string[], confidence: 0..1, methodology? }`. ≤ 500 items. Stored as sent. |
| `methodology` | object | `{ approach: empiricist\|interpretive\|critical\|postmodern\|marxist\|annales\|microhistory\|quantitative, techniques: string[], limitations: string[], strengths: string[] }`. Stored as sent. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — temporal

```json
{
  "name": "deepthinking_temporal",
  "arguments": {
    "mode": "temporal",
    "thought": "Event B must occur before event C, and C overlaps with D.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "events": [
      { "id": "evt-b", "name": "Deploy", "description": "Deploy the service", "timestamp": 1000, "type": "instant" },
      { "id": "evt-c", "name": "Migration", "description": "Run data migration", "timestamp": 1100, "type": "interval", "duration": 300 },
      { "id": "evt-d", "name": "Cutover", "description": "Traffic cutover", "timestamp": 1300, "type": "instant" }
    ],
    "relations": [
      { "id": "r1", "from": "evt-b", "to": "evt-c", "relationType": "before", "strength": 1.0 },
      { "id": "r2", "from": "evt-c", "to": "evt-d", "relationType": "overlaps", "strength": 0.8 }
    ]
  }
}
```

### Example — historical

```json
{
  "name": "deepthinking_temporal",
  "arguments": {
    "mode": "historical",
    "thoughtType": "source_evaluation",
    "thought": "Evaluating primary vs. secondary sources for the 1969 moon landing.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "historicalSources": [
      { "id": "s1", "title": "NASA mission transcript", "type": "primary", "subtype": "document", "reliability": 0.95 },
      { "id": "s2", "title": "Retrospective documentary", "type": "secondary", "subtype": "visual", "reliability": 0.7 }
    ]
  }
}
```

---

## deepthinking_probabilistic

Bayesian updates, Dempster-Shafer belief reasoning, and stochastic processes. Modes: `bayesian`,
`evidential`, `stochastic`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"bayesian" \| "evidential" \| "stochastic"` | **Yes** | all | Probabilistic reasoning mode. |
| `priorProbability` | number 0–1 | No | bayesian | Prior probability before evidence. |
| `likelihood` | number 0–1 | No | bayesian | Likelihood of evidence given hypothesis. |
| `posteriorProbability` | number 0–1 | No | bayesian | Posterior probability after evidence. |
| `evidence` | string[] | No | bayesian | Evidence considered. Array of `IdSchema`, ≤ 1,000 items. |
| `hypotheses` | object[] | No | bayesian | `{ id, description, probability?: number 0–1 }`. `id`/`description` required. `id` is `IdSchema`, `description` is `TextSchema`. Array ≤ 500 items. |
| `frameOfDiscernment` | string[] | No | evidential | Frame of discernment for Dempster-Shafer theory. Array of `IdSchema`, ≤ 1,000 items. |
| `massFunction` | record | No | evidential | Mass function assignments: keys are `IdSchema`, values are numbers 0–1. Bounded record, ≤ 1,000 entries. |
| `beliefFunction` | record | No | evidential | Belief function values, same shape as `massFunction`. |
| `plausibilityFunction` | record | No | evidential | Plausibility function values, same shape as `massFunction`. |

**Stochastic-mode fields** (`mode: "stochastic"`; all optional):

| Field | Type | Description |
|---|---|---|
| `thoughtType` | string | Step label, `IdSchema`. The server accepts any value and gives a warning, not an error, for an unknown one. The advertised values are `process_definition`, `transition_analysis`, `steady_state_analysis`, `random_variable_definition`, `monte_carlo_simulation`, `convergence_analysis` and `hitting_time_analysis`. |
| `processType` | string | Kind of stochastic process. `IdSchema`. |
| `stepCount` | integer | Number of steps taken. Minimum 0. |
| `currentState` | string | Current state of the process. `IdSchema`. |
| `stateHistory` | string[] | States visited. Array of `IdSchema`, ≤ 1,000 items. |
| `markovChain` | object | `{ id?, name?, states?, transitions?, initialDistribution?, isIrreducible?, isErgodic?, period? }`. Each `states` item: `{ id?, name?, description?, probability?: number 0–1, isAbsorbing?, isTransient? }`. Each `transitions` item: `{ id?, fromState?, toState?, probability?: number 0–1, condition? }`. Both arrays ≤ 500 items. `initialDistribution` is a bounded record of numbers. `period` is an integer ≥ 1. |
| `randomVariables` | object[] | Each: `{ id?, name?, distribution?, parameters?: record<string, number>, samples?: number[], expectedValue?, variance? }`. `samples` ≤ 1,000 items. Array ≤ 500 items. |
| `simulations` | object[] | Monte Carlo runs. Each: `{ id?, iterations?: integer ≥ 0, mean?, variance?, confidenceInterval?: [number, number], samples?: number[] }`. `samples` ≤ 1,000 items. Array ≤ 500 items. |
| `simulationResults` | object[] | Alias of `simulations` with the same shape. The handler reads both. |

The field `thoughtType` also applies to `bayesian` and `evidential`. The field `beliefMasses` does
not exist: the Dempster-Shafer input is `massFunction`.

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — bayesian

```json
{
  "name": "deepthinking_probabilistic",
  "arguments": {
    "mode": "bayesian",
    "thought": "Updating belief that the service is down given a spike in error-rate alerts.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "priorProbability": 0.05,
    "likelihood": 0.9,
    "posteriorProbability": 0.32,
    "evidence": ["error-rate alert fired", "3 dependent services also alerting"],
    "hypotheses": [
      { "id": "h1", "description": "Service is down", "probability": 0.32 },
      { "id": "h2", "description": "Transient network blip", "probability": 0.68 }
    ]
  }
}
```

### Example — evidential

```json
{
  "name": "deepthinking_probabilistic",
  "arguments": {
    "mode": "evidential",
    "thought": "Combining sensor readings with Dempster-Shafer belief combination.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "frameOfDiscernment": ["intruder", "animal", "wind"],
    "massFunction": { "intruder": 0.4, "animal": 0.3, "wind": 0.1, "intruder,animal": 0.2 },
    "beliefFunction": { "intruder": 0.4, "animal": 0.3 },
    "plausibilityFunction": { "intruder": 0.6, "animal": 0.5 }
  }
}
```

---

## deepthinking_causal

Causal graphs and counterfactual reasoning. Modes: `causal`, `counterfactual`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | `"causal" \| "counterfactual"` | **Yes** | Causal reasoning mode. |
| `nodes` | object[] | No | Nodes in the causal graph. Each: `{ id, name, description?, type? }`. `id`/`name` required. `type` is one of `cause`, `effect`, `mediator`, `confounder`. Array ≤ 500 items. |
| `edges` | object[] | No | Causal edges. Each: `{ from, to, strength?: number 0–1, type?: string }`. `from`/`to` required. Array ≤ 500 items. |
| `causalGraph` | object | No | `{ nodes, edges }`, both required, with the same item shapes as the top-level `nodes` and `edges`. An alternative form of those two fields. |
| `interventions` | object[] | No | Interventions applied to the causal graph. Each: `{ node, value?, effect? }`. `node` required. Array ≤ 500 items. |
| `counterfactual` | object | No | `{ actual?, hypothetical?, consequence? }` — all fields optional strings, `TextSchema`. |
| `observations` | string[] | No | Observed phenomena for abductive-style reasoning within causal mode. Array of `IdSchema`, ≤ 1,000 items. |
| `explanations` | object[] | No | Candidate explanations. Each: `{ hypothesis, plausibility?: number 0–1 }`. `hypothesis` required, `TextSchema`. Array ≤ 500 items. |

The `mode` values are `causal` and `counterfactual` only. For abductive reasoning, use
`deepthinking_core`.

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — causal graph

```json
{
  "name": "deepthinking_causal",
  "arguments": {
    "mode": "causal",
    "thought": "Modeling the causal chain from a slow query to a customer-facing timeout.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "nodes": [
      { "id": "n1", "name": "Slow query" },
      { "id": "n2", "name": "Connection pool exhaustion" },
      { "id": "n3", "name": "Customer-facing timeout" }
    ],
    "edges": [
      { "from": "n1", "to": "n2", "strength": 0.9 },
      { "from": "n2", "to": "n3", "strength": 0.95 }
    ],
    "interventions": [
      { "node": "n1", "value": "add index", "effect": "query time drops 10x" }
    ]
  }
}
```

### Example — counterfactual

```json
{
  "name": "deepthinking_causal",
  "arguments": {
    "mode": "counterfactual",
    "thought": "Had the index existed, the outage would not have occurred.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "counterfactual": {
      "actual": "No index on orders.customer_id; query scanned the full table.",
      "hypothetical": "Index existed on orders.customer_id.",
      "consequence": "Query completes in 5ms; no connection pool exhaustion; no outage."
    }
  }
}
```

---

## deepthinking_strategic

Game theory, Nash equilibria, optimization, and constraint satisfaction (CSP). Modes: `gametheory`,
`optimization`, `constraint`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"gametheory" \| "optimization" \| "constraint"` | **Yes** | all | Strategic reasoning mode. |
| `players` | object[] | No | gametheory | Players in the game. Each: `{ id, name, isRational: boolean, availableStrategies: string[], role?: string }`. `id`/`name`/`isRational`/`availableStrategies` required. Array ≤ 500 items. |
| `strategies` | object[] | No | gametheory | Available strategies. Each: `{ id, playerId, name, description, isPure: boolean, probability?: number 0–1 }`. All but `probability` required. Array ≤ 500 items. |
| `payoffMatrix` | object | No | gametheory | `{ players: string[], dimensions: number[], payoffs: { strategyProfile: string[], payoffs: number[] }[] }`, all required. `payoffs[].payoffs` ≤ 1,000 items; `payoffs` array ≤ 500 entries. |
| `objectiveFunction` | string | No | optimization | Function to optimize. `TextSchema`. |
| `constraints` | string[] | No | optimization | Optimization constraints. Array of `IdSchema`, ≤ 1,000 items. |
| `optimizationMethod` | string | No | optimization | Method used for optimization. `IdSchema`. |
| `solution` | object | No | optimization | `{ value?: string, variables?: record<string, number> }`. Both members are optional. `value` uses `TextSchema`. `variables` is a bounded record (key `IdSchema`, ≤ 1,000 entries). |

**Constraint-mode fields** (`mode: "constraint"`; all optional). The constraint objects of a CSP use
`cspConstraints`, because `constraints` stays a string array for `optimization`.

| Field | Type | Description |
|---|---|---|
| `thoughtType` | string | Step label, `IdSchema`. The server accepts any value and gives a warning, not an error, for an unknown one. The advertised values are `problem_formulation`, `variable_definition`, `constraint_definition`, `domain_reduction`, `arc_consistency`, `propagation`, `solution_search`, `backtracking` and `feasibility_check`. |
| `variables` | object[] | CSP variables. Each: `{ id?, name?, domain?: (string \| number)[], currentValue?: string \| number, domainReduced?: boolean, assignedAt?: integer ≥ 0 }`. `domain` ≤ 1,000 items. Array ≤ 500 items. |
| `cspConstraints` | object[] | CSP constraints. Each: `{ id?, name?, type?, variables?: string[], expression?, satisfied?: boolean, priority?, weight?: number }`. `type` and `priority` are strings. Array ≤ 500 items. |
| `currentAssignments` | record | Variable to value (string or number). Bounded record, ≤ 1,000 entries. |
| `assignmentHistory` | object[] | Each: `{ variableId?, value?: string \| number, step?: integer ≥ 0, backtracked?: boolean }`. Array ≤ 500 items. |
| `arcs` | object[] | Arcs of the constraint graph. Each: `{ from?, to?, constraintId? }`. Array ≤ 500 items. |
| `backtracks`, `searchStep`, `solutionCount` | integer | Search counters. Minimum 0. |
| `isArcConsistent` | boolean | Whether the arc-consistency check passed. |
| `solutionStatus` | string | Status of the search. `IdSchema`. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — game theory

```json
{
  "name": "deepthinking_strategic",
  "arguments": {
    "mode": "gametheory",
    "thought": "Two competing services deciding whether to cache aggressively or not — classic prisoner's dilemma structure.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "players": [
      { "id": "p1", "name": "Service A", "isRational": true, "availableStrategies": ["cache", "no-cache"] },
      { "id": "p2", "name": "Service B", "isRational": true, "availableStrategies": ["cache", "no-cache"] }
    ],
    "payoffMatrix": {
      "players": ["p1", "p2"],
      "dimensions": [2, 2],
      "payoffs": [
        { "strategyProfile": ["cache", "cache"], "payoffs": [3, 3] },
        { "strategyProfile": ["cache", "no-cache"], "payoffs": [0, 5] },
        { "strategyProfile": ["no-cache", "cache"], "payoffs": [5, 0] },
        { "strategyProfile": ["no-cache", "no-cache"], "payoffs": [1, 1] }
      ]
    }
  }
}
```

### Example — optimization

```json
{
  "name": "deepthinking_strategic",
  "arguments": {
    "mode": "optimization",
    "thought": "Minimizing p99 latency subject to a fixed instance-count budget.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "objectiveFunction": "minimize p99_latency(instance_count, cache_size)",
    "constraints": ["instance_count <= 10", "cache_size <= 8GB"],
    "optimizationMethod": "grid search",
    "solution": { "value": "instance_count=6, cache_size=4GB", "variables": { "instance_count": 6, "cache_size": 4 } }
  }
}
```

---

## deepthinking_analytical

Analogical mapping, first principles decomposition, meta-reasoning, and cryptanalytic reasoning
(decibans). Modes: `analogical`, `firstprinciples`, `metareasoning`, `cryptanalytic`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"analogical" \| "firstprinciples" \| "metareasoning" \| "cryptanalytic"` | **Yes** | all | Analytical reasoning mode. |
| `sourceAnalogy` | object | No | analogical | Source domain for analogy. `{ domain?: string, elements?: string[], relations?: string[] }`. All three members are optional. `domain` is at most 1,000 characters. `elements` and `relations` hold at most 1,000 items. |
| `targetAnalogy` | object | No | analogical | Target domain for analogy. Same shape as `sourceAnalogy`. |
| `mappings` | object[] | No | analogical | Mappings between domains. Each: `{ source, target, confidence?: number 0–1 }`. `source`/`target` required. Array ≤ 500 items. |
| `fundamentals` | string[] | No | firstprinciples | Fundamental truths or axioms. Array of `IdSchema`, ≤ 1,000 items. |
| `derivedInsights` | string[] | No | firstprinciples | Insights derived from first principles. Array of `IdSchema`, ≤ 1,000 items. |

`metareasoning` and `cryptanalytic` carry no dedicated structured fields beyond the shared thought
fields — express their content through `thought`, `uncertainty`, `dependencies`, and `assumptions`.

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — analogical

```json
{
  "name": "deepthinking_analytical",
  "arguments": {
    "mode": "analogical",
    "thought": "Mapping a circuit breaker in software to an electrical circuit breaker.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "sourceAnalogy": { "domain": "electrical circuits", "elements": ["fuse", "current", "overload"] },
    "targetAnalogy": { "domain": "distributed systems", "elements": ["circuit breaker", "request rate", "failure threshold"] },
    "mappings": [
      { "source": "fuse", "target": "circuit breaker", "confidence": 0.9 },
      { "source": "overload", "target": "failure threshold exceeded", "confidence": 0.85 }
    ]
  }
}
```

### Example — first principles

```json
{
  "name": "deepthinking_analytical",
  "arguments": {
    "mode": "firstprinciples",
    "thought": "Rebuilding the caching strategy from first principles rather than copying a competitor.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "fundamentals": ["reads outnumber writes 20:1", "staleness under 5s is acceptable", "memory is the scarce resource"],
    "derivedInsights": ["an LRU cache sized to the hot working set beats a write-through cache here"]
  }
}
```

---

## deepthinking_scientific

Hypothesis testing, systems thinking, formal logic, and modal logic (possible worlds). Modes:
`scientificmethod`, `systemsthinking`, `formallogic`, `modal`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"scientificmethod" \| "systemsthinking" \| "formallogic" \| "modal"` | **Yes** | all | Scientific reasoning mode. |
| `hypothesis` | string | No | scientificmethod | Scientific hypothesis. `TextSchema`. |
| `predictions` | string[] | No | scientificmethod | Testable predictions. Array of `IdSchema`, ≤ 1,000 items. |
| `experiments` | object[] | No | scientificmethod | Experiments conducted. Each: `{ id, description, result? }`. `id`/`description` required. Array ≤ 500 items. |
| `systemComponents` | object[] | No | systemsthinking | Components of the system. Each: `{ id, name, role? }`. `id`/`name` required. Array ≤ 500 items. |
| `interactions` | object[] | No | systemsthinking | Interactions between components. Each: `{ from, to, type }`, all required. Array ≤ 500 items. |
| `feedbackLoops` | object[] | No | systemsthinking | Feedback loops in the system. Each: `{ type?: "positive" \| "negative" \| "neutral", components?: string[] }`. Both members are optional. Array ≤ 500 items. |
| `premises` | string[] | No | formallogic | Logical premises. Array of `IdSchema`, ≤ 1,000 items. |
| `conclusion` | string | No | formallogic | Logical conclusion. `TextSchema`. |
| `inference` | string | No | formallogic | Type of logical inference used. `TextSchema`. |
| `thoughtType` | string | No | all | Step label, `IdSchema`. The server accepts any value and gives a warning, not an error, for an unknown one. The advertised values for `modal` are `world_definition`, `proposition_analysis`, `accessibility_analysis`, `necessity_proof`, `possibility_proof`, `modal_inference` and `countermodel`. |
| `worlds` | object[] | No | modal | Possible worlds. Each: `{ id?, name?, description?, propositions?: record<string, boolean>, isActual?: boolean, accessibility?: string[] }`. Array ≤ 500 items. |
| `actualWorld` | string | No | modal | ID of the actual world. `IdSchema`. |
| `propositions` | object[] | No | modal | Each: `{ id?, content?, operator?, truthValue?: boolean, worldsTrue?: string[], worldsFalse?: string[] }`. Array ≤ 500 items. |
| `accessibilityRelations` | object[] | No | modal | Each: `{ id?, fromWorld?, toWorld?, type?, modalType? }`. Array ≤ 500 items. |
| `inferences` | object[] | No | modal | Modal inferences. Each: `{ id?, premises?: string[], conclusion?, rule?, valid?: boolean, justification? }`. Array ≤ 500 items. |
| `modalLogicType` | string | No | modal | Modal logic system, for example `S5`. `IdSchema`. |
| `modalDomain` | string | No | modal | Domain of the modal reasoning. `IdSchema`. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — scientific method

```json
{
  "name": "deepthinking_scientific",
  "arguments": {
    "mode": "scientificmethod",
    "thought": "Testing whether the new cache eviction policy reduces p99 latency.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "hypothesis": "Switching from LRU to LFU eviction reduces p99 read latency by at least 15%.",
    "predictions": ["p99 latency drops below 40ms", "cache hit rate rises above 92%"],
    "experiments": [
      { "id": "e1", "description": "A/B test LFU vs LRU on 10% of traffic for 48h", "result": "p99 dropped from 47ms to 38ms" }
    ]
  }
}
```

### Example — systems thinking

```json
{
  "name": "deepthinking_scientific",
  "arguments": {
    "mode": "systemsthinking",
    "thought": "Mapping the reinforcing loop between alert fatigue and missed incidents.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "systemComponents": [
      { "id": "c1", "name": "Alert volume" },
      { "id": "c2", "name": "On-call fatigue" },
      { "id": "c3", "name": "Missed incidents" }
    ],
    "interactions": [
      { "from": "c1", "to": "c2", "type": "increases" },
      { "from": "c2", "to": "c3", "type": "increases" }
    ],
    "feedbackLoops": [
      { "type": "positive", "components": ["c1", "c2", "c3"] }
    ]
  }
}
```

---

## deepthinking_engineering

Requirements analysis, trade studies, FMEA, ADRs, algorithm design (CLRS coverage), and recursive
decomposition. Modes: `engineering`, `algorithmic`, `recursive`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus:

| Field | Type | Required | Applies to | Description |
|---|---|---|---|---|
| `mode` | `"engineering" \| "algorithmic" \| "recursive"` | **Yes** | all | Engineering reasoning mode. |
| `analysisType` | string | No | engineering | `requirements`, `trade-study`, `fmea`, `design-decision` or `comprehensive`. `IdSchema`. The handler replaces an unknown value with `comprehensive` and adds a warning to `validation.issues`. |
| `designChallenge` | string | No | engineering | The problem that the analysis addresses. `TextSchema`. |
| `requirements` | object | No | engineering | `{ requirements?: object[], coverage?: object }`. Each requirement: `{ id?, title?, description?, source?, priority?, status?, rationale?, verificationMethod?, verificationCriteria?: string[], tracesTo?: string[], satisfiedBy?: string[], relatedTo?: string[] }`. The array holds ≤ 500 items. `coverage` has four required integers ≥ 0: `total`, `verified`, `tracedToSource` and `allocatedToDesign`. The handler computes `coverage` when the client omits it. `source`, `priority`, `status` and `verificationMethod` are bounded strings that the handler stores as sent. |
| `tradeStudy` | object | No | engineering | `{ title?, objective?, alternatives?: object[], criteria?: (string \| object)[], scores?: object[], recommendation?, justification?, sensitivityNotes? }`. An alternative is `{ id?, name?, description?, pros?: string[], cons?: string[], estimatedCost?: number, riskLevel? }`. A criterion is an object `{ id?, name?, description?, weight?: number, unit?, higherIsBetter?: boolean }` or a bare string. A bare string has no weight: the handler stores it as sent, uses weight 0, and adds a warning to `validation.issues`. A score is `{ alternativeId?, criteriaId?, score?: number, rationale? }`. `recommendation` is the id of one alternative. Each array holds ≤ 500 items. The handler fills each member that a client omits: a generated id for an alternative or an object criterion, an empty string for `name`, `description` and `rationale`, and 0 for a `weight` and a `score`. |
| `fmea` | object | No | engineering | `{ title?, system?, failureModes?: object[], rpnThreshold?: number }`. A failure mode is `{ id?, component?, function?, failureMode?, cause?, effect?, systemEffect?, severity?, occurrence?, detection?: integer 1–10, currentControls?, mitigation?, responsible?, targetDate?, mitigationStatus? }`. The handler computes `rpn` (severity × occurrence × detection, each rating 1 when absent) and the `summary`, and it ignores a client value for either. `rpnThreshold` is 100 when absent. A failure mode is critical when its `rpn` is at or above `rpnThreshold`. The handler gives an omitted `id` a generated value and an omitted `component`, `failureMode`, `cause` or `effect` an empty string. The array holds ≤ 500 items. |
| `designDecisions` | object | No | engineering | `{ decisions?: object[], projectName? }`. A decision is `{ id?, title?, date?, status?, context?, decision?, alternatives?: object[], rationale?, consequences?: string[], supersededBy?, relatedDecisions?: string[], stakeholders?: string[] }`. An alternative is `{ option?, description?, pros?: string[], cons?: string[] }`. The handler gives an omitted `option` an empty string and an omitted `pros` or `cons` an empty array. Each array of objects holds ≤ 500 items. |
| `assessment` | object | No | engineering | `{ confidence: number 0–1, keyRisks: string[], nextSteps: string[], openIssues: string[] }`. All four members are required. |
| `designPattern` | string | No | algorithmic | One of `brute_force`, `divide_and_conquer`, `dynamic_programming`, `greedy`, `backtracking`, `branch_and_bound`, `randomized`, `approximation`, `online`, `parallel`, `incremental` or `prune_and_search`. `IdSchema`. A known value with hyphens, such as `divide-and-conquer`, is read as the underscore value, stored with underscores, and reported in one warning. An unknown value is not stored, and one warning lists the 12 values. |
| `algorithm` | object | No | algorithmic | `{ id?, name?, description?, category?, pseudocode?, input?, output?, practical?, alternatives?, advantages?, disadvantages?, clrsReference? }`. The tool lists `name`, `description` and `category`. The members `designPattern`, `timeComplexity`, `spaceComplexity` and `correctnessProof` are top-level fields. |
| `clrsCategory`, `clrsAlgorithm` | string | No | algorithmic | The CLRS classification. `IdSchema`. The handler stores the value as sent. |
| `pseudocode`, `keyInsight` | string | No | algorithmic | `TextSchema`. |
| `timeComplexity` | object | No | algorithmic | `{ bestCase?, averageCase?, worstCase?, amortized?, recurrence?, closedForm?, masterTheorem?: { a?, b?, f?, case?: integer 1–3 }, inputSensitive?: { parameter?, complexity? } }`, e.g. `"O(n log n)"`. All members are optional. |
| `spaceComplexity` | object | No | algorithmic | `{ auxiliary?, total?, inPlace?: boolean, stackDepth?, cacheEfficiency?: { cacheOblivious?: boolean, cacheComplexity? } }`. All members are optional. |
| `correctnessProof` | object | No | algorithmic | `{ id?, algorithm?, method?, preconditions?: string[], postconditions?: string[], invariants?: object[], inductionBase?, inductionStep?, terminationArgument?: { decreasingQuantity?, lowerBound?, proof? }, proofSteps?: string[], keyInsights?: string[] }`. The tool does not list `invariants`. An absent `method` is `loop_invariant`. |
| `loopInvariants` | object[] | No | algorithmic | Each: `{ id?, description?, initialization?, maintenance?, termination?, loopVariable?, loopBounds? }`. The tool does not list this field. Array ≤ 500 items. |
| `dpFormulation`, `greedyProof`, `graphContext`, `dataStructure`, `amortizedAnalysis`, `comparison`, `executionTrace` | object | No | algorithmic | The tool does not list these fields, and the server accepts them. The members are in [Algorithmic mode](../modes/ALGORITHMIC.md). |
| `thoughtType` | string | No | all | Step label, `IdSchema`. The server accepts any value and gives a warning, not an error, for an unknown one. The advertised values for `algorithmic` are the 26 thought types in [Algorithmic mode](../modes/ALGORITHMIC.md); an unknown value gives `algorithm_definition`. The advertised values for `recursive` are the 8 thought types in [Recursive mode](../modes/RECURSIVE.md); an unknown value gives `problem_decomposition`. |
| `subproblems` | object[] | No | recursive | Each: `{ id?, name?, description?, size?: string \| number, depth?: integer ≥ 0, parentId?, status?, result? }`. Array ≤ 500 items. |
| `baseCases` | object[] | No | recursive | Each: `{ id?, condition?, result?, verified?: boolean }`. Array ≤ 500 items. |
| `baseCaseReached` | boolean | No | recursive | Whether the recursion reached a base case. |
| `currentDepth`, `maxDepth` | integer | No | recursive | Recursion depth now, and the depth limit. Minimum 0. The thought stores `maxDepth` only when the request carries it. |
| `recurrence` | object | No | recursive, algorithmic | `{ id?, formula?, baseCase?, closedForm?, complexity?, solutionMethod?, solution?, solutionProof?, recursionTree?: { levelWork?, levels?, totalWork? } }`. Both modes use this one object. Recursive mode reads `formula`, `baseCase`, `closedForm` and `complexity`, and it ignores the other members. The answer carries one sentence that names each ignored member that the request sent. |
| `strategy` | string | No | recursive | Decomposition strategy, `IdSchema`. The handler recognizes `divide_and_conquer`, `decrease_and_conquer`, `transform_and_conquer` and `dynamic_programming`. An unknown value gives `divide_and_conquer` and one sentence. |
| `divisionFactor` | number | No | recursive | Factor by which each step divides the problem. |

The advertised JSON Schema of this tool has no `additionalProperties: false` at three levels: the
tool top level, `algorithm` and `correctnessProof`. The tool accepts fields that it does not list.
A client that checks a request against the advertised schema would reject them if the key were
present. The description of the tool names those fields. The server ignores a field outside this
list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — engineering trade study

```json
{
  "name": "deepthinking_engineering",
  "arguments": {
    "mode": "engineering",
    "thought": "Comparing message queue options against latency, cost, and operability.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "analysisType": "trade-study",
    "designChallenge": "Choose the queue for the order pipeline",
    "tradeStudy": {
      "alternatives": [
        { "id": "sqs", "name": "SQS" },
        { "id": "kafka", "name": "Kafka" }
      ],
      "criteria": [
        { "id": "latency", "weight": 0.6 },
        { "id": "cost", "weight": 0.4 }
      ],
      "scores": [
        { "alternativeId": "sqs", "criteriaId": "latency", "score": 6, "rationale": "Managed polling" },
        { "alternativeId": "sqs", "criteriaId": "cost", "score": 9, "rationale": "Pay per request" },
        { "alternativeId": "kafka", "criteriaId": "latency", "score": 9, "rationale": "Streaming" },
        { "alternativeId": "kafka", "criteriaId": "cost", "score": 5, "rationale": "Cluster to run" }
      ],
      "recommendation": "kafka"
    }
  }
}
```

### Example — algorithmic

```json
{
  "name": "deepthinking_engineering",
  "arguments": {
    "mode": "algorithmic",
    "thought": "Designing a divide-and-conquer solution for closest-pair-of-points.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "thoughtType": "algorithm_definition",
    "algorithm": { "name": "Closest Pair of Points", "category": "Geometry" },
    "designPattern": "divide_and_conquer",
    "timeComplexity": { "worstCase": "O(n log n)", "recurrence": "T(n) = 2T(n/2) + O(n)" },
    "spaceComplexity": { "auxiliary": "O(n)" },
    "correctnessProof": {
      "method": "induction",
      "terminationArgument": {
        "decreasingQuantity": "number of points in the set",
        "lowerBound": "3",
        "proof": "Recursion terminates when the point set has 3 or fewer points"
      },
      "keyInsights": ["A closer pair must lie within delta of the dividing line"]
    }
  }
}
```

---

## deepthinking_academic

Academic research reasoning: synthesis (literature review), argumentation (Toulmin model), critique
(peer review), and analysis (qualitative research). Modes: `synthesis`, `argumentation`, `critique`,
`analysis`.

### Input schema

Carries all [shared thought fields](#shared-thought-fields) plus a required `mode` field, an optional
`thoughtType` (`IdSchema`), and per-submode fields below. All structured object arrays are bounded
at 500 items (`NESTED_ARRAY_ITEMS`); plain string arrays at 1,000 items. `title`/`name`/`label` use
`NameSchema` (≤ 500 chars); free text uses `TextSchema` (≤ 10,000 chars); short strings use
`IdSchema` (≤ 1,000 chars).

**`mode: "synthesis"` fields:**

| Field | Type | Description |
|---|---|---|
| `sources` | object[] | Literature sources being synthesized. Each: `{ id, title, type?, authors?: string[], year?: integer, venue?, doi?, relevance?: number 0–1 }`. `id`/`title` required. |
| `themes` | object[] | Identified themes across sources. Each: `{ id, name, description?, sourceIds?: string[], strength?: number 0–1, consensus?: "strong" \| "moderate" \| "weak" \| "contested" }`. `id`/`name` required. |
| `gaps` | object[] | Identified gaps in the literature (structured). Each: `{ id, description, type?, importance? }`. `id`/`description` required. `type` is one of `empirical, theoretical, methodological, population, contextual`; `importance` is one of `critical, significant, moderate, minor`. |

**`mode: "argumentation"` fields** (Toulmin model):

| Field | Type | Description |
|---|---|---|
| `claims` | object[] | Each: `{ id, statement, type?, strength? }`. `id`/`statement` required. `type` is one of `fact, value, policy, definition, cause`; `strength` is one of `strong, moderate, tentative`. |
| `grounds` | object[] | Evidence supporting claims. Each: `{ id, content, type?, source?, reliability?: number 0–1 }`. `id`/`content` required. `type` is one of `empirical, statistical, testimonial, analogical, logical, textual`. |
| `warrants` | object[] | Connect grounds to claims. Each: `{ id, statement, type?, groundsIds?: string[], claimId? }`. `id`/`statement` required. `type` is one of `generalization, analogy, causal, authority, principle, definition`. |
| `rebuttals` | object[] | Potential counter-arguments. Each: `{ id, objection, type?, strength?, response? }`. `id`/`objection` required. `type` is one of `factual, logical, ethical, practical, definitional`; `strength` is one of `strong, moderate, weak`. |
| `argumentStrength` | number | Overall argument strength, 0–1. |

**`mode: "critique"` fields:**

| Field | Type | Description |
|---|---|---|
| `critiquedWork` | object | `{ title, id?, authors?: string[], year?: integer, type?, field? }`. `title` required. |
| `strengths` | string[] | Identified strengths. |
| `weaknesses` | string[] | Identified weaknesses. |
| `suggestions` | string[] | Improvement suggestions. |

**`mode: "analysis"` fields** (qualitative research):

| Field | Type | Description |
|---|---|---|
| `methodology` | string | Qualitative analysis methodology: one of `thematic_analysis, grounded_theory, discourse_analysis, content_analysis, phenomenological, narrative_analysis, framework_analysis, template_analysis, mixed_qualitative`. |
| `dataSources` | object[] | Each: `{ id, type, description?, participantId? }`. `id`/`type` required. |
| `codes` | object[] | Coding scheme. Each: `{ id, label, definition?, type?, frequency?: integer, examples?: string[] }`. `id`/`label` required. `type` is one of `descriptive, in_vivo, process, initial, focused, axial, theoretical, emotion, value`. |
| `memos` | object[] | Analytical memos. Each: `{ id, content, type?, relatedCodes?: string[] }`. `id`/`content` required. `type` is one of `analytical, theoretical, methodological, reflexive, code, operational`. |
| `saturationReached` | boolean | Whether theoretical saturation has been reached. |

**Shared across all four submodes:**

| Field | Type | Description |
|---|---|---|
| `keyInsight` | string | Key insight from the analysis. `TextSchema`. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Returns

The [standard add-thought response](#response-shape-for-add-thought-tools).

### Example — synthesis

```json
{
  "name": "deepthinking_academic",
  "arguments": {
    "mode": "synthesis",
    "thought": "Synthesizing three papers on cache eviction policies under skewed access patterns.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "sources": [
      { "id": "s1", "title": "LFU under Zipfian workloads", "authors": ["Chen"], "year": 2019, "relevance": 0.9 },
      { "id": "s2", "title": "Adaptive replacement cache", "authors": ["Megiddo", "Modha"], "year": 2003, "relevance": 0.8 }
    ],
    "themes": [
      { "id": "t1", "name": "Access-pattern awareness", "sourceIds": ["s1", "s2"], "strength": 0.85, "consensus": "strong" }
    ],
    "gaps": [
      { "id": "g1", "description": "No study covers mixed read/write skew under multi-tenant load", "type": "empirical", "importance": "significant" }
    ]
  }
}
```

### Example — argumentation

```json
{
  "name": "deepthinking_academic",
  "arguments": {
    "mode": "argumentation",
    "thought": "Arguing that the migration should proceed despite short-term risk.",
    "thoughtNumber": 1,
    "totalThoughts": 1,
    "nextThoughtNeeded": false,
    "claims": [{ "id": "c1", "statement": "The migration should proceed this quarter.", "type": "policy", "strength": "moderate" }],
    "grounds": [{ "id": "gr1", "content": "Current system fails under load 3x/month.", "type": "empirical", "reliability": 0.9 }],
    "warrants": [{ "id": "w1", "statement": "Repeated production failures justify near-term remediation.", "type": "causal", "groundsIds": ["gr1"], "claimId": "c1" }],
    "rebuttals": [{ "id": "r1", "objection": "Migration itself risks an outage.", "strength": "moderate", "response": "Mitigated by a staged rollout with rollback." }],
    "argumentStrength": 0.72
  }
}
```

---

## deepthinking_session

Session lifecycle and export management. Unlike the reasoning-mode tools above, this tool does not
carry the [shared thought fields](#shared-thought-fields) — it operates on an existing session by
ID.

### Input schema

| Field | Type | Required | Description |
|---|---|---|---|
| `action` | `"summarize" \| "export" \| "export_all" \| "get_session" \| "switch_mode" \| "recommend_mode" \| "delete_session"` | **Yes** | Session action to perform. |
| `sessionId` | string | Depends on action | Required for every action except `recommend_mode`. |
| `exportFormat` | string | No | Export format for `export` action. One of the [export formats](#export-formats). |
| `exportProfile` | string | No | Pre-configured export bundle for `export`/`export_all`: `academic`, `presentation`, `documentation`, `archive`, `minimal`. See [Export formats](#export-formats). |
| `includeContent` | boolean | No | For `export_all`: include full export content in the response instead of just a summary. |
| `outputDir` | string | No | Output directory for file export (`export`/`export_all`). When provided, exports write to files instead of returning content inline, in a session subdirectory that the server creates. A relative path resolves under the export sandbox. The sandbox is `MCP_EXPORT_PATH`, or `~/.claude/deepthinking-exports/` when that variable is unset. The server rejects a path outside the sandbox. When `MCP_EXPORT_PATH` is set, `export` and `export_all` write files even when `outputDir` is omitted. |
| `overwrite` | boolean | No | Overwrite existing files in file mode. Default: the value of `MCP_EXPORT_OVERWRITE`, which is `false` unless that variable is `true`. |
| `newMode` | string | No | New thinking mode, for `switch_mode`. |
| `problemType` | string | No | Quick problem type for `recommend_mode`'s fast path. |
| `problemCharacteristics` | object | No | Detailed problem characteristics for `recommend_mode`'s comprehensive path. All 10 sub-fields required if the object is present: `domain: string`, `complexity`/`uncertainty: "low" \| "medium" \| "high"`, and seven booleans — `timeDependent`, `multiAgent`, `requiresProof`, `requiresQuantification`, `hasIncompleteInfo`, `requiresExplanation`, `hasAlternatives`. |
| `includeCombinations` | boolean | No | For `recommend_mode`: also include recommended mode *combinations*, not just single modes. |
| `includeReasoningTypes` | boolean | No | For `recommend_mode`: append advisory reasoning-type advice from the 69-type taxonomy. Default `true`. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error.

### Actions

#### `summarize`

Requires `sessionId`. Returns a text summary as `content[0].text` (not JSON).

#### `export`

Requires `sessionId`. Exports the session in one format (`exportFormat`, default `json`) or, if
`exportProfile` is given, in the profile's bundle of formats. See [Export
formats](#export-formats) for the full behavior matrix, including the `outputDir` file-writing path.

Return shape (single format, content mode — the default):

```jsonc
{ "type": "text", "text": "<the exported content in the requested format>" }
```

With `exportProfile` set (content mode), `content[0].text` is JSON:

```jsonc
{
  "profile": { "id": "academic", "name": "...", "description": "...", "options": { /* ... */ } },
  "summary": { "totalFormats": 3, "successful": 3, "failed": 0 },
  "exports": [
    { "format": "latex", "success": true, "content": "..." },
    { "format": "mermaid", "success": true, "content": "..." },
    { "format": "json", "success": true, "content": "..." }
  ]
}
```

In file mode (`outputDir` set, or `MCP_EXPORT_PATH` set), `content[0].text` is JSON describing what
was written to disk instead of content:

```jsonc
{
  "mode": "file",
  "format": "markdown",          // single-format export
  "path": ".../<outputDir>/<sessionId>/<sessionId>_<mode>_markdown.md",
  "success": true,
  "size": 4213
}
```

The key `error` appears only when a write fails. A failed write sets `success` to `false`, adds
`error`, and leaves out `size`. A failed write is not a tool error: the response has no `isError`.

(a profile export in file mode nests the same per-format result objects under `files: []`,
alongside `outputDir`, `successCount`, `failureCount`, `totalSize`).

#### `export_all`

Requires `sessionId`. Exports the session in all 8 base formats, or the formats in `exportProfile`
if given. Returns a summary by default:

```jsonc
{
  "sessionId": "a1b2c3d4-...",
  "totalFormats": 8,
  "successCount": 8,
  "failureCount": 0,
  "results": [
    { "format": "markdown", "success": true, "size": 2048 },
    { "format": "latex", "success": true, "size": 3102 }
    // ... one entry per format
  ]
}
```

A `results` entry holds `error` only when that format failed. Set `includeContent: true` to also get every export's full content inline, added as an `exports`
object keyed by format name. Set `outputDir` to write files instead. With `outputDir` set, the response
reports `outputDir`, `successCount`, `failureCount`, `totalSize`, `exportedAt`, and a `files[]` array
of per-format write results. The per-format write results have the same shape that `export`'s file
mode uses.

#### `get_session`

Requires `sessionId`. Returns session metadata:

```jsonc
{
  "id": "a1b2c3d4-...",
  "title": "Thinking Session 2026-08-05T12:00:00.000Z",
  "mode": "hybrid",
  "thoughtCount": 7,
  "isComplete": false,
  "metrics": { /* session metrics, including a customMetrics object */ }
}
```

#### `switch_mode`

Requires `sessionId` and `newMode`. Returns a plain-text confirmation as `content[0].text`, e.g.
`"Switched session a1b2c3d4-... to bayesian mode"` — also not JSON.

#### `recommend_mode`

Requires either `problemType` (fast path) or `problemCharacteristics` (comprehensive path); neither
requires `sessionId`. When both are present, `problemCharacteristics` takes priority. When neither
is present, the call fails. Returns Markdown-formatted text (not JSON) as `content[0].text`. The
fast path returns a short block with one recommended mode. The comprehensive path returns a `# Mode Recommendations` heading. The comprehensive path also
returns a `## Individual Modes` section. That section has a `### <mode> (Score: n)` block for each
candidate mode (reasoning, strengths, limitations, examples). The comprehensive path also returns a
`## Recommended Mode Combinations` section when `includeCombinations: true`. Both paths end with a
`## Reasoning Types (advisory)` section, unless `includeReasoningTypes` is `false`.

#### `delete_session`

Requires `sessionId`. Deletes the session; throws if it does not exist. Returns a plain-text
confirmation as `content[0].text`, e.g. `"Session a1b2c3d4-... deleted successfully"`.

### Example — export with a profile

```json
{
  "name": "deepthinking_session",
  "arguments": {
    "action": "export",
    "sessionId": "a1b2c3d4-...",
    "exportProfile": "documentation"
  }
}
```

### Example — recommend_mode

```json
{
  "name": "deepthinking_session",
  "arguments": {
    "action": "recommend_mode",
    "problemCharacteristics": {
      "domain": "distributed systems debugging",
      "complexity": "high",
      "uncertainty": "medium",
      "timeDependent": true,
      "multiAgent": false,
      "requiresProof": false,
      "requiresQuantification": true,
      "hasIncompleteInfo": true,
      "requiresExplanation": true,
      "hasAlternatives": true
    },
    "includeCombinations": true
  }
}
```

---

## deepthinking_analyze

`deepthinking_analyze` runs several reasoning modes on the same thought, one after the other (in
batches of up to 5). The analysis merges the insights with a chosen strategy and returns a
synthesized conclusion. A `customModes` list holds 2 to 10 modes. A preset holds 4 or 5 modes. Unlike the other
add-thought tools, `deepthinking_analyze` does not accept `thoughtNumber` / `totalThoughts` /
`nextThoughtNeeded`. One call runs a complete analysis.

### Input schema

| Field | Type | Required | Description |
|---|---|---|---|
| `thought` | string | **Yes** | The thought, problem, or question to analyze. Non-empty, `ThoughtTextSchema` (≤ 100,000 chars). |
| `preset` | string | No | Pre-defined mode combination. One of `comprehensive_analysis`, `hypothesis_testing`, `decision_making`, `root_cause`, `future_planning`. See [Presets](#presets) below. |
| `customModes` | string[] | No | Custom mode selection, overrides `preset` when present. 2–10 items, each one of the 34 mode names listed in the [mode enum](#custommodes-enum-values) below. |
| `mergeStrategy` | string | No | `union` (combine all, dedupe), `intersection` (only insights agreed by all modes), `weighted` (weight by confidence/importance), `hierarchical` (primary mode + supporting evidence), or `dialectical` (thesis–antithesis–synthesis). Default `union`. |
| `sessionId` | string | No | At most 100 characters (both schemas state the bound). The server uses it only as a label for the internal mode runs. It does not add the analysis to that session, and it does not look the session up. The response always holds a new `sessionId`. |
| `context` | string | No | Additional context or background for the analysis. `TextSchema` (≤ 10,000 chars). |
| `timeoutPerMode` | integer | No | Ignored. 1,000–120,000, default 30,000. The server accepts and validates the value so that an earlier caller's request still passes, then drops it. The analyzer runs each mode synchronously, so no per-mode time limit applies. |

The advertised JSON Schema sets `additionalProperties` to `false`. The server ignores a field
outside this list and returns no error. Neither `preset` nor `customModes` is required — if both are
omitted, the analyzer runs the mode set of the `comprehensive_analysis` preset.

#### `customModes` enum values

`sequential`, `shannon`, `mathematics`, `physics`, `hybrid`, `inductive`, `deductive`, `abductive`,
`causal`, `bayesian`, `counterfactual`, `temporal`, `gametheory`, `evidential`, `analogical`,
`firstprinciples`, `systemsthinking`, `scientificmethod`, `formallogic`, `historical`, `stochastic`,
`constraint`, `modal`, `recursive`, `optimization`, `engineering`, `computability`, `cryptanalytic`,
`algorithmic`, `synthesis`, `argumentation`, `critique`, `analysis`, `metareasoning`. The list contains every
reasoning mode except `custom`.

### Presets

Preset mode lists and merge strategies live in `PRESETS`, the analyzer's preset table. The tool
schema itself does not contain the presets, so a client cannot introspect the presets via
`tools/list`. This document reproduces the presets here from source.

| Preset | Modes run (in order) | Strategy stored in `PRESETS` (not used by the tool) | Purpose |
|---|---|---|---|
| `comprehensive_analysis` | deductive, inductive, abductive, systemsthinking, firstprinciples | `weighted` | Thorough multi-perspective analysis. |
| `hypothesis_testing` | scientificmethod, bayesian, evidential, deductive | `hierarchical` (primary: scientificmethod) | Evidence-based hypothesis evaluation; updating beliefs from new data. |
| `decision_making` | gametheory, optimization, counterfactual, bayesian | `weighted` | Strategic decision analysis with competing considerations. |
| `root_cause` | causal, systemsthinking, firstprinciples, abductive | `hierarchical` (primary: causal) | Diagnosing problems; understanding causal chains. |
| `future_planning` | temporal, counterfactual, bayesian, optimization | `dialectical` (thesis: temporal, antithesis: counterfactual) | Scenario analysis and forecasting. |

The tool does not use the strategy that a preset stores. The Zod schema gives `mergeStrategy` the
default `union`, so the analyzer always receives a value, and that value wins over the preset. A
call that omits `mergeStrategy` therefore merges with `union` for every preset. Pass `mergeStrategy`
to choose another strategy. The other merge settings of a preset (the primary mode, the thesis and
antithesis modes, the mode weights) still reach the merger.

### Returns

```jsonc
{
  "success": true,
  "sessionId": "a1b2c3d4-...",          // a new session created to hold the analysis
  "analysisId": "<uuid>",
  "modesUsed": 5,
  "contributingModes": ["deductive", "inductive", "abductive", "systemsthinking", "firstprinciples"],
  "synthesizedConclusion": "...",
  "confidenceBasis": "unavailable",      // "derived" or "unavailable"
  "confidenceNote": "...",               // says why no confidence was computed
  "primaryInsights": [
    { "id": "i1", "content": "...", "sourceMode": "deductive", "confidenceBasis": "unavailable", "confidenceNote": "...", "category": "..." }
  ],
  "conflictsDetected": 1,
  "conflictsResolved": 1,
  "mergeStrategy": "union",
  "executionTime": 842,
  "statistics": {
    "totalInsightsBefore": 12,
    "totalInsightsAfter": 9,
    "duplicatesRemoved": 3,
    "averageConfidence": 0,
    "mergeTime": 15
  },
  "exportable": true,
  "exportHint": "Use deepthinking_session with action: 'export', sessionId: 'a1b2c3d4-...' to export results"
}
```

The key `errors` (`{ mode, message, recoverable }[]`) appears only when a mode failed. The key
`priority` of an insight is not set. When `confidenceBasis` is `derived`, the response also holds
`confidenceScore`, and each insight holds `confidence`. While every insight has the basis
`unavailable`, `statistics.averageConfidence` is `0`.

`deepthinking_analyze` always creates a new session (mode `hybrid`) to hold a single summarizing
thought. `deepthinking_analyze` creates that session even when `sessionId` is supplied. The returned
`sessionId` identifies the new session. The session is exportable via `deepthinking_session`'s
`export` action, as `exportHint` states.

### Example

```json
{
  "name": "deepthinking_analyze",
  "arguments": {
    "thought": "Our checkout conversion rate dropped 8% after last week's deploy. What's the root cause and what should we do?",
    "preset": "root_cause",
    "mergeStrategy": "weighted",
    "context": "Deploy included a payment-provider SDK bump and a new address-autocomplete widget."
  }
}
```

---

## Export formats

`deepthinking_session`'s `export` and `export_all` actions accept a single `exportFormat` value
from `ExportFormatEnum` (the 8 base formats), or an `exportProfile` bundle of several formats at
once.

### Base formats (`exportFormat`)

`markdown`, `latex`, `json`, `html`, `jupyter`, `mermaid`, `dot`, `ascii`.

By default a single-format export returns content inline as `content[0].text` (a plain string in
that format, not further JSON-wrapped). Set `outputDir` on the request to write the export to a file instead. With `outputDir` set, the
response reports `{ mode: "file", format, path, success, size }` rather than the raw content. The
response adds `error` when the write fails. When `MCP_EXPORT_PATH` is set,
the server writes a file even if the request has no `outputDir`.

### Export profiles (`exportProfile`)

A profile bundles several formats into one call, verified against `src/export/profiles.ts`:

| Profile | Formats | Notes |
|---|---|---|
| `academic` | `latex`, `markdown`, `json` | Optimized for papers and publications. |
| `presentation` | `mermaid`, `markdown` | Optimized for slides and diagrams. |
| `documentation` | `markdown`, `mermaid`, `ascii` | |
| `archive` | `json`, `markdown`, `latex`, `jupyter` | Does not include all 8 base formats: `html`, `mermaid`, `dot`, and `ascii` are absent. |
| `minimal` | `json`, `markdown` | |

The `exportProfile` description in `tools/list` is generated from `EXPORT_PROFILES`, so it lists the
same formats as this table.

No profile includes `svg`, and `ExportFormatEnum` does not list `svg`. The export actions of
`deepthinking_session` cannot produce SVG.

Profile export in content mode returns:

```jsonc
{
  "profile": { "id": "academic", "name": "Academic", "description": "...", "options": { /* ... */ } },
  "summary": { "totalFormats": 3, "successful": 3, "failed": 0 },
  "exports": [
    { "format": "latex", "success": true, "content": "..." },
    { "format": "markdown", "success": true, "content": "..." },
    { "format": "json", "success": true, "content": "..." }
  ]
}
```

Profile export with `outputDir` set writes one file per format under a session subdirectory and
returns `{ mode: "file", profile, outputDir, successCount, failureCount, totalSize, files: [...] }`.

---

## The legacy `deepthinking` tool

`deepthinking` is a single tool for all modes. The server keeps it for old clients. The server
**hides `deepthinking` from `tools/list`**. A client that only discovers tools by listing never sees
`deepthinking`. The server registers a `CallToolRequest` handler for `deepthinking`, so a
client that already hardcodes the tool name continues to work.

A successful call through the legacy tool prepends a deprecation warning to the response text. A
failed call returns the error text without the warning:

```
⚠️ DEPRECATED: The "deepthinking" tool is deprecated. Use the focused tools instead:
deepthinking_core, deepthinking_mathematics, deepthinking_temporal, deepthinking_probabilistic,
deepthinking_causal, deepthinking_strategic, deepthinking_analytical, deepthinking_scientific,
deepthinking_session. See docs/migration/v4.0-tool-splitting.md for details.
```

(The warning's own list of tool names is incomplete. The warning omits `deepthinking_standard`,
`deepthinking_engineering`, `deepthinking_academic`, and `deepthinking_analyze`. Migrate to the
mode-grouping tool that matches your mode per `modeToToolMap` below. Do not migrate only to the
tools that the warning names.)

### Input shape

The legacy tool takes an `action` field and a `mode` field (one of 20 reasoning modes, default
`hybrid`), plus the mode-specific fields of those modes. `ThinkingToolSchema` in
`src/tools/thinking.ts` validates them. The schema accepts eight actions, and the handler
dispatches six of them: `add_thought`, `summarize`, `export`, `switch_mode`, `get_session` and
`recommend_mode`. `export_all` and `delete_session` pass the schema and then return the error
`Unknown action`. Every legacy action needs `thought`, `thoughtNumber`, `totalThoughts` and
`nextThoughtNeeded`, because the schema requires them. The schema is bounded. Its limits are wider than those of the focused tools. Strings go up to 10,000
characters, and object arrays go up to 1,000 items (see [Input limits](#input-limits)). The three numeric arrays `payoffMatrix.payoffs[].payoffs`,
`gameTree.nodes[].payoffs` and `logicalProof.steps[].referencesSteps` hold at most 1,000 items.

### Migrating off the legacy tool

For `action: "add_thought"`, the server looks up `modeToToolMap[mode]` to name the mode-grouping tool
that owns that mode. Each tool's mode list above documents the same mapping
(`deepthinking_core` owns inductive/deductive/abductive, `deepthinking_mathematics` owns
mathematics/physics/computability, and so on). `handleAddThought` receives that name as the
unused parameter `_toolName`, so the name does not change how the thought is handled. Call the
focused tool directly instead: same field names, no deprecation warning, and it appears in
`tools/list`. The focused tools require `mode`. The legacy tool defaults `mode` to `hybrid`.

For `action: "summarize" | "export" | "switch_mode" | "get_session" | "recommend_mode"`, call
`deepthinking_session` with the matching `action` value directly.

---

## Input limits

Every free-text string and array across all 13 tools is bounded, and every record is capped by entry
count. The concrete numbers (`MAX_LENGTHS` in `src/utils/sanitization.ts`, referenced from
`src/tools/schemas/shared.ts`):

| Constant | Value | Used for |
|---|---|---|
| `THOUGHT_CONTENT` | 100,000 chars | The `thought` field itself (`ThoughtTextSchema`), and `deepthinking_analyze`'s `thought`. |
| `DESCRIPTION` | 10,000 chars | Free-text content — descriptions, explanations, justifications, statements (`TextSchema`). |
| `TITLE` | 500 chars | Names/titles/labels (`NameSchema`). |
| `STRING_FIELD` | 1,000 chars | Short identifiers/enum-like strings — ids, `from`/`to`, node refs (`IdSchema`). Session IDs use the narrower `SESSION_ID` below. |
| `DOMAIN` | 200 chars | Bounds `SessionManager.createSession()`'s internal `domain` option, not any MCP tool field — no tool's input schema exposes a `domain` argument that reaches it. |
| `AUTHOR` | 300 chars | Bounds `SessionManager.createSession()`'s internal `author` option, same as `DOMAIN` above — not reachable from any tool input. Author-name fields exposed via tools (e.g. `deepthinking_academic`'s `SourceSchema.authors`) use `IdArraySchema` instead. |
| `SESSION_ID` | 100 chars | The `sessionId` request field on every tool — the 13 focused tools (`SessionIdSchema`), `deepthinking_analyze`, and the legacy `deepthinking` tool. A session ID is always a UUID v4 (36 chars); `validateSessionId()` rejects any other shape once the value reaches `SessionManager`. |
| `ARRAY_ITEMS` | 1,000 items | Default cap for arrays of primitive strings (evidence, tags, dependencies, and similar). |
| `NESTED_ARRAY_ITEMS` | 500 items | Cap for arrays of structured objects (hypotheses, sources, proof steps, and similar) — heavier per element, so capped lower. |

Records (objects with caller-controlled keys, e.g. `massFunction`, `weights`, `variables`,
`properties`) are capped at entry count via `boundedRecord()`, defaulting to `ARRAY_ITEMS` (1,000
entries) unless a schema passes a different cap explicitly. No schema in `src/tools/schemas/**`
currently passes a non-default cap to `boundedRecord()` (verified by grep) — every bounded record in
this document is capped at 1,000 entries.

A request that exceeds any of the bounds fails Zod validation before any handler logic runs. The
call then returns the [standard error shape](#error-shape) with a message that Zod generates. The
message describes which field and limit the request violated.

---

## npm package surface

The published package is `deepthinking-mcp`. Its `package.json` declares `"main": "./dist/index.js"`
and no `exports` map — Node resolves any `import`/`require` of the package to that single file.

`dist/index.js` is the compiled form of `src/index.ts`. `dist/index.js` starts the MCP server over stdio only when the module is the process entry point
(`isProcessEntryPoint()`). `main()` calls `serveStdio` with a factory that returns `buildServer()`. Importing the module starts no server.
`bin.deepthinking-mcp` points at the same file.

The module exports `server` (one ready instance), `buildServer`, `main` and
`MCP_PROTOCOL_VERSION`. They exist so that a test can drive the real dispatch path over an
in-memory transport. **They are not a library API.** `npm install deepthinking-mcp` gets you a package whose only meaningful use is to start the server
process. You can start the server directly with `node`, or with `npx deepthinking-mcp`. The package
is not for importing its individual pieces into another Node program.

A consumer who wants programmatic access to a specific reasoning capability (a mode handler, an
exporter, a builder class) cannot get it from the package. The build bundles the source into the
single file `dist/index.js` (`tsup`, with `splitting: false`). The package therefore holds no
internal module paths to import. `package.json` declares no `exports` map for subpaths.

The one genuinely public surface is the **MCP tool protocol itself**. Any MCP client that spawns the
package's binary and speaks the protocol over stdio can reach the 13 tools documented above. The MCP
tool protocol is the API that this document describes.

---

## Source-verified facts

This document is **source-verified, not graph-derived**. Tool count, field names, required/optional
status, enum values and numeric bounds all come from reading the schema files directly. Field names,
required status, enum values and bounds come from `src/tools/schemas/` (Zod) and
`src/tools/json-schemas.ts` (the schema that `tools/list` returns).

| Fact | Value | Verified against |
|---|---|---|
| MCP tools listed via `tools/list` | 13 | `src/tools/json-schemas.ts` — `jsonSchemas` array |
| Legacy tools callable but hidden | 1 (`deepthinking`) | `src/index.ts` — `tools/call` handler |
| `deepthinking_analyze` presets | 5 | `src/modes/combinations/presets.ts` — `PRESETS` |
| `deepthinking_analyze` merge strategies | 5 | `src/tools/schemas/analyze.ts` — `mergeStrategy` |
| `deepthinking_session` actions | 7 | `src/tools/schemas/shared.ts` — `SessionActionEnum` |
| Export formats accepted by the API | 8 | `src/tools/schemas/shared.ts` — `ExportFormatEnum` |
| Export profiles | 5 | `src/export/profiles.ts` |

The drift gate checks graph metrics only, so these facts are not in the Verification block below.
Re-verify them by reading the named file; no automated check catches a change of a schema.

## Verification

Claim values come from `repo-tools map`. The generated reports come from `npm run docs:deps`.
Regenerate the generated reports: `npm run docs:deps` · Write measured values into stale rows: `npm run docs:counts` · Check: `repo-tools check . --docs=docs/architecture`

The claims below come from `repo-tools map .`, which reads the whole repository. The generated reports in this
directory come from `tools/create-dependency-graph`, which counts files and exports with its own rules. Their
counts differ for that reason.

| Claim | Value | Source |
|---|---|---|
| totalTypeScriptFiles | 597 | repo-tools map (whole repository) |
