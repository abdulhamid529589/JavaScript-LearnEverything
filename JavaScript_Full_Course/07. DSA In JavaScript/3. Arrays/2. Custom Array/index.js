/**
 * Interview answer guide:
 * - Say: "I would first understand the input and output clearly, then choose the simplest approach that solves it."
 * - Add: "I would explain the time complexity and mention any edge cases such as empty input or duplicates."
 * - If asked for confidence, mention: "I would also discuss how this approach can be improved if needed."
 */

/**
 * Building a custom array-like structure.
 *
 * This file demonstrates how an array can be implemented manually to understand
 * the internal behavior behind common operations such as pushing, accessing, and
 * removing values. Building a custom version helps learners see the logic that
 * standard JavaScript arrays hide behind built-in methods.
 *
 * Learning goals:
 * - understand how arrays are structured internally
 * - practice basic operations without relying only on built-in methods
 * - connect theory to practical implementation
 */

/**
 * Interview notes:
 * - Explain the problem in one sentence before describing the solution.
 * - Mention the time complexity and why it is efficient or inefficient.
 * - Be prepared to discuss edge cases like empty input or duplicate values.
 */


class MyArray {
  constructor() {
    this.length = 0;
    this.data = {};
  }

  push(item) {
    this.data[this.length] = item;
    this.length++;
    return this.length;
  }

  get(index) {
    return this.data[index];
  }

  pop() {
    const lastItem = this.data[this.length - 1];
    delete this.data[this.length - 1];
    this.length--;
    return lastItem;
  }

  shift() {
    const firstItem = this.data[0];

    for (let i = 0; i < this.length; i++) {
      this.data[i] = this.data[i + 1];
    }

    // Delete the last element (which now contains the original second element)
    delete this.data[this.length - 1];
    this.length--;

    // Return the first item that was removed from the array
    return firstItem;
  }

  delete(index) {
    // Store the item to be removed
    const item = this.data[index];

    // Shift elements after the target element (excluding the last one)
    for (let i = index; i < this.length - 1; i++) {
      this.data[i] = this.data[i + 1];
    }

    // Delete the last element (which now holds the element to be removed)
    delete this.data[this.length - 1];

    // Decrement length
    this.length--;

    // Return the removed item
    return item;
  }
}

const myNewArray = new MyArray();
myNewArray.push("one");
myNewArray.push("two");
myNewArray.push("three");
// myNewArray.pop();
// myNewArray.shift();
myNewArray.delete(1);
// console.log(myNewArray.get(0));
console.log(myNewArray);
