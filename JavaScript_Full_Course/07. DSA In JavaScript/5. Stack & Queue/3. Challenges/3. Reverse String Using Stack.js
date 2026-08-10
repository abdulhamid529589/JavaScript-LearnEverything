/**
 * Interview answer guide:
 * - Say: "A stack follows LIFO, so the last inserted item is removed first."
 * - Add: "A queue follows FIFO, so the first inserted item is removed first."
 * - If asked about usage, mention: "These structures are useful for order-based problems like parsing and processing tasks."
 */

/**
 * Reverse a string using a stack.
 *
 * This exercise shows how a stack can be used to reverse order. Instead of using
 * a built-in reverse method, the solution demonstrates how data can be pushed and
 * popped to produce the reversed output.
 *
 * Learning goals:
 * - connect stack behavior to a practical transformation
 * - understand order reversal through LIFO processing
 * - practice implementing a simple algorithm with a data structure
 */

/**
 * Interview notes:
 * - State whether the structure follows LIFO or FIFO behavior.
 * - Explain the main operations clearly: push, pop, enqueue, dequeue.
 * - Mention why the structure is useful for order-based problems and parsing.
 */


function reverseString(str) {
  // Create an empty stack
  const stack = [];

  // Push each character of the string onto the stack
  for (let char of str) {
    stack.push(char);
  }

  // Initialize an empty string to store the reversed string
  let reversedStr = "";

  // Pop characters from the stack and build the reversed string
  while (stack.length > 0) {
    reversedStr += stack.pop();
  }

  // Return the reversed string
  return reversedStr;
}

const originalString = "hello world";
const reversedString = reverseString(originalString);
console.log(reversedString); // Output: dlrow olleh
