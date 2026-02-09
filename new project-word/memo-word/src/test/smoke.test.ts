import { describe, expect, it } from 'vitest';

describe('test environment', () => {
  it('provides IndexedDB', () => {
    expect(globalThis.indexedDB).toBeDefined();
  });
});
