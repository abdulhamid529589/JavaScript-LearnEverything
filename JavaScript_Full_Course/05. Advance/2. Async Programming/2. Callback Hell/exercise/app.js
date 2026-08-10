/*
Concept Note:
This exercise introduces callback-based async flow.
The code simulates retrieving user data and hobbies with delays, which shows how nested callbacks can become hard to read and maintain.

What this code teaches:
- How callbacks are used to continue execution after async work.
- Why nested callbacks create a pyramid of code.
- How async operations can be chained with functions.

Interview Q&A:
Q: What is a callback?
A: A callback is a function passed into another function and executed later after some work completes.

Q: Why is this pattern called callback hell?
A: Because multiple nested callbacks make the code deeply indented and difficult to follow.
*/

// 1. At the middle of Start and End do this 👇

// -> Create a function name (getUserDataFromDB) which will take name and callback as parameters
// --> use setTimeout() & print "Getting User Name" & then pass your name as an argument to callback parameter.
// --> this process should take 2s

// -> Create a function name (getUserHobbies) which will take name and callback as parameters
// --> use setTimeout() & print "Getting User hobbies" & then pass your your hobbies array as an argument to callback parameter.
// --> this process should also take 2s

// -> Execute getUserDataFromDB function & pass your name for the first parameter & callback function for the second argument and this callback function should also take a (data) parameter.
// --> In that callback function log (data) to the console
// --> execute getUserHobbies function and pass your data param and also pass another callback function which will take
// ---> hobby as parameter and just log that parameter to the console, run the code and see the result.

// Your code should look something like this 👇
// getUserDataFromDB("abdul", (data) => {
//   console.log(data);
//   getUserHobbies(data, (hobby) => {
//     console.log(hobby);
//   });
// });

console.log('Start')

function getUserDataFromDB(name, callback) {
  setTimeout(() => {
    console.log('Getting User Name...')
    callback(name)
  }, 2000)
}

function getUserHobbies(name, callback) {
  setTimeout(() => {
    console.log('Getting user hobbies...')
    callback(['Cricket', 'Reading', 'Dancing'])
  }, 2000)
}

getUserDataFromDB('abdul', (data) => {
  console.log(data)
  getUserHobbies(data, (hobby) => {
    console.log(hobby)
  })
})

console.log('End')
