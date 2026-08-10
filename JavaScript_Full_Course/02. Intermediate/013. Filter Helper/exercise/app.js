/*
Lesson: Filter Helper
Context: Exercise
File: 013. Filter Helper/exercise/app.js

Purpose:
demonstrates how to select elements from an array based on a condition using filter.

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

// 1. Iterate over "ages" array
// 2. Print only adults, those whos age is greater then 18

const ages = [32, 33, 16, 40];

function checkAdult(age) {
  return age >= 18;
}

const res = ages.filter(checkAdult);
console.log(res);
// ---------------------

// ---------------------
// 1. Iterate Over "words" array
// 2. Print only those words which length is greater then 6

const words = [
  "spray",
  "limit",
  "elite",
  "exuberant",
  "destruction",
  "present",
];

const result = words.filter((word) => word.length > 6);
console.log(result);
