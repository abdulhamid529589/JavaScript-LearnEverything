/**
 * Interview answer guide:
 * - Say: "I would use a hash-based structure to store values and retrieve them in near-constant time."
 * - Add: "This helps reduce repeated scanning and makes the solution more efficient for larger inputs."
 * - If asked about trade-offs, mention: "The main trade-off is extra memory for the lookup structure."
 */

/**
 * Group anagrams challenge.
 *
 * Anagrams share the same letters but in different orders. This exercise groups
 * words by a normalized signature, which is a classic use case for hash-based
 * organization.
 *
 * Learning goals:
 * - transform values into a comparable key
 * - group related items efficiently
 * - understand how hashing helps organize data by category
 */

/**
 * Interview notes:
 * - Explain how the key-value lookup improves performance.
 * - Mention what happens when two keys map to the same index.
 * - Be ready to discuss trade-offs between speed and memory usage.
 */


function groupAnagrams(strs) {
  const anagramMap = {};

  for (const str of strs) {
    const sortedStr = str.split("").sort().join("");

    if (sortedStr in anagramMap) {
      anagramMap[sortedStr].push(str);
    } else {
      anagramMap[sortedStr] = [str];
    }
  }

  return Object.values(anagramMap);
}

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
const groups = groupAnagrams(strs);

console.log(groups);
// Output: [["eat", "tea", "ate"], ["bat"], ["nat", "tan"]]
