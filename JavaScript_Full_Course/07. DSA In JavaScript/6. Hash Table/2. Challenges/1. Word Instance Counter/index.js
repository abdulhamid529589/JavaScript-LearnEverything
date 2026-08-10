/**
 * Interview answer guide:
 * - Say: "I would use a hash-based structure to store values and retrieve them in near-constant time."
 * - Add: "This helps reduce repeated scanning and makes the solution more efficient for larger inputs."
 * - If asked about trade-offs, mention: "The main trade-off is extra memory for the lookup structure."
 */

/**
 * Word instance counter challenge.
 *
 * This problem counts how often each word appears in a collection of text. It is
 * a good example of using a hash-based structure to store frequency information.
 *
 * Learning goals:
 * - group and track repeated values
 * - understand how maps and objects support counting
 * - practice turning a problem into key-value storage
 */

/**
 * Interview notes:
 * - Explain how the key-value lookup improves performance.
 * - Mention what happens when two keys map to the same index.
 * - Be ready to discuss trade-offs between speed and memory usage.
 */


function wordCounter(text) {
  const lowerText = text.toLowerCase();
  const wordMap = {};
  const words = lowerText.split(/\s+/);

  for (const word of words) {
    if (word in wordMap) {
      wordMap[word]++;
    } else {
      wordMap[word] = 1;
    }
  }

  return wordMap;
}

const text = "Hello my name name name is huxn";
// { hello: 1, my: 1, name: 3, is: 1, huxn: 1 }
const wordCounts = wordCounter(text);

console.log(wordCounts);
