/*
Concept Note:
This file compares synchronous and asynchronous JavaScript execution.
It shows that JavaScript can continue running other code while waiting for long operations such as timers, network requests, or file access.

What this code teaches:
- The difference between blocking and non-blocking behavior.
- Why setTimeout() makes code asynchronous.
- How the event loop affects execution order.

Interview Q&A:
Q: What is the difference between synchronous and asynchronous code?
A: Synchronous code runs line by line and blocks the next line until the current one finishes, while asynchronous code allows later tasks to continue.

Q: Why does the output appear in a different order here?
A: Because the timer callback runs later, after the main thread finishes the current synchronous statements.
*/

// ********** Synchronous Code
// function myFunc() {
//   console.log("Inside function");
// }

// console.log("Start");
// myFunc();
// console.log("End");

// ********** Asynchronous Code
console.log('Start')

setTimeout(() => {
  console.log('Inside SetTimeOut')
}, 2000)

console.log('End')
