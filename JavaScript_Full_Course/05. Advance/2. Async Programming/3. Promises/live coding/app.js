/*
Concept Note:
This file introduces promises as a way to handle asynchronous work more clearly and predictably.
A promise allows code to wait for a result without blocking execution and gives a structured way to handle both success and error states.

What this code teaches:
- How to create a Promise.
- How resolve and reject control promise state.
- How then() and catch() are used for flow control.

Interview Q&A:
Q: What does a Promise return?
A: It returns an object that can later resolve to a value or reject with an error.

Q: When do you use catch()?
A: You use catch() to handle any errors that happen in the promise chain.
*/

// function checkNumber(number) {
//   return new Promise((resolve, reject) => {
//     if (number % 2 === 0) {
//       resolve(`${number} is an even number.`);
//     } else {
//       reject(`${number} is an odd number.`);
//     }
//   });
// }

// // const numberToCheck = 7; // odd
// const numberToCheck = 2; // even

// checkNumber(numberToCheck)
//   .then((message) => {
//     console.log("Success:", message);
//   })
//   .catch((error) => {
//     console.error("Error:", error);
//   });

// ---------------------------
// Refactoring the previous example to use (Promises)
// function fetchData() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const data = "Inside (callbackHell) Function";
//       console.log(data);
//       resolve(data);
//     }, 2000);
//   });
// }

// function firstFunc(data) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const processedData = `${data} - Processed First`;
//       console.log("Inside (firstFunc) Function");
//       resolve(processedData);
//     }, 1000);
//   });
// }

// function secondFunc(data) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const processedData = `${data} - Processed Second`;
//       console.log("Inside (secondFunc) Function.");
//       resolve(processedData);
//     }, 1500);
//   });
// }

// fetchData()
//   .then((data) => firstFunc(data))
//   .then((processedData1) => secondFunc(processedData1))
//   .then((processedData2) => {
//     console.log(
//       `Final result of all functions with Promises: ${processedData2}`
//     );
//   })
//   .catch((error) => {
//     console.error("Error:", error);
//   });
// ---------------------------
