/**
 * Interview answer guide:
 * - Say: "I would describe the tree structure first, then explain how the algorithm visits each node."
 * - Add: "If recursion is used, I would explain how the smaller subproblem leads to the final answer."
 * - If asked about complexity, mention: "The runtime depends on how many nodes are visited and the branching factor."
 */

/**
 * Recursion in tree-related problems.
 *
 * Recursive functions solve problems by dividing them into smaller instances of
 * the same problem. Trees are especially natural for recursion because each node
 * can be processed by applying the same logic to its children.
 *
 * Learning goals:
 * - understand recursive thinking
 * - see how a problem can be broken into smaller subproblems
 * - recognize common recursion patterns in tree code
 */

/**
 * Interview notes:
 * - Describe the structure clearly before talking about the algorithm.
 * - Mention whether the solution is recursive, iterative, or uses traversal order.
 * - Be ready to explain time complexity and the role of each child node.
 */


// ------------------ Example 1
function countDown(number) {
  if (number === 0) {
    console.log("And finally the stopping point! 🥂");
    return;
  }

  console.log(number);
  countDown(number - 1);
}

countDown(5);

// ------------------ Example 2
function factorial(number) {
  if (number === 0) {
    return 1;
  }

  return number * factorial(number - 1);
  // return number === 0 ? 1 : number * factorial(number - 1);
}

console.log(factorial(4));
