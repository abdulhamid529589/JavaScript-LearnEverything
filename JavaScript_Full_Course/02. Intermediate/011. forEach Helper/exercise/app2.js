/*
Lesson: forEach Helper
Context: Exercise
File: 011. forEach Helper/exercise/app2.js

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

// Practice Set 1

let friends = ["Towhid", "Arman Khan", "Habibi Ehsan", "Habibi Meskat"]

// for (var i = 0; i<friends.length; i++){
//     console.log(friends[i])
// }

friends.forEach((friend) => console.log(friend))


