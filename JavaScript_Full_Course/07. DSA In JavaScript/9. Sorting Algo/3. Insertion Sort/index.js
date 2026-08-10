/**
 * Interview answer guide:
 * - Say: "I would explain the core sorting idea first, then discuss its complexity and stability."
 * - Add: "I would also mention where this approach works well and where it becomes inefficient."
 * - If asked about comparison, mention: "Simpler sorts are easier to explain, while divide-and-conquer sorts scale better."
 */

/**
 * Insertion sort implementation.
 *
 * Insertion sort builds the final sorted array one item at a time by inserting
 * each new value into the correct position among the already sorted values. It is
 * efficient for small or nearly sorted inputs.
 *
 * Learning goals:
 * - understand incremental sorting
 * - see how sorted order can be built gradually
 * - compare the behavior of insertion sort with other simple sorting methods
 */

/**
 * Interview notes:
 * - Explain the sorting strategy in simple terms before discussing complexity.
 * - Compare the method with other sorting algorithms when possible.
 * - Mention whether the approach is stable and how it behaves on nearly sorted data.
 */


function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key;
  }

  return arr;
}

const unsortedArray = [5, 2, 4, 6, 1, 3];
const sortedArray = insertionSort(unsortedArray);
console.log(sortedArray);
