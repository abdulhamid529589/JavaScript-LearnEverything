/**
 * Interview answer guide:
 * - Say: "A stack follows LIFO, so the last inserted item is removed first."
 * - Add: "A queue follows FIFO, so the first inserted item is removed first."
 * - If asked about usage, mention: "These structures are useful for order-based problems like parsing and processing tasks."
 */

/**
 * Valid Parenthesis challenge.
 *
 * This problem checks whether a string of brackets is properly balanced. It is a
 * common interview exercise because stacks naturally model nested structures.
 *
 * Learning goals:
 * - use a stack to match opening and closing symbols
 * - understand how nested data can be validated with simple rules
 * - practice clear state tracking in a small algorithm
 */

/**
 * Interview notes:
 * - State whether the structure follows LIFO or FIFO behavior.
 * - Explain the main operations clearly: push, pop, enqueue, dequeue.
 * - Mention why the structure is useful for order-based problems and parsing.
 */


const isValidParenthesis = (str) => {
  // Use a stack to store opening brackets
  const stack = [];

  // Map opening brackets to their closing counterparts
  const brackets = {
    "{": "}",
    "[": "]",
    "(": ")",
  };

  // Loop through each character in the string
  for (let char of str) {
    // If it's an opening bracket, push it to the stack
    if (brackets[char]) {
      stack.push(char);
    } else {
      // If it's a closing bracket, check if it matches the top of the stack
      const top = stack.pop();
      if (!top || brackets[top] !== char) {
        return false;
      }
    }
  }

  // After iterating, check if the stack is empty (all brackets were matched)
  return stack.length === 0;
};

console.log(isValidParenthesis("(){}[]")); // true
console.log(isValidParenthesis("([)]")); // false
console.log(isValidParenthesis("()")); // true
console.log(isValidParenthesis("(")); // false
