/*
Concept Note:
This file refactors callback-based async code into promise-based code.
Promises provide a cleaner way to handle success and failure in asynchronous operations and help reduce callback nesting.

What this code teaches:
- How Promise objects represent future results.
- The role of resolve and reject.
- How then() and catch() simplify async control flow.

Interview Q&A:
Q: What is a Promise?
A: A Promise is an object that represents the eventual success or failure of an asynchronous operation.

Q: Why are Promises better than deep callback nesting?
A: They create a more linear and readable flow for handling async results.
*/

// ----------------------------------------------
// Refactor this code to use Promises
// console.log("Start");

// function getUserDataFromDB(name, callback) {
//   setTimeout(() => {
//     console.log("Getting User Name...");
//     callback(name);
//   }, 2000);
// }

// function getUserHobbies(name, callback) {
//   setTimeout(() => {
//     console.log("Getting user hobbies...");
//     callback(["Cricket", "Reading", "Dancing"]);
//   }, 2000);
// }

// getUserDataFromDB("abdul", (data) => {
//   console.log(data);
//   getUserHobbies(data, (hobby) => {
//     console.log(hobby);
//   });
// });

// console.log("End");
// ----------------------------------------------

// Solution
console.log('Start')

function getUserDataFromDB(name) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Valid Name')
      resolve(name)
    }, 2000)
  })
}

function getUserHobbies() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Getting user hobbies...')
      resolve(['Football', 'Singing', 'Solving Math'])
    }, 2000)
  })
}

getUserDataFromDB('abdul')
  .then((name) => getUserHobbies(name))
  .then((hobby) => console.log(hobby))
  .catch((err) => console.log(err))

console.log('End')
// ---------------------------
