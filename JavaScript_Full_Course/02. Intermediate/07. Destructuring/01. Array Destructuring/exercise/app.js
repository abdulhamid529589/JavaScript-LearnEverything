/*
Lesson: Destructuring
Context: Exercise
File: 07. Destructuring/01. Array Destructuring/exercise/app.js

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

const colors = ["red", "green", "blue", "yellow", "orange"];

// Your task is to use array destructuring to extract the first three colors from the colors array and assign them to separate variables named color1, color2, and color3.

// After extracting the colors, log each variable's value to the console.

const [color1, color2, color3] = colors;
console.log(color1, color2, color3);
