/**
 * Interview answer guide:
 * - Say: "I would first understand the input and output clearly, then choose the simplest approach that solves it."
 * - Add: "I would explain the time complexity and mention any edge cases such as empty input or duplicates."
 * - If asked for confidence, mention: "I would also discuss how this approach can be improved if needed."
 */

/**
 * Array chunking challenge.
 *
 * Chunking breaks a larger array into smaller groups of a given size. This is a
 * common pattern in data processing because it helps organize information into
 * manageable sections.
 *
 * Learning goals:
 * - divide data into logical groups
 * - practice loop-based transformation
 * - understand how to preserve order while splitting content
 */

/**
 * Interview notes:
 * - Explain the problem in one sentence before describing the solution.
 * - Mention the time complexity and why it is efficient or inefficient.
 * - Be prepared to discuss edge cases like empty input or duplicate values.
 */


const chunk = (array, size) => {
  const chunked = [];
  let index = 0;

  while (index < array.length) {
    const chunk = array.slice(index, index + size);
    // console.log("------------", chunk);
    chunked.push(chunk);
    index += size;
  }

  return chunked;
};

// console.log(chunk([1, 2, 3, 4, 5], 2));
console.log(chunk([1, 2, 3, 4, 5, 6, 7, 8], 3));
