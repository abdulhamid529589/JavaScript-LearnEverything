/*
Lesson: Destructuring
Context: Live Coding
File: 07. Destructuring/01. Array Destructuring/live coding/app.js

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

// --- DESTRUCTURING ---
// Destructuring allows us to "unpack" values from data-structures (Arrays, objects)
// into separate distinct variables.

// --------------------------------
{
  // Basic variable assignment
  const foo = ['one', 'two', 'three']

  const [red, yellow, green] = foo
  console.log(red) // "one"
  console.log(yellow) // "two"
  console.log(green) // "three"
}
// --------------------------------

// --------------------------------
{
  const foo = ['one', 'two']

  const [red, yellow, green, blue] = foo
  console.log(red) // "one"
  console.log(yellow) // "two"
  console.log(green) // undefined
  console.log(blue) //undefined
}
// --------------------------------

// --------------------------------
{
  // DEFAULT VALUES
  let a, b

  ;[a = 5, b = 7] = [1]
  console.log(a) // 1
  console.log(b) // 7
}
// --------------------------------

// --------------------------------
{
  // Swapping variables
  let a = 1
  let b = 3

  ;[a, b] = [b, a]
  console.log(a) // 3
  console.log(b) // 1

  const arr = [1, 2, 3]
  ;[arr[2], arr[1]] = [arr[1], arr[2]]
  console.log(arr) // [1,3,2]
}
// --------------------------------

// --------------------------------
{
  // Parsing an array returned from a function
  const getArray = () => [1, 2]

  let a, b
  ;[a, b] = getArray()
  console.log(a) // 1
  console.log(b) // 2
}
// --------------------------------

// --------------------------------
{
  // Ignoring some returned values
  const getArrayWithThree = () => [1, 2, 3]

  const [a, , b] = getArrayWithThree()
  console.log(a) // 1
  console.log(b) // 3

  const [c] = getArrayWithThree()
  console.log(c) // 1
}
// --------------------------------

// --------------------------------
{
  // Assigning the rest of an array to a variable
  const [a, ...b] = [1, 2, 3]
  console.log(a) // 1
  console.log(b) // [2, 3]
}
// --------------------------------
