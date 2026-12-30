import { describe, expect, it } from 'vitest';
import { reduzMovimento } from './movimento';


describe('reduzMovimento', () => {
  it('sem matchMedia (fora do navegador) trata como movimento reduzido', () => {
    const original = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', { value: undefined, configurable: true, writable: true });
    expect(reduzMovimento()).toBe(true);
    Object.defineProperty(window, 'matchMedia', { value: original, configurable: true, writable: true });
  });
});
