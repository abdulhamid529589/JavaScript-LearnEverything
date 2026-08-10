/*
Lesson: Template Strings
Context: Exercise
File: 01. Template String/exercise/app.js

Purpose:
demonstrates how to create dynamic strings with template literals, embedded expressions, and cleaner multiline output.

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

// 1. Store this in template string ~
// The quick
// brown fox
// jumps over
// the lazy dog

// 2. Create two variables (firstName, lastName)
// 3. Use that variables in template string.

let text = `The quick
brown fox
jumps over
the lazy dog`;

// ----------------
let firstName = "John";
let lastName = "Doe";

let text2 = `Welcome ${firstName}, ${lastName}!`;
// ----------------
