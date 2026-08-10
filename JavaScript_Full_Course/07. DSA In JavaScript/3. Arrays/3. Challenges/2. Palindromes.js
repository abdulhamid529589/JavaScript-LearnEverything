/**
 * Interview answer guide:
 * - Say: "I would first understand the input and output clearly, then choose the simplest approach that solves it."
 * - Add: "I would explain the time complexity and mention any edge cases such as empty input or duplicates."
 * - If asked for confidence, mention: "I would also discuss how this approach can be improved if needed."
 */

/**
 * Palindrome challenge.
 *
 * A palindrome reads the same forwards and backwards. This exercise introduces
 * comparison-based logic and helps learners reason about symmetry in data.
 *
 * Learning goals:
 * - compare characters from opposite sides
 * - understand how to validate a symmetrical pattern
 * - practice simple conditional logic in array or string problems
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
// 4. Compare strings

const palindrome = (str) => str.split("").reverse().join("") === str;

console.log(palindrome("cddc"));
console.log(palindrome("Hello"));
