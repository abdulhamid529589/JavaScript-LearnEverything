/*
Lesson: Reducer Helper
Context: Exercise
File: 016. Reducer Helper/exercise/app.js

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

// -------------------------------------
// Write a function called calculateProduct that takes an array of numbers as an argument and returns the product of all the numbers in the array.

// Write the calculateProduct function using the reduce() method to achieve this task.

// Something like this 👇
// const numbers = [2, 3, 4, 5];

// const product = calculateProduct(numbers);
// console.log(product); // 120
// -------------------------------------

// Solution
function calculateProduct(arr) {
  const product = arr.reduce(
    (accumulator, currentValue) => accumulator * currentValue,
    1
  );
  return product;
}

const numbers = [2, 3, 4, 5];
const product = calculateProduct(numbers);
console.log(product); // Output: 120
