/**
 * Interview answer guide:
 * - Say: "I would explain the core sorting idea first, then discuss its complexity and stability."
 * - Add: "I would also mention where this approach works well and where it becomes inefficient."
 * - If asked about comparison, mention: "Simpler sorts are easier to explain, while divide-and-conquer sorts scale better."
 */

/**
 * Bubble sort implementation.
 *
 * Bubble sort repeatedly compares adjacent values and swaps them when they are
 * out of order. It is simple to understand but not the most efficient for large
 * datasets, making it a good introduction to sorting algorithms.
 *
 * Learning goals:
 * - understand comparison-based sorting
 * - see how repeated passes gradually sort the data
 * - compare simple sorting logic with more advanced approaches
 */

/**
 * Interview notes:
 * - Explain the sorting strategy in simple terms before discussing complexity.
 * - Compare the method with other sorting algorithms when possible.
 * - Mention whether the approach is stable and how it behaves on nearly sorted data.
 */


function bubbleSort(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    for (let j = 0; j < i; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

const myArr = [4, 2, 6, 5, 1, 3];
const res = bubbleSort(myArr);
console.log(res);
