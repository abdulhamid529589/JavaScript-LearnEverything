/**
 * Interview answer guide:
 * - Say: "A graph is a set of nodes and edges, and the problem usually depends on how those connections are traversed."
 * - Add: "I would explain whether I am solving a traversal, connectivity, or pathfinding problem."
 * - If asked about implementation, mention: "Visited tracking is important to avoid loops and repeated work."
 */

/**
 * Graph data structure.
 *
 * A graph models relationships between nodes through edges. Graphs are used for
 * maps, social networks, networks, and many pathfinding problems, which makes
 * them one of the most important abstract data structures.
 *
 * Learning goals:
 * - understand nodes and connections
 * - see how relationships can be represented in code
 * - recognize why graph problems are often more complex than linear structures
 */

/**
 * Interview notes:
 * - Explain what the nodes and edges represent in the problem.
 * - Mention whether the solution uses traversal, shortest path, or connectivity logic.
 * - Be ready to talk about complexity and the difference between visited and unvisited nodes.
 */


class Graph {
  constructor() {
    this.adjacencyList = {};
  }

  addVertex(vtx) {
    if (!this.adjacencyList[vtx]) {
      this.adjacencyList[vtx] = [];
      return true;
    }
    return false;
  }

  addEdge(vtx1, vtx2) {
    if (this.adjacencyList[vtx1] && this.adjacencyList[vtx2]) {
      this.adjacencyList[vtx1].push(vtx2);
      this.adjacencyList[vtx2].push(vtx1);
      return true;
    }
    return false;
  }

  removeEdge(vtx1, vtx2) {
    if (this.adjacencyList[vtx1] && this.adjacencyList[vtx2]) {
      this.adjacencyList[vtx1] = this.adjacencyList[vtx2].filter(
        (v) => v !== vtx2
      );

      this.adjacencyList[vtx2] = this.adjacencyList[vtx2].filter(
        (v) => v !== vtx1
      );
      return true;
    }
    return false;
  }

  removeVertex(vtx) {
    if (!this.adjacencyList[vtx]) return undefined;

    for (let neighbor of this.adjacencyList[vtx]) {
      this.adjacencyList[neighbor] = this.adjacencyList[neighbor].filter(
        (v) => v !== vtx
      );
    }

    delete this.adjacencyList[vtx];
    return this;
  }
}

let g = new Graph();
// ----------------
// g.addVertex("A");
// g.addVertex("B");
// g.addEdge("A", "B");
// ----------------

// ----------------
// g.addVertex("A");
// g.addVertex("B");
// g.addVertex("C");
// g.addEdge("A", "B");
// g.addEdge("B", "C");
// g.addEdge("C", "A");
// console.log(g);
// g.removeEdge("A", "B");
// console.log(g);
// ----------------

g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("A", "D");
g.addEdge("B", "D");
g.addEdge("C", "D");
console.log(g);
g.removeVertex("D");
console.log(g);
