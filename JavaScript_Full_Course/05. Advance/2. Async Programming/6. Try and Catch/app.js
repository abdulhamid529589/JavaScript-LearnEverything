/*
Concept Note:
This file introduces error handling with try and catch.
It shows how to keep an application stable by catching runtime errors and responding gracefully rather than stopping the whole program.

What this code teaches:
- How try blocks contain code that might fail.
- How catch blocks handle errors safely.
- Why returning a fallback value can make applications more resilient.

Interview Q&A:
Q: What is the purpose of try/catch?
A: It allows developers to handle errors without crashing the application.

Q: Why is returning null a common fallback strategy?
A: It gives the program a predictable value when parsing or processing fails.
*/

// In JavaScript, try and catch are keywords used to implement error handling. Error handling is essential when writing code to gracefully handle unexpected errors and exceptions that may occur during program execution. The try and catch blocks work together to enable developers to catch and handle errors, preventing them from crashing the entire application.

function parseJSON(jsonString) {
  try {
    const parsedData = JSON.parse(jsonString)
    return parsedData
  } catch (error) {
    // Handling the error
    console.error('An error occurred while parsing JSON:', error.message)
    return null // Return null as a default value in case of an error
  }
}

const validJSON = '{"name": "John", "age": 30}'
const invalidJSON = '{"name": "John", "age": 30,}'

const result1 = parseJSON(validJSON)
console.log(result1) // Output: { name: "John", age: 30 }

const result2 = parseJSON(invalidJSON)
// Output: An error occurred while parsing JSON: Unexpected token } in JSON at position 26 null
