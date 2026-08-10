/**
 * Interview answer guide:
 * - Say: "I would describe the tree structure first, then explain how the algorithm visits each node."
 * - Add: "If recursion is used, I would explain how the smaller subproblem leads to the final answer."
 * - If asked about complexity, mention: "The runtime depends on how many nodes are visited and the branching factor."
 */

/**
 * Binary search tree implementation.
 *
 * A binary search tree organizes values in a hierarchical structure where each
 * node has at most two children. The left subtree stores smaller values and the
 * right subtree stores larger values, making lookups efficient in many cases.
 *
 * Learning goals:
 * - understand tree structure and child relationships
 * - see how ordering helps with searching
 * - connect linked structures to hierarchical data
 */

/**
 * Interview notes:
 * - Describe the structure clearly before talking about the algorithm.
 * - Mention whether the solution is recursive, iterative, or uses traversal order.
 * - Be ready to explain time complexity and the role of each child node.
 */


class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    let temp = this.root;
    while (true) {
      if (newNode.value === temp.value) return undefined;
      if (newNode.value < temp.value) {
        if (temp.left === null) {
          temp.left = newNode;
          return this;
        } else {
          temp = temp.left;
        }
      } else {
        if (temp.right === null) {
          temp.right = newNode;
          return this;
        }
        temp = temp.right;
      }
    }
  }

  includes(value) {
    if (!this.root) return false;

    let temp = this.root;
    while (temp) {
      if (value < temp.value) {
        temp = temp.left;
      } else if (value > temp.value) {
        temp = temp.right;
      } else if (value === temp.value) {
        return true;
      }
    }
    return false;
  }
}

const tree = new BST();
tree.insert(5);
tree.insert(8);
tree.insert(3);
tree.insert(1);
tree.insert(7);
tree.insert(9);
console.log(tree.includes(9));
