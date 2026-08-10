/**
 * Interview answer guide:
 * - Say: "I would use a hash-based structure to store values and retrieve them in near-constant time."
 * - Add: "This helps reduce repeated scanning and makes the solution more efficient for larger inputs."
 * - If asked about trade-offs, mention: "The main trade-off is extra memory for the lookup structure."
 */

/**
 * Custom hash table implementation.
 *
 * A hash table stores data using key-value pairs and computes an index from the
 * key to find values quickly. It is a very efficient structure for lookup,
 * insertion, and retrieval when implemented well.
 *
 * Learning goals:
 * - understand hashing and index calculation
 * - see how collisions can be handled with buckets
 * - connect key-value storage to fast access patterns
 */

/**
 * Interview notes:
 * - Explain how the key-value lookup improves performance.
 * - Mention what happens when two keys map to the same index.
 * - Be ready to discuss trade-offs between speed and memory usage.
 */


class HashTable {
  constructor(size = 6) {
    this.keyMap = new Array(size);
  }

  _hashFunction(key) {
    let sum = 0;
    const PRIME_NUMBER = 31;

    for (let i = 0; i < Math.min(key.length, 100); i++) {
      const charCode = key.charCodeAt(0) - 96;
      sum = (sum * PRIME_NUMBER + charCode) % this.keyMap.length;
    }

    return sum;
  }

  set(key, value) {
    const index = this._hashFunction(key);
    if (!this.keyMap[index]) this.keyMap[index] = [];
    this.keyMap[index].push([key, value]);
    return this;
  }

  get(key) {
    const index = this._hashFunction(key);
    if (this.keyMap[index]) {
      for (let i = 0; i < this.keyMap[index].length; i++) {
        if (this.keyMap[index][i][0] === key) {
          return this.keyMap[index][i][1];
        }
      }
    }
    return undefined;
  }

  getAllKeys() {
    const keys = [];
    for (let i = 0; i < this.keyMap.length; i++) {
      if (this.keyMap[i]) {
        for (let j = 0; j < this.keyMap[i].length; j++) {
          keys.push(this.keyMap[i][j][0]);
        }
      }
    }
    return keys;
  }

  getAllValues() {
    const values = [];
    for (let i = 0; i < this.keyMap.length; i++) {
      if (this.keyMap[i]) {
        for (let j = 0; j < this.keyMap[i].length; j++) {
          values.push(this.keyMap[i][j][1]);
        }
      }
    }
    return values;
  }
}

const phoneBook = new HashTable();
phoneBook.set("john", "555-333-444");
phoneBook.set("jordan", "222-444-666");
phoneBook.set("michel", "111-666-222");
console.log(phoneBook.get("jordan"));
console.log(phoneBook.getAllValues());
console.log(phoneBook.getAllKeys());
