/**
 * Returns up to `count` unique randomly selected elements from `array`
 * without mutating the input array (partial Fisher-Yates shuffle).
 *
 * @template T
 * @param {T[]} array - source array
 * @param {number} count - number of elements to sample
 * @return {T[]} - sampled elements
 */
export const sample = (array, count) => {
  const copy = [...array];
  const limit = Math.max(0, Math.min(count, copy.length));
  for (let i = 0; i < limit; i++) {
    const j = i + Math.floor(Math.random() * (copy.length - i));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, limit);
};
