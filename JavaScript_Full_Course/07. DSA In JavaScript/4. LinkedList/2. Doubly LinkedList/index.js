/**
 * Interview answer guide:
 * - Say: "A linked list is made of nodes where each node points to the next one, so traversal depends on following pointers."
 * - Add: "Unlike arrays, linked lists are better for insertion and deletion in the middle, but slower for random access."
 * - If asked about edge cases, mention: "I would carefully handle the head, tail, and single-node cases."
 */

/**
 * Doubly linked list implementation.
 *
 * This version adds a backward reference so each node can point to both the next
 * and previous node. That extra pointer makes some operations more flexible, but
 * it also increases memory usage.
 *
 * Learning goals:
 * - compare singly linked lists with doubly linked lists
 * - understand how backward pointers change traversal
 * - practice building a more advanced node structure
 */

/**
 * Interview notes:
 * - Explain how nodes connect and why pointers matter in this structure.
 * - Compare linked lists with arrays when discussing access and insertion costs.
 * - Mention edge cases such as inserting at the beginning or removing the only node.
 */


class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor(value) {
    const newNode = new Node(value);
    this.head = newNode;
    this.tail = this.head;
    this.length = 1;
  }

  push(value) {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }

    this.length++;
    return this;
  }

  pop() {
    if (this.length === 0) {
      return undefined;
    }

    let temp = this.tail;

    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      this.tail = this.tail.prev;
      this.tail.next = null;
      temp.prev = null;
    }

    this.length--;
    return temp;
  }

  unshift(value) {
    const newNode = new Node(value);

    if (this.length === 0) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }

    this.length++;
    return this;
  }

  shift() {
    if (this.length === 0) {
      return undefined;
    }

    let temp = this.head;

    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
      this.head.prev = null;
      temp.next = null;
    }
    this.length--;
    return temp;
  }
}

let myDoublyLinkedList = new DoublyLinkedList(0);
myDoublyLinkedList.push(1);
// myDoublyLinkedList.pop();
// myDoublyLinkedList.shift();
console.log(myDoublyLinkedList);
