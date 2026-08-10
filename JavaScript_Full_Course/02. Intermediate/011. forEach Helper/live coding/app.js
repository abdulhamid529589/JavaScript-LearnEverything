/*
Lesson: forEach Helper
Context: Live Coding
File: 011. forEach Helper/live coding/app.js

Purpose:
demonstrates how to iterate over arrays with forEach for side-effect-based operations.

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

////////////////////////////////////////////////
// When we call the forEach helper we pass in anonymous callback function,
// This function gets called one time for every element in the array
// Whatever is inside the function that logic happens
let colors = ["teal", "blue", "red", "green"];

// for (var i = 0; i < colors.length; i++) {
//     console.log(colors[i]);
// }

colors.forEach((color) => console.log(color));

/////////////////////////////////////////////////
const words = ["hello", "bird", "table", "football", "pipe", "code"];

const capWords = words.forEach((word, index, arr) => {
  arr[index] = word[0].toUpperCase() + word.substring(1);
});

console.log(words);
