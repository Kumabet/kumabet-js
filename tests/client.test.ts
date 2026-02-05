/**
 * Kumabet Client Tests
 */

import { describe, it, expect } from 'vitest';
import { KumabetClient, AuthenticationError } from '../src/index.js';

describe('KumabetClient', () => {
  it('initializes with default values', () => {
    const client = new KumabetClient();
    expect(client).toBeDefined();
  });

  it('initializes with API key', () => {
    const client = new KumabetClient({ apiKey: 'kb_live_sk_test' });
    expect(client).toBeDefined();
  });

  it('initializes with custom base URL', () => {
    const client = new KumabetClient({ baseUrl: 'https://test.kumabet.ai/' });
    expect(client).toBeDefined();
  });

  it('throws AuthenticationError when auth required without key', async () => {
    const client = new KumabetClient();
    await expect(client.getBowl()).rejects.toThrow(AuthenticationError);
  });
});
