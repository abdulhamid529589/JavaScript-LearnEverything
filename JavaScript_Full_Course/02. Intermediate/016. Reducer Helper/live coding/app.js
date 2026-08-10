/*
Lesson: Reducer Helper
Context: Live Coding
File: 016. Reducer Helper/live coding/app.js

Purpose:
demonstrates how to aggregate array values into one result using reduce.

What this code is teaching:
- It shows the core syntax and behavior of this JavaScript feature.
- It explains how the code flows step by step and why each operation matters.
- It helps you understand the concept clearly for both coding and interviews.

Interview-style Q&A:
Q: What is this concept used for in real-world JavaScript?
A: It helps developers write cleaner, more maintainable code by simplifying common tasks such as formatting strings, handling data, or applying logic to collections.

Q: Why is this topic important for a junior developer to learn?
A: It is a core language feature that appears in everyday web development work, especially when building UI logic, data processing, and reusable functions.
*/

// The "reducer" method executes a reducer function for array element.
// The "reducer" method returns a single value: the function's accumulated result.
// The "reducer" method does not execute the function for empty array elements.
// The "reducer" method does not change the original array.

// array.reducer(function(total, currentValue, currentIndex, arr), initialValue)

// ------------------------------------
// Example 1
// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((p, c) => {
//   console.log(`Previous: ${p}`);
//   console.log(`Current: ${c}`);
//   return p + c;
//   // p value: 0
//   // c value: [numbers array]

//   // reduce function will run for every item in the array, basically this is what's gonna happen
//   // 0 + 1 => 1
//   // 1 + 2 => 3
//   // 3 + 3 => 6
//   // 6 + 4 => 10
//   // 10 + 5 => 15
// }, 0);

// console.log(sum);
// ------------------------------------

// ------------------------------------
// Example 2
const people = [
  {
    name: 'abdul WebDev',
    age: 18,
  },
  {
    name: 'Alex Mead',
    age: 29,
  },
  {
    name: 'Brain Griffin',
    age: 40,
  },
]

// Ternary Operator
const oldestAge = people.reduce((p, c) => (c.age > p ? c.age : p), 0)
console.log(oldestAge)
// ------------------------------------

// -------------------------------------
// Example 3
// const words = [
//   "apple",
//   "banana",
//   "orange",
//   "banana",
//   "apple",
//   "orange",
//   "apple",
//   "grape",
// ];

// const wordFrequency = words.reduce((frequencyMap, word) => {
//   frequencyMap[word] = (frequencyMap[word] || 0) + 1;
//   return frequencyMap;
// }, {});

// console.log(wordFrequency);
// -------------------------------------
