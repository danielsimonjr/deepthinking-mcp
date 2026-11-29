/**
 * A synthesis thought carries its calculated source coverage.
 *
 * `SynthesisHandler.createThought` stores `_sourceCoverage` on the thought.
 * No code under `src/` reads the field, but the JSON export and a stored
 * session serialise the whole thought, so a client of those outputs sees it.
 * Removing the field removes data from those outputs, so this test pins it.
 */

import { describe, it, expect } from 'vitest';
import { SynthesisHandler } from '../../../../src/modes/handlers/SynthesisHandler.js';
import { SessionManager } from '../../../../src/session/manager.js';
import { ExportService } from '../../../../src/services/ExportService.js';
import type { ThinkingToolInput } from '../../../../src/tools/thinking.js';

const input = (sources: unknown[], themes: unknown[]) =>
  ({
    mode: 'synthesis',
    thought: 'Coverage of the sources by the themes',
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    action: 'add_thought',
    sources,
    themes,
  }) as unknown as ThinkingToolInput;

describe('synthesis source coverage', () => {
  it('counts the sources that a theme names', () => {
    const thought = new SynthesisHandler().createThought(
      input(
        [
          { id: 's1', title: 'A', type: 'paper' },
          { id: 's2', title: 'B', type: 'paper' },
        ],
        [{ id: 't1', name: 'T', description: 'd', sourceIds: ['s1'] }],
      ),
      'session',
    ) as unknown as { _sourceCoverage: unknown };
    expect(thought._sourceCoverage).toEqual({
      coverageRatio: 0.5,
      coveredSources: ['s1'],
      uncoveredSources: ['s2'],
    });
  });

  it('reaches the JSON export of a session', async () => {
    const thought = new SynthesisHandler().createThought(
      input(
        [{ id: 's1', title: 'A', type: 'paper' }],
        [{ id: 't1', name: 'T', description: 'd', sourceIds: ['s1'] }],
      ),
      'session',
    );
    const manager = new SessionManager();
    const session = await manager.createSession({ mode: 'synthesis', title: 't' });
    await manager.addThought(session.id, { ...thought, sessionId: session.id });
    const stored = await manager.getSession(session.id);
    const json = new ExportService().exportSession(stored!, 'json');
    expect(String(json)).toContain('"_sourceCoverage"');
    expect(String(json)).toContain('"coverageRatio": 1');
  });
});
