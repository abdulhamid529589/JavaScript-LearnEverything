/*
Concept Note:
This file shows how async/await makes promise-based code easier to read.
It keeps the logic in a more natural top-to-bottom style while still handling asynchronous operations safely.

What this code teaches:
- How async functions return promises implicitly.
- The role of await in pausing execution until a promise resolves.
- How try/catch handles errors in async functions.

Interview Q&A:
Q: What does async do in a function declaration?
A: It tells JavaScript that the function will return a promise and allows the use of await inside it.

Q: Why is await helpful?
A: It makes asynchronous code look more like synchronous code, which improves readability.
*/

// --------------------------------------------------
// Refactor this code to use async/await
// console.log("Start");

// function getUserDataFromDB(name) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Valid Name");
//       resolve(name);
//     }, 2000);
//   });
// }

// function getUserHobbies() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Getting user hobbies...");
//       resolve(["Football", "Singing", "Solving Math"]);
//     }, 2000);
//   });
// }

// getUserDataFromDB("abdul")
//   .then((name) => getUserHobbies(name))
//   .then((hobby) => console.log(hobby))
//   .catch((err) => console.log(err));

// console.log("End");

// --------------------------------------------------

// Refactoring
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

// getUserDataFromDB("abdul")
//   .then((name) => getUserHobbies(name))
//   .then((hobby) => console.log(hobby))
//   .catch((err) => console.log(err));

async function showUserHobbies() {
  try {
    const name = await getUserDataFromDB('abdul')
    const hobby = await getUserHobbies(name)
    console.log(hobby)
  } catch (error) {
    console.log(error)
  }
}

showUserHobbies()

console.log('End')
