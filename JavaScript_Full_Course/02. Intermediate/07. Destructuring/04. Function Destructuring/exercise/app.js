/*
Lesson: Destructuring
Context: Exercise
File: 07. Destructuring/04. Function Destructuring/exercise/app.js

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

// ----------------- Instructions
// You are given a function getStudentInfo that takes an object representing a student as an argument. The student object has the following properties:

// const student = {
//   name: "John Doe",
//   age: 20,
//   rollNumber: "A123",
//   courses: ["Mathematics", "Science", "History"],
// };

// Your task is to use function destructuring to extract the name, age, and courses properties from the student object and then return them as an object from the getStudentInfo function.

// const student = {
//   name: "John Doe",
//   age: 20,
//   rollNumber: "A123",
//   courses: ["Mathematics", "Science", "History"],
// };

// const { name, age, courses } = getStudentInfo(student);
// console.log(name); // John Doe
// console.log(age); // 20
// console.log(courses); // ["Mathematics", "Science", "History"]

// Write the getStudentInfo function using function destructuring to achieve this task.
// ------------------------------------------

// *********** Solutions
function getStudentInfo({ name, age, courses }) {
  return { name, age, courses };
}

// Testing the function with the example student object
const student = {
  name: "John Doe",
  age: 20,
  rollNumber: "A123",
  courses: ["Mathematics", "Science", "History"],
};

const { name, age, courses } = getStudentInfo(student);
console.log(name); // John Doe
console.log(age); // 20
console.log(courses); // ["Mathematics", "Science", "History"]
