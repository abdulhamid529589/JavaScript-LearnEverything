/*
Lesson: for...in Loop
Context: Live Coding
File: 09. for in loop/live coding/app.js

Purpose:
demonstrates how to iterate over enumerable properties of an object.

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

// The "for...in" loop in JavaScript is used to iterate over the enumerable properties of an object. It is a way to loop through the keys (property names) of an object.

// for (let key in object) {...}

// Here, variable is a variable that will represent each property name (key) during each iteration, and object is the object being looped through.

// --------------------------
let person = {
  name: "Abdul Hamid",
  age: 21,
  gender: "Male",
};

for (let key in person) {
  console.log(key, person[key]);
}
// --------------------------

// --------------------------
let list = ["one", "two", "three", "four"];

for (let index in list) {
  console.log(`${index}: ${list[index]}`);
}
// --------------------------
