/**
 * Interview answer guide:
 * - Say: "I would first understand the input and output clearly, then choose the simplest approach that solves it."
 * - Add: "I would explain the time complexity and mention any edge cases such as empty input or duplicates."
 * - If asked for confidence, mention: "I would also discuss how this approach can be improved if needed."
 */

/**
 * Two Sum challenge.
 *
 * This classic problem asks whether two numbers in an array add up to a target
 * value. It is important because it teaches efficient lookup strategies and is a
 * common interview problem for hash-based solutions.
 *
 * Learning goals:
 * - search for a pair that satisfies a condition
 * - reason about time optimization
 * - learn how extra data structures can simplify a problem
 */

/**
 * Interview notes:
 * - Explain the problem in one sentence before describing the solution.
 * - Mention the time complexity and why it is efficient or inefficient.
 * - Be prepared to discuss edge cases like empty input or duplicate values.
 */


// ⚠️ This is not better solution, we'll make it better in the upcoming videos!

function twoSum(nums, target) {
  // Loop through each number in the list
  for (let i = 0; i < nums.length; i++) {
    // For each number, check the rest of the list
    for (let j = i + 1; j < nums.length; j++) {
      // If the current number and the one we're checking add up to the target, return their indexes
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  // If no matching pair is found, return an empty array
  return [];
}

const res = twoSum([2, 7, 11, 15], 9);
const res2 = twoSum([1, 3, 7, 9, 2], 11);
console.log(res);
console.log(res2);
