/*
Lesson: Destructuring
Context: Live Coding
File: 07. Destructuring/02. Object Destructuring/live coding/app.js

Purpose:
demonstrates how to unpack values from arrays and objects into named variables with less repetitive code.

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

// In object destructuring order doesn't matter but the name does matter

// --------------------------
// Extracting a property
const student = { name: 'abdul', position: 'First', rollno: '27' }
const { name, position, rollno } = student
console.log(name) // abdul
console.log(position) // First
console.log(rollno) // 27
// --------------------------
