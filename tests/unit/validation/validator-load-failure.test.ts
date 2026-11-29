/**
 * A validator module that fails to load, or loads without the named class,
 * must not look the same as a mode with no registered validator. The
 * registry still returns undefined, so a later call can retry, and it logs
 * the failure to stderr through the logger.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';

vi.mock('../../../src/validation/validators/modes/constraint.js', () => {
  throw new Error('constraint validator module is broken');
});

vi.mock('../../../src/validation/validators/modes/modal.js', () => ({
  // Declared but undefined: vitest throws on a key that a mock never declares.
  ModalValidator: undefined,
}));

import { validatorRegistry } from '../../../src/validation/validators/registry.js';
import { logger } from '../../../src/utils/logger.js';

describe('ValidatorRegistry load failures', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('logs the import error when a validator module fails to load', async () => {
    const spy = vi.spyOn(logger, 'error').mockImplementation(() => {});
    const result = await validatorRegistry.getAsync('constraint');
    expect(result).toBeUndefined();
    expect(spy).toHaveBeenCalledTimes(1);
    const [message, error] = spy.mock.calls[0];
    expect(message).toContain('constraint');
    expect(error).toBeInstanceOf(Error);
  });

  it('logs when a validator module does not export the named class', async () => {
    const spy = vi.spyOn(logger, 'error').mockImplementation(() => {});
    const result = await validatorRegistry.getAsync('modal');
    expect(result).toBeUndefined();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toContain('ModalValidator');
  });

  it('logs nothing for a mode that has no registered validator', async () => {
    const spy = vi.spyOn(logger, 'error').mockImplementation(() => {});
    const result = await validatorRegistry.getAsync('no-such-mode');
    expect(result).toBeUndefined();
    expect(spy).not.toHaveBeenCalled();
  });

  it('retries the load on the next call after a failure', async () => {
    const spy = vi.spyOn(logger, 'error').mockImplementation(() => {});
    await validatorRegistry.getAsync('constraint');
    await validatorRegistry.getAsync('constraint');
    expect(spy).toHaveBeenCalledTimes(2);
  });
});
