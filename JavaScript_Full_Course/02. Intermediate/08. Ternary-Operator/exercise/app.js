/*
Lesson: Ternary Operator
Context: Exercise
File: 08. Ternary-Operator/exercise/app.js

Purpose:
demonstrates how to write compact conditional logic using the conditional operator.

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
// REFACTOR THIS CODE & USE TERNARY OPERATOR
// check the age to determine the eligibility to vote
// let age = 15;
// let result;

// if (age >= 18) {
//       result = "You are eligible to vote.";
// } else {
//       result = "You are not eligible to vote yet.";
// }

// console.log(result);
// -------------------------------------

// -------------------------------------
// ternary operator to check the eligibility to vote
let age = 15;
let result =
  age >= 18 ? "You are eligible to vote." : "You are not eligible to vote yet";
console.log(result);
// -------------------------------------

// -------------------------------------
// Create a program which checks if number is positive, negative or zero
let a = 3;
let res = a >= 0 ? (a == 0 ? "zero" : "positive") : "negative";
console.log(`The number is ${res}.`);
// -------------------------------------
