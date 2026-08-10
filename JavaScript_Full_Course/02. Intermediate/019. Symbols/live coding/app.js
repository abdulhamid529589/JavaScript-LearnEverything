/*
Lesson: Symbols
Context: Live Coding
File: 019. Symbols/live coding/app.js

Purpose:
demonstrates how to create unique values with Symbol and use them as hidden object keys.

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

// Symbol is a unique and immutable primitive data type introduced in ECMAScript 6 (ES6). A symbol is often used as an identifier for object properties to avoid potential naming conflicts.

// Unlike strings or numbers, symbols are guaranteed to be unique. When you create a symbol, it is unique and cannot be recreated or changed. This uniqueness ensures that symbols will not collide with other property names, even if they have the same string representation.

// -----------------------
// const mySymbol = Symbol();
// const mySymbol = Symbol("My custom symbol");
// -----------------------

// const mySymbol1 = Symbol();
// const mySymbol2 = Symbol("My custom symbol");

// const obj = {};

// obj[mySymbol1] = "Value 1";
// obj[mySymbol2] = "Value 2";

// console.log(obj); // Output: { [Symbol()] : "Value 1", [Symbol(My custom symbol)] : "Value 2" }
// console.log(obj[mySymbol1]); // Output: "Value 1"
// console.log(obj[mySymbol2]); // Output: "Value 2"

const symbol1 = Symbol('name')
const symbol2 = Symbol('name')

console.log(symbol1)
console.log(typeof symbol1)
console.log(symbol1 === symbol2)

const abdul = {}
abdul.age = 17
abdul['gender'] = 'male'
abdul['female'] = 'female'
abdul[symbol1] = 'Alex'
abdul[symbol2] = 'John'
console.log(abdul)
