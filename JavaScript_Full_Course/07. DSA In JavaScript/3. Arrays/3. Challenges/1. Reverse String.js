/**
 * Interview answer guide:
 * - Say: "I would first understand the input and output clearly, then choose the simplest approach that solves it."
 * - Add: "I would explain the time complexity and mention any edge cases such as empty input or duplicates."
 * - If asked for confidence, mention: "I would also discuss how this approach can be improved if needed."
 */

/**
 * Reverse String challenge.
 *
 * This challenge asks us to transform a string into its reverse order. It is a
 * common beginner exercise because it teaches how to think about traversal, item
 * swapping, and building a result from the original input.
 *
 * Learning goals:
 * - practice string iteration
 * - understand the difference between strings and arrays
 * - build a simple transformation with a clear algorithm
 */

/**
 * Interview notes:
 * - Explain the problem in one sentence before describing the solution.
 * - Mention the time complexity and why it is efficient or inefficient.
 * - Be prepared to discuss edge cases like empty input or duplicate values.
 */


// 1. Convert string to array (split method)
// 2. Reverse the array (reverse method)
// 3. Convert array back to string (join method)

const reverseString = (str) => str.split("").reverse().join("");
console.log(reverseString("hello"));
