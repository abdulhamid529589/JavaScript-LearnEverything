/**
 * Interview answer guide:
 * - Say: "I would explain the core sorting idea first, then discuss its complexity and stability."
 * - Add: "I would also mention where this approach works well and where it becomes inefficient."
 * - If asked about comparison, mention: "Simpler sorts are easier to explain, while divide-and-conquer sorts scale better."
 */

/**
 * Merge sort implementation.
 *
 * Merge sort divides the problem into smaller halves, sorts each half, and then
 * merges them back together. This divide-and-conquer strategy is much more
 * efficient than the simpler quadratic sorts for large datasets.
 *
 * Learning goals:
 * - understand divide-and-conquer thinking
 * - see how recursion can support efficient sorting
 * - compare merge sort with simpler sorting methods
 */

/**
 * Interview notes:
 * - Explain the sorting strategy in simple terms before discussing complexity.
 * - Compare the method with other sorting algorithms when possible.
 * - Mention whether the approach is stable and how it behaves on nearly sorted data.
 */


function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const middle = Math.floor(arr.length / 2);
  const left = arr.slice(0, middle);
  const right = arr.slice(middle);

  return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  result.push(...left.slice(i));
  result.push(...right.slice(j));

  return result;
}

const unsortedArray = [38, 27, 43, 3, 9, 82, 10];
const sortedArray = mergeSort(unsortedArray);
console.log(sortedArray);
