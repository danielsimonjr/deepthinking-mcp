# Compare skill schemas with runtime fields

[The extractor](extract-ts-fields.cjs) reads `BaseThought` and the mode interfaces in
`src/types/core.ts` and `src/types/modes/`. The [Python diagnostic](../../test/test_schema_parity.py)
compares the fields with the skill output schemas in `test/schemas/`.

Run these commands from the repository root. The extractor uses the TypeScript 6 compiler API.
TypeScript 7 at the project root does not export `createSourceFile` from `typescript`.
Install the parser only under this tool to preserve the project compiler and lockfile.

```sh
npm install --prefix tools/schema-parity --no-save --package-lock=false typescript@6.0.3
node tools/schema-parity/extract-ts-fields.cjs
python test/test_schema_parity.py
```

The Node command prints JSON. The Python check exits with status 1 if it finds field differences.
Skill outputs and server records have separate formats. Review differences against
[the audit](../../docs/audits/2026-08-03-audit.md) and the corresponding skill before changing either format.
