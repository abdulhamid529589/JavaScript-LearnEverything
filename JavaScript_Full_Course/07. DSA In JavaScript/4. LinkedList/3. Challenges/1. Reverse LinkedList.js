/**
 * Interview answer guide:
 * - Say: "A linked list is made of nodes where each node points to the next one, so traversal depends on following pointers."
 * - Add: "Unlike arrays, linked lists are better for insertion and deletion in the middle, but slower for random access."
 * - If asked about edge cases, mention: "I would carefully handle the head, tail, and single-node cases."
 */

/**
 * Reverse linked list challenge.
 *
 * Reversing a linked list is a classic exercise because it teaches how to change
 * the direction of pointers carefully. It is a good example of how linked-list
 * problems require attention to node relationships rather than index-based access.
 *
 * Learning goals:
 * - reason about pointer changes
 * - preserve the list structure while reversing it
 * - understand why linked-list operations need careful handling
 */

/**
 * Interview notes:
 * - Explain how nodes connect and why pointers matter in this structure.
 * - Compare linked lists with arrays when discussing access and insertion costs.
 * - Mention edge cases such as inserting at the beginning or removing the only node.
 */


class Node {
  constructor(value) {
    this.head = value;
    this.next = null;
  }
}

class LinkedList {
  constructor(value) {
    this.head = new Node(value);
    this.tail = this.head;
    this.length = 1;
  }

  push(value) {
    let newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    }

    this.tail.next = newNode;
    this.tail = newNode;
    this.length++;
  }

  reverse() {
    let temp = this.head;
    this.head = this.tail;
    this.tail = temp;
    let next = temp;
    let prev = null;

    for (let i = 0; i < this.length; i++) {
      next = temp.next;
      temp.next = prev;
      prev = temp;
      temp = next;
    }

    return this;
  }
}

const myLinkedList = new LinkedList(1);
myLinkedList.push(2);
myLinkedList.push(3);
myLinkedList.push(4);
console.log(myLinkedList.reverse());
