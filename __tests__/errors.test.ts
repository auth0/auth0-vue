import * as spa from '@auth0/auth0-spa-js';
import { describe, expect, it } from '@jest/globals';
import { NetworkError, TimeoutError } from '../src/index';

describe('Error exports', () => {
  it('re-exports NetworkError from spa-js, so instanceof checks match', () => {
    const error = new spa.NetworkError('Failed to fetch');

    expect(NetworkError).toBe(spa.NetworkError);
    expect(error).toBeInstanceOf(NetworkError);
    expect(error.error).toBe('network_error');
  });

  it('re-exports TimeoutError from spa-js, so instanceof checks match', () => {
    const error = new spa.TimeoutError();

    expect(TimeoutError).toBe(spa.TimeoutError);
    expect(error).toBeInstanceOf(TimeoutError);
    expect(error.error).toBe('timeout');
  });
});
