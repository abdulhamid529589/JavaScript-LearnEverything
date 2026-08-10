/*
Lesson: Rest Operator
Context: Live Coding
File: 06. Rest Operator/live coding/app.js

Purpose:
demonstrates how to collect multiple arguments into a single array parameter.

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

// The rest parameter syntax allows a function to accept an indefinite number of arguments
// as an array, providing a way to represent variadic functions in JavaScript.
function user(...userData) {
  console.log(userData)
}

user('abdul', 17, 'Male', 'Programming')

// ---------------------------
double = (...numbers) => numbers.map((num) => num * 2)
console.log(double(1, 2, 3, 4, 5))
// ---------------------------

function person(firstName, lastName, ...hobbies) {
  console.log('First Name: ', firstName)
  console.log('Last Name: ', lastName)
  console.log('Hobbies: ', hobbies)
}

person('abdul', 'WebDev', 'programming', 'football')
