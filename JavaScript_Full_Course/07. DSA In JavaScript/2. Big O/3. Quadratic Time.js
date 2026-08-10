/**
 * Interview answer guide:
 * - Say: "This solution runs in O(n) because it processes each element once."
 * - Add: "As the input grows, the runtime grows linearly."
 * - If asked for comparison, mention: "O(1) is better when access is direct, while O(n) is common for scanning."
 */

/**
 * Quadratic-time complexity.
 *
 * This example highlights the cost of nested loops. When one loop runs inside
 * another, the total number of operations can grow quickly, especially for large
 * input sizes. This pattern is commonly represented as O(n^2).
 *
 * Learning goals:
 * - see why nested loops can become inefficient
 * - compare quadratic growth with linear growth
 * - understand why algorithm choice matters
 */

/**
 * Interview notes:
 * - Be ready to explain what the notation means in simple language.
 * - Mention how runtime changes as input size grows.
 * - Compare the approach with a slower or faster alternative when asked.
 */


// ------------------------------------
// function findPairs(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       console.log(`Pair: ${arr[i]}, ${arr[j]}`);
//     }
//   }
// }

// const numbers = [1, 2, 3, 4, 5];
// findPairs(numbers);
// ------------------------------------

// ------------------------------------
// Drop Non-Dominants
function findPairs(arr) {
  // O(n^2)
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      console.log(`Pair: ${arr[i]}, ${arr[j]}`);
    }
  }

  // O(n)
  for (let q = 0; q < 5; q++) {
    console.log("-------------", q);
  }

  // If we combine all the "O" operations it becomes O(n^2 + n)
  // O(n^2) is a Dominant term
  // "n" is a Non-Dominant term
  // So we remove the "non-dominant" term and we're only left with O(n^2)
  // This way, we simplify our bigO
}

const numbers = [1, 2, 3, 4, 5];
findPairs(numbers);
// ------------------------------------
