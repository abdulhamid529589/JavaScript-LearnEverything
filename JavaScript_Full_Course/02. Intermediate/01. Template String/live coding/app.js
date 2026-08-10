/*
Lesson: Template Strings
Context: Live Coding
File: 01. Template String/live coding/app.js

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

// Template strings, also known as template literals, are a feature in JavaScript that allows you to create strings with embedded expressions. They are denoted by backticks `` instead of single or double quotes. Template strings provide a more flexible and concise way to construct strings, especially when they involve variables or expressions.

let firstName = 'abdul'
let lastName = 'WebDev'

function intro() {
  return "Hello my name is abdul WebDev & i'm 19 years old"
}

console.log(`Hello my name is ${firstName} ${lastName} & i'm ${19 + 1000} years old.`)
