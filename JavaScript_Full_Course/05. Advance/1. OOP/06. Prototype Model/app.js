/*
Concept Note:
This file introduces the prototype model, which is the mechanism JavaScript uses for inheritance behind the scenes.
Every object can inherit properties and methods from a prototype object, which is why JavaScript behaves differently from class-based languages.

What this code teaches:
- How prototypes are connected to objects.
- How to inspect an object's prototype chain.
- Why arrays, strings, and functions all inherit behavior from their prototypes.

Interview Q&A:
Q: What is a prototype in JavaScript?
A: A prototype is an object that other objects can inherit properties and methods from.

Q: Why is the prototype chain important?
A: It allows objects to reuse functionality without duplicating code.
*/

// Every javascript object has a anonymous property called prototype
// Remember functions & arrays are also a object
// that prototype will be the parent of that object, prototype property is object by itself, which have some special properties & methods

// Every object is associated with another object.
// The object (a) is associated with [[Prototype]] Object
// -> which means a object will inherit all properties of Object.prototype || [[Prototype]]

// We can check the prototype of something in 3 ways:
// --> obj.__proto__
// --> obj.constructor.prototype
// --> Object.getPrototypeOf(a)

// ********* Checking the Prototype
// const obj = {};
// console.log(obj.__proto__.__proto__);

// const arr = new Array();
// console.log(arr.__proto__.__proto__.__proto__);

// const str = new String();
// console.log(str.__proto__.__proto__.__proto__);

function Person(firstName, lastName, pl) {
  this.firstName = firstName
  this.lastName = lastName
  this.pl = pl
}

const abdul = new Person('abdul', 'WebDev', 'JavaScript')
console.log(abdul)
console.log(abdul.__proto__)
console.log(abdul.__proto__.__proto__)
console.log(abdul.__proto__.__proto__.__proto__)

// -------------------------------
// ********* Changing the Built-in Methods
// console.log(Array.prototype);
// Array.prototype.pop = function () {
//   return "POP IT UP BABE";
// };

// const myArr = ["one", "two", "three"];
// console.log(myArr.pop()); // POP IT UP BABE
// -------------------------------

// -------------------------------
// ********* We can define our own method as well
// String.prototype.hello = function () {
//   console.log(this);
//   console.log(this.toUpperCase());
// };

// console.log("this is a string".hello()); // Uppercase : THIS IS A STRING
// -------------------------------
