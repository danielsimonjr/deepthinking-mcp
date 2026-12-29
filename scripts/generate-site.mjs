/** Build the public tool reference from the definitions returned by tools/list. */
import { readFileSync } from 'node:fs';
import { toolList } from '../src/tools/definitions.ts';
import { writeSite } from './site.mjs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const github = pkg.repository.url;
const readme = readFileSync('README.md', 'utf8').replaceAll('\r\n', '\n');
const name = readme.match(/^# (.+)$/m)?.[1];
const pitch = readme.match(/^An MCP server .+$/m)?.[0].replaceAll('**', '');
const install = readme.match(/^## Installation\n[\s\S]*?```bash\n([\s\S]*?)\n```/m)?.[1];
const quickStart = readme.match(/^## Quick start\n[\s\S]*?```json\n([\s\S]*?)\n```/m)?.[1];
if (!name || !pitch || !install || !quickStart) {
  throw new Error('Check the README heading, introduction, installation and quick start.');
}

function toolEntry({ name, description, inputSchema }) {
  const { properties, required = [] } = inputSchema;
  const fields = Object.keys(properties);
  const choices = ['mode', 'action', 'preset'].find(key => properties[key]?.enum?.length);
  const optional = fields.filter(field => !required.includes(field));
  const signature = [
    ...(choices ? [choices + ' = ' + properties[choices].enum.join(' | ')] : []),
    ...(required.length ? ['Required fields: ' + required.join(', ')] : []),
    ...(optional.length ? ['Optional fields: ' + optional.join(', ')] : []),
  ].join('\n\n');
  return {
    group: properties.mode ? 'Reasoning tools' : 'Sessions and analysis',
    name,
    description,
    signature,
    href: github + '/blob/master/src/tools/definitions.ts',
  };
}

writeSite(process.argv[2] ?? 'site', {
  name,
  pitch,
  github,
  docs: github + '/blob/master/docs/README.md',
  npm: 'https://www.npmjs.com/package/' + pkg.name,
  features: [
    ['Reasoning methods', 'Trace causal links, update beliefs with evidence or decompose a proof.'],
    ['Sessions', 'Keep related thoughts together. Switch methods and summarize a session.'],
    ['Export', 'Turn a session into Markdown, a Jupyter notebook or a Mermaid diagram.'],
  ],
  install,
  quickStart,
  entries: toolList.map(toolEntry),
});
