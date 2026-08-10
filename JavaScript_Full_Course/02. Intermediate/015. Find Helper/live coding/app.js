/*
Lesson: Find Helper
Context: Live Coding
File: 015. Find Helper/live coding/app.js

Purpose:
demonstrates how to locate the first matching element in an array using find.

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

// The find() method is another built-in array helper in JavaScript that allows you to find the first element in an array that matches a specific condition. It returns the value of the first element that satisfies the given testing function, or undefined if no element is found.

// ------------------------------
const peoples = [
  { name: 'abdul', age: 17 },
  { name: 'john', age: 18 },
  { name: 'alex', age: 20 },
  { name: 'jimmy', age: 30 },
  { name: 'alex', age: 30 },
]

const res = peoples.find((person) => person.name === 'alex')
// const filterRes = peoples.filter(person => person.name === 'alex')
// console.log(filterRes);
console.log(res)
// ------------------------------

// ------------------------------
const posts = [
  { id: 1, content: 'Good Post' },
  { id: 1, content: 'funny Post' },
  { id: 1, content: 'sad Post' },
]

const postRes = posts.find((post) => post.content === 'funny post')
console.log(postRes)
// ------------------------------
