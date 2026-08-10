/*
Lesson: for...of Loop
Context: Exercise
File: 010. for of loop/exercise/app2.js

Purpose:
demonstrates how to iterate over iterable values such as arrays, strings, and maps.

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

let friends = ["Abdul Hamid", "Rakib", "Rahim"]

for (let friend of friends) {
    console.log(friend)
}


// Practice Set 2
const greeting = "Hello"
for (const char of greeting){
    console.log(char)
}

