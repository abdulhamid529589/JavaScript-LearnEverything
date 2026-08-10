/*
Lesson: Destructuring
Context: Live Coding
File: 07. Destructuring/03. Rename Destructuring/live coding/app.js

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

// --------------------------
// Assigning new variable names
const num = { x: 100, y: 200 }
const { x: new1, y: new2 } = num

console.log(new1) //100
console.log(new2) //200
// --------------------------

// --------------------------
// Assignment without declaration
let name, division
;({ name, division } = { name: 'abdul', division: 'First' })
console.log(name) // abdul
console.log(division) // First
// --------------------------

// --------------------------
// Object destructuring and rest operator
let { a, b, ...args } = { a: 100, b: 200, c: 300, d: 400, e: 500 }
console.log(a)
console.log(b)
console.log(args)
// --------------------------
