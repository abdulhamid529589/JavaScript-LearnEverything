/*
Lesson: Symbols
Context: Exercise
File: 019. Symbols/exercise/app.js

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

// 1. Create a symbol provide a value of "foo"
// 2. Check the type of that symbol.
// 3. Create empty object
// 4. Store symbol as the property to that object.
// 5. Iterate over Symbol.

let sym = Symbol("foo");
typeof sym; // "symbol"
let symObj = Object(sym);
typeof symObj; // "object"

let obj = {};

obj[Symbol("a")] = "a";

for (let i in obj) {
  console.log(i); // logs "c" and "d"
}
