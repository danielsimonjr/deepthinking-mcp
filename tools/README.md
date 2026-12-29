# Standalone tools

Run the commands from the repository root after `bun install --frozen-lockfile`.
The [contributor guide](../CLAUDE.md#standalone-tools) has Windows examples.
Run `npm run typecheck:tools` to check the three TypeScript projects.

| Tool | Purpose | Example |
| --- | --- | --- |
| [File chunker](chunking-for-files/) | Split a file at headings. Use the generated manifest to inspect or merge the parts. | `bun tools/chunking-for-files/chunking-for-files.ts split README.md -l 2` |
| [Context compressor](compress-for-context/) | Compress files for a language model. Select light, medium or aggressive compression. | `bun tools/compress-for-context/compress-for-context.ts README.md -l aggressive` |
| [Dependency graph](create-dependency-graph/README.md) | Regenerate the five architecture reports. CI compares the output with the committed files. | `npm run docs:deps` |
| [Schema comparison](schema-parity/README.md) | Extract thought fields from TypeScript interfaces for the optional Python diagnostic. Install the local parser first. | `python test/test_schema_parity.py` |

The repository tracks Windows executables for the chunker and compressor.
To rebuild either executable, run `npm run build` in its directory.
The dependency graph executable ships separately as a release asset.
Use the source command above to generate the reports.
