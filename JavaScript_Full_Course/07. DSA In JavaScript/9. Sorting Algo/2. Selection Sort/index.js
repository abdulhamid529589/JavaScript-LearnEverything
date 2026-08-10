/**
 * Interview answer guide:
 * - Say: "I would explain the core sorting idea first, then discuss its complexity and stability."
 * - Add: "I would also mention where this approach works well and where it becomes inefficient."
 * - If asked about comparison, mention: "Simpler sorts are easier to explain, while divide-and-conquer sorts scale better."
 */

/**
 * Selection sort implementation.
 *
 * Selection sort works by repeatedly choosing the smallest remaining value and
 * placing it in its correct position. It is straightforward and easy to reason
 * about, although it is still less efficient than faster modern algorithms.
 *
 * Learning goals:
 * - understand selection-based sorting
 * - see how a sorted prefix is built step by step
 * - compare this approach to bubble sort
 */

/**
 * Interview notes:
 * - Explain the sorting strategy in simple terms before discussing complexity.
 * - Compare the method with other sorting algorithms when possible.
 * - Mention whether the approach is stable and how it behaves on nearly sorted data.
 */


function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    if (i !== minIndex) {
      let temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;

      // SHORTHAND 👇
      // [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  return arr;
}

const myArr = [4, 2, 6, 5, 1, 3];
const res = selectionSort(myArr);
console.log(res);
