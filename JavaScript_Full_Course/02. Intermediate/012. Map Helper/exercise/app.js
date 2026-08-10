/*
Lesson: Map Helper
Context: Exercise
File: 012. Map Helper/exercise/app.js

Purpose:
demonstrates how to transform each array item into a new array using map.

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

// 1. Create array with random numbers.
// 2. Map over each item in that array, & multiply each item by 10

const numbers = [65, 44, 12, 4];

function myFunction(num) {
  return num * 10;
}

const newArr = numbers.map(myFunction);
console.log(newArr);
