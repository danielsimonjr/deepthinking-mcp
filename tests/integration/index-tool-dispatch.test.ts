/**
 * Every listed tool, and every mode of every thought tool, through the real
 * `tools/call` handler of `src/index.ts`.
 *
 * The tool list and the mode list come from `tools/list`, not from a copy in
 * this file. A tool that the server lists and this file cannot call fails the
 * coverage test, so a new tool needs a case here.
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { server } from '../../src/index.js';

let client: Client;
let tools: Array<{ name: string; inputSchema: any }> = [];

beforeAll(async () => {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  client = new Client({ name: 'tool-dispatch-test', version: '1.0.0' }, { capabilities: {} });
  await Promise.all([client.connect(clientTransport), server.connect(serverTransport)]);
  tools = (await client.listTools()).tools as typeof tools;
});

afterAll(async () => {
  await client.close();
});

function payloadOf(result: any): any {
  expect(result.isError, `tool call errored: ${result.content?.[0]?.text}`).toBeFalsy();
  return JSON.parse(result.content[0].text);
}

/** A tool is a thought tool when its schema has a `mode` enum. */
const modesOf = (tool: { inputSchema: any }): string[] | undefined =>
  tool.inputSchema?.properties?.mode?.enum;

async function addThought(tool: string, mode: string) {
  return payloadOf(
    await client.callTool({
      name: tool,
      arguments: {
        mode,
        thought: `one ${mode} step`,
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
      },
    }),
  );
}

/** Calls for the tools that have no `mode` enum. Each returns the payload. */
const NON_THOUGHT_CALLS: Record<string, () => Promise<any>> = {
  deepthinking_session: async () => {
    const created = await addThought('deepthinking_standard', 'sequential');
    const payload = payloadOf(
      await client.callTool({
        name: 'deepthinking_session',
        arguments: { action: 'get_session', sessionId: created.sessionId },
      }),
    );
    expect(JSON.stringify(payload)).toContain(created.sessionId);
    return payload;
  },
  deepthinking_analyze: async () =>
    payloadOf(
      await client.callTool({
        name: 'deepthinking_analyze',
        arguments: { thought: 'Should the cache be per process or shared?' },
      }),
    ),
};

describe('tools/call dispatch for every listed tool', () => {
  it('lists 13 tools, and each is a thought tool or has a case here', () => {
    expect(tools).toHaveLength(13);
    const uncovered = tools
      .filter((t) => !modesOf(t) && !(t.name in NON_THOUGHT_CALLS))
      .map((t) => t.name);
    expect(uncovered).toEqual([]);
  });

  it('dispatches every mode of every thought tool to its specialized handler', async () => {
    const thoughtTools = tools.filter((t) => modesOf(t));
    expect(thoughtTools).toHaveLength(11);
    let calls = 0;
    for (const tool of thoughtTools) {
      for (const mode of modesOf(tool)!) {
        const payload = await addThought(tool.name, mode);
        expect(payload.mode, `${tool.name}/${mode}`).toBe(mode);
        expect(payload.thoughtId, `${tool.name}/${mode}`).toBeTruthy();
        expect(payload.modeStatus?.hasSpecializedHandler, `${tool.name}/${mode}`).toBe(true);
        calls++;
      }
    }
    // 34 modes: every ThinkingMode except `custom`.
    expect(calls).toBe(34);
  });

  it.each(Object.keys(NON_THOUGHT_CALLS))('dispatches %s', async (name) => {
    const payload = await NON_THOUGHT_CALLS[name]();
    expect(payload).toBeTruthy();
  });
});
