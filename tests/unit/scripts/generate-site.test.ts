import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { expect, it } from 'vitest';
import { server } from '../../../src/index.js';

it('builds repeatable pages with the advertised tools and a working README example', async () => {
  const output = mkdtempSync(join(tmpdir(), 'deepthinking-site-'));
  const client = new Client({ name: 'site-test', version: '1.0.0' });
  const [toServer, toClient] = InMemoryTransport.createLinkedPair();
  function generate() {
    execFileSync(process.execPath, ['--import', 'tsx', 'scripts/generate-site.mjs', output]);
    return ['index.html', 'api/index.html'].map(file => readFileSync(join(output, file), 'utf8'));
  }
  try {
    const pages = generate();
    expect(generate()).toEqual(pages);
    const [home, api] = pages;
    for (const page of pages) {
      expect(page).toContain('href="https://buymeacoffee.com/danielsimonjr" target="_blank" rel="noopener">Buy me a coffee</a>');
      expect(page).not.toMatch(/(?:href|src)="\/|<script src=/);
    }
    expect(home).toContain('href="api/"');
    expect(home).toContain('npm install -g deepthinking-mcp');
    expect(api).toContain('href="../"');
    await Promise.all([client.connect(toServer), server.connect(toClient)]);
    const { tools } = await client.listTools();
    const names = [...api.matchAll(/<h3>.*?<code>([^<]+)<\/code>/g)].map(match => match[1]);
    expect(names.sort()).toEqual(tools.map(tool => tool.name).sort());
    expect(api).toContain('<title>DeepThinking MCP tool reference</title>');
    expect(api).toContain('href="https://github.com/danielsimonjr/deepthinking-mcp/blob/master/src/tools/definitions.ts"');
    expect(api).toContain('causalGraph');
    expect(api).toContain('mode = causal | counterfactual');
    expect(api).toContain('action = summarize | export');
    expect(api).toContain('preset = comprehensive_analysis');
    const examples = readFileSync('README.md', 'utf8').replaceAll('\r\n', '\n')
      .split('## Quick start')[1].split('## Tools')[0];
    const requests = [...examples.matchAll(/```json\n([\s\S]*?)\n```/g)].map(match => match[1]);
    expect(requests).toHaveLength(3);
    expect(home).toContain(requests[0].replaceAll('"', '&quot;'));
    let sessionId = '';
    for (const example of requests) {
      const request = JSON.parse(example.replace('SESSION_ID', sessionId));
      const result = await client.callTool({ name: request.tool, arguments: request.arguments });
      expect(result.isError).toBeFalsy();
      if (request.tool === 'deepthinking_probabilistic') {
        const block = result.content[0];
        if (block.type !== 'text') throw new Error('Expected a session response');
        sessionId = JSON.parse(block.text).sessionId;
        expect(sessionId).toBeTruthy();
      }
    }
  } finally {
    await client.close();
    rmSync(output, { recursive: true, force: true });
  }
}, 60_000);
