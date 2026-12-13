/**
 * Generates a sequence of numbers as an array.
 * @param {number} repeat - The end number of the sequence (inclusive).
 * @param {number} [begin=1] - The starting number of the sequence (inclusive).
 * @returns {number[]} An array of numbers representing the sequence.
 * @example
 * sequence(5, 1) // returns [1, 2, 3, 4, 5]
 * sequence(5, 3) // returns [3, 4, 5]
 * sequence(3)    // returns [1, 2, 3]
 */
function sequence(repeat: number, begin = 1): number[] {
  const start = Math.max(1, begin);
  const length = repeat - start + 1;
  if (length <= 0) return [];
  const result = new Array<number>(length);
  for (let i = 0; i < length; i++) {
    result[i] = start + i;
  }
  return result;
}

export default sequence;
