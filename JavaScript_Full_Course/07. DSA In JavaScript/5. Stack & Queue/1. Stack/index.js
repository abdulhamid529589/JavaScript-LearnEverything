/**
 * Interview answer guide:
 * - Say: "A stack follows LIFO, so the last inserted item is removed first."
 * - Add: "A queue follows FIFO, so the first inserted item is removed first."
 * - If asked about usage, mention: "These structures are useful for order-based problems like parsing and processing tasks."
 */

/**
 * Stack implementation.
 *
 * A stack follows the Last In, First Out rule. It is useful for reversing order,
 * tracking execution history, and solving problems where the most recent item
 * needs to be processed first.
 *
 * Learning goals:
 * - understand LIFO behavior
 * - practice push and pop operations
 * - connect the abstract concept to a working implementation
 */

/**
 * Interview notes:
 * - State whether the structure follows LIFO or FIFO behavior.
 * - Explain the main operations clearly: push, pop, enqueue, dequeue.
 * - Mention why the structure is useful for order-based problems and parsing.
 */


class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Stack {
  constructor(value) {
    const newNode = new Node(value);
    this.first = newNode;
    this.length = 1;
  }

  push(value) {
    const newNode = new Node(value);

    if (this.length === 0) {
      this.first = newNode;
    } else {
      newNode.next = this.first;
      this.first = newNode;
      this.length++;
      return this;
    }
  }

  pop() {
    if (this.length === 0) {
      return undefined;
    }

    let temp = this.first;
    this.first = this.first.next;
    temp.next = null;
    this.length--;
    return temp;
  }

  top() {
    if (this.length === 0) {
      return undefined;
    }
    return this.first;
  }
}

let theStack = new Stack(0);
theStack.push(1);
theStack.push(2);
// theStack.pop();
console.log(theStack);
