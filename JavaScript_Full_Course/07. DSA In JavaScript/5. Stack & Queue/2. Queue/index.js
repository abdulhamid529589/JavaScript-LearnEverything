/**
 * Interview answer guide:
 * - Say: "A stack follows LIFO, so the last inserted item is removed first."
 * - Add: "A queue follows FIFO, so the first inserted item is removed first."
 * - If asked about usage, mention: "These structures are useful for order-based problems like parsing and processing tasks."
 */

/**
 * Queue implementation.
 *
 * A queue follows the First In, First Out rule. It is often used for task
 * scheduling, buffering, and processing items in the same order they arrived.
 *
 * Learning goals:
 * - understand FIFO behavior
 * - practice enqueue and dequeue operations
 * - compare queues with stacks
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

class Queue {
  constructor(value) {
    const newNode = new Node(value);
    this.first = newNode;
    this.last = newNode;
    this.length = 1;
  }

  enqueue(value) {
    const newNode = new Node(value);
    if (this.length === 0) {
      this.first = newNode;
      this.last = newNode;
    }

    this.last.next = newNode;
    this.last = newNode;
    this.length++;
    return this;
  }

  dequeue() {
    if (this.length === 0) {
      return undefined;
    }

    let temp = this.first;

    if (this.length === 1) {
      this.first = null;
      this.last = null;
    }

    this.first = this.first.next;
    temp.next = null;
    this.length--;
    return temp;
  }
}

let myQueue = new Queue(0);
myQueue.enqueue(1);
myQueue.enqueue(2);
myQueue.dequeue();
console.log(myQueue);
