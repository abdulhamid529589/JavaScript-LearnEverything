/**
 * Interview answer guide:
 * - Say: "This solution runs in O(n) because it processes each element once."
 * - Add: "As the input grows, the runtime grows linearly."
 * - If asked for comparison, mention: "O(1) is better when access is direct, while O(n) is common for scanning."
 */

/**
 * Constant-time complexity.
 *
 * This file shows an operation that takes almost the same amount of time no
 * matter how large the input becomes. In Big O, this is written as O(1), and
 * it is often the ideal target for lookup or access operations.
 *
 * Learning goals:
 * - understand why some operations do not depend on input size
 * - compare O(1) with slower approaches
 * - see how performance is measured in abstract terms
 */

/**
 * Interview notes:
 * - Be ready to explain what the notation means in simple language.
 * - Mention how runtime changes as input size grows.
 * - Compare the approach with a slower or faster alternative when asked.
 */


const numbers = [1, 2, 3, 4, 5];
const getElement = (arr, index) => arr[index];
console.log(getElement(numbers, 0));
