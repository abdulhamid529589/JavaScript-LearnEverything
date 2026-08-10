/**
 * Interview answer guide:
 * - Say: "I would describe the tree structure first, then explain how the algorithm visits each node."
 * - Add: "If recursion is used, I would explain how the smaller subproblem leads to the final answer."
 * - If asked about complexity, mention: "The runtime depends on how many nodes are visited and the branching factor."
 */

/**
 * Tree traversal examples.
 *
 * Traversal means visiting every node in a tree in a defined order. Common
 * patterns include depth-first and breadth-first traversal, and each one serves
 * different purposes in tree-based algorithms.
 *
 * Learning goals:
 * - understand different ways to visit tree nodes
 * - compare traversal strategies
 * - connect data structure structure to algorithmic behavior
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

  dfs() {
    let current = this.root;
    let queue = [];
    let data = [];

    queue.push(current);

    while (queue.length) {
      current = queue.shift();
      data.push(current.value);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
    return data;
  }

  dfsPreOrder(node = this.root, data = []) {
    if (node === null) return data;
    console.log("--------", data);

    data.push(node.value);
    if (node.left) this.dfsPreOrder(node.left, data);
    if (node.right) this.dfsPreOrder(node.right, data);
    return data;
  }

  dfsPostOrder(node = this.root, data = []) {
    if (node === null) return data;
    if (node.left) this.dfsPostOrder(node.left, data);
    if (node.right) this.dfsPostOrder(node.right, data);
    data.push(node.value);
    return data;
  }

  dfsInOrder(node = this.root, data = []) {
    if (node === null) return data;
    this.dfsInOrder(node.left, data);
    data.push(node.value);
    this.dfsInOrder(node.right, data);
    return data;
  }
}

const tree = new BST();
tree.insert(5);
tree.insert(8);
tree.insert(3);
tree.insert(1);
tree.insert(7);
tree.insert(9);
console.log(tree.dfs());
console.log(tree.dfsPreOrder());
console.log(tree.dfsPostOrder());
console.log(tree.dfsInOrder());
