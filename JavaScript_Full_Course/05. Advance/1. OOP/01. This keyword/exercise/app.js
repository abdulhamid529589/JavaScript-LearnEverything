/*
Concept Note:
This example demonstrates how the this keyword behaves differently in regular functions versus arrow functions.
The core idea is that regular functions get their own this value based on how the function is called, while arrow functions inherit this from the surrounding lexical scope.

What this code teaches:
- How object methods can access object properties through this.
- Why arrow functions can behave unexpectedly when used as object methods.
- The difference between dynamic binding and lexical binding.

Interview Q&A:
Q: What is the difference between a regular function and an arrow function in relation to this?
A: A regular function gets its own this depending on the call site, but an arrow function uses this from the surrounding scope.

Q: Why does greetArrow return undefined in this example?
A: Because the arrow function does not create its own this, so it looks outside the object and finds no value for the expected property.
*/

// Create a person object and store your name & age
// -> Also create a method name (greetRegular) by using a regular function
//  --> Print this message `Hello, my name is ${this.name} & I'm ${this.age} years old.`
// -> Create one more method name (greetArrow) using arrow function
//  --> Print this message `Hello, my name is ${this.name} & I'm ${this.age} years old.`

// *************** SOLUTION

// Create a person object
const person = {
  name: 'John',
  age: 30,

  // Method using a regular function
  greetRegular: function () {
    return `Hello, my name is ${this.name} & I'm ${this.age} years old.`
  },

  // Method using an arrow function
  greetArrow: () => {
    return 'Hello, my name is ' + this.name + ' and I am ' + this.age + ' years old.'
  },
}

console.log(person.greetRegular()) // Output: Hello, my name is John and I am 30 years old.
console.log(person.greetArrow()) // Output: Hello, my name is undefined and I am undefined years old.
