/*
Lesson: for...in Loop
Context: Exercise
File: 09. for in loop/exercise/app.js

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

// Iterate over object & log the property and the value of that object using for in loop.
const object = { a: 1, b: 2, c: 3 };

for (const property in object) {
  console.log(`${property}: ${object[property]}`);
}

// Exercise 2
// You are given an object representing a student's test scores. Each property of the object represents the subject name (e.g., "Math", "Science") and the value represents the score. Your task is to use the "for...in" loop to calculate and print the average score of the student.

// const testScores = {
//   Math: 90,
//   Science: 85,
//   History: 78,
//   English: 92,
//   Geography: 88,
// };

// Write a function called calculateAverageScore that takes an object representing test scores as an argument and returns the average score of the student.

// const testScores = {
//   Math: 90,
//   Science: 85,
//   History: 78,
//   English: 92,
//   Geography: 88,
// };

// const averageScore = calculateAverageScore(testScores);
// console.log(averageScore); // Output: 86.6

// ****************** SOLUTION
function calculateAverageScore(scores) {
  let totalScore = 0;
  let numSubjects = 0;

  for (let subject in scores) {
    totalScore += scores[subject];
    numSubjects++;
  }

  return totalScore / numSubjects;
}

// Testing the function with the example test scores object
const testScores = {
  Math: 90,
  Science: 85,
  History: 78,
  English: 92,
  Geography: 88,
};

const averageScore = calculateAverageScore(testScores);
console.log(averageScore); // Output: 86.6
