/*
Lesson: Sets
Context: Exercise
File: 018. Sets/exercise/app.js

Purpose:
demonstrates how to use the Set collection to store unique values.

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

// 1. Create a Set name (letters)
// 2. Add ("a", "b", "c") as properties
// 3. Add ("a", "b", "c") as values
// 4. Iterate over Set & log the values.

// -------------------------------
// Create a Set
const letters = new Set();

// Add Values to the Set
letters.add("a");
letters.add("b");
letters.add("c");

// Create Variables
const a = "a";
const b = "b";
const c = "c";

for (let value of letters) {
  console.log(value);
}

// --------- TOTALLY OPTIONAL & ALSO REQUIRES THE KNOWLEDGE OF REGEX
// Write a function called (getUniqueLetters) that takes a string as input and returns a Set containing all the unique letters (case-insensitive) present in the string.

// output should look something like this 👇
// const text = "Hello World";

// const uniqueLettersSet = getUniqueLetters(text);
// console.log(uniqueLettersSet);
// OUTPUT 👉 Set(7) { 'h', 'e', 'l', 'o', ' ', 'w', 'r' }

// ************* SOLUTION

function getUniqueLetters(str) {
  const uniqueLetters = new Set();
  const lowercaseStr = str.toLowerCase();

  for (const char of lowercaseStr) {
    if (/[a-z]/i.test(char)) {
      uniqueLetters.add(char);
    }
  }

  return uniqueLetters;
}

const text = "Hello World";
const uniqueLettersSet = getUniqueLetters(text);
console.log(uniqueLettersSet);
