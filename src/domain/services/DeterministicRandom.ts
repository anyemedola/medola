/**
 * Pure, seedable pseudo-randomness — no I/O, so it lives in Domain like the Strategies/Builder.
 * Application uses it to turn a place label into stable fake coordinates; Infrastructure's fake
 * provider adapters use it to generate stable fake flights/stays/experiences. Same seed always
 * produces the same output, so demos and tests are reproducible without a real geocoder/API key.
 */
function hashString(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededRandom(seed: string): () => number {
  let state = hashString(seed) || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function randomInRange(rand: () => number, min: number, max: number): number {
  return min + rand() * (max - min);
}

export function pick<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length) % items.length];
}
