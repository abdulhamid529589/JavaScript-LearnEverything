/**
 * Interview answer guide:
 * - Say: "A stack follows LIFO, so the last inserted item is removed first."
 * - Add: "A queue follows FIFO, so the first inserted item is removed first."
 * - If asked about usage, mention: "These structures are useful for order-based problems like parsing and processing tasks."
 */

/**
 * Min Stack challenge.
 *
 * A min stack keeps track of the smallest value currently in the stack while
 * still supporting standard push and pop operations. This is a useful exercise
 * in maintaining additional state without sacrificing the core stack behavior.
 *
 * Learning goals:
 * - track extra information while preserving stack rules
 * - understand the importance of efficient state updates
 * - design a structure that supports both normal and special operations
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
    }
    return this;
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

  min() {
    if (this.length === 0) {
      return undefined;
    }

    let current = this.first;
    let minValue = current.value;

    while (current.next) {
      current = current.next;
      if (current.value < minValue) {
        console.log(current.value, minValue);
        minValue = current.value;
      }
    }

    return minValue;
  }
}

let theStack = new Stack();
theStack.push(1);
theStack.push(2);
theStack.push(3);
console.log(theStack.min());
