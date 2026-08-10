/**
 * Interview answer guide:
 * - Say: "I would use a hash-based structure to store values and retrieve them in near-constant time."
 * - Add: "This helps reduce repeated scanning and makes the solution more efficient for larger inputs."
 * - If asked about trade-offs, mention: "The main trade-off is extra memory for the lookup structure."
 */

/**
 * Two Sum challenge with hash-based reasoning.
 *
 * This version of the Two Sum problem uses a lookup strategy that makes the
 * solution efficient by remembering values already seen. It highlights the power
 * of hash-based lookup compared with brute-force searching.
 *
 * Learning goals:
 * - use a lookup table to reduce repeated work
 * - understand the benefit of constant-time access in practice
 * - connect simple arrays to faster problem solving
 */

/**
 * Interview notes:
 * - Explain how the key-value lookup improves performance.
 * - Mention what happens when two keys map to the same index.
 * - Be ready to discuss trade-offs between speed and memory usage.
 */


function twoSum(nums, target) {
  const numMap = {};

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (complement in numMap && numMap[complement] !== i) {
      return [numMap[complement], i];
    }
    numMap[nums[i]] = i;
  }

  return [];
}

const nums = [2, 7, 11, 15];
const target = 9;
const result = twoSum(nums, target);
console.log(result); // [0, 1]
