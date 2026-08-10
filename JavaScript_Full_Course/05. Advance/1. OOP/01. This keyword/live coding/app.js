/*
Concept Note:
This file is a practical walkthrough of how this changes across different contexts in JavaScript.
It shows that this is not a fixed value; it depends on the execution context, the object that calls the function, and whether the function is a regular function or an arrow function.

What this code teaches:
- How this behaves in the global scope.
- How this points to the owning object inside a method.
- Why arrow functions behave differently from regular functions.

Interview Q&A:
Q: What does this refer to in the global scope?
A: In a browser environment, this usually refers to the window object.

Q: Why does obj.fullName() return the correct name?
A: Because inside a method call, this is bound to the object that owns the method.
*/

// --------------------------
// Using "this" as a global scope
console.log(window)
console.log(this)
console.log(this === window)

window.firstName = 'abdul'
this.lastName = 'WebDev'

let fullName = function () {
  console.log(`Hello my name is ${this.firstName} ${this.lastName}`)
}

fullName()
// --------------------------

// --------------------------
// Using "this" in object
const obj = {
  name: 'abdul',
  lastName: 'WebDev',
  fullName: function () {
    // this keyword will now refer to the owner obj which in this case is
    // the (obj)
    // return this;
    return `${this.name} ${this.lastName}`
  },
}

const res = obj.fullName()
console.log(res)
// --------------------------

// --------------------------
// Using "this" in Function
function callThis() {
  return this
}

const res2 = callThis()
console.log(res2)
// --------------------------

// --------------------------
// using "this" keyword in arrow method
const obj2 = {
  name: 'John',
  regularFunction: function () {
    return this.name
  },
  arrowFunction: () => this.name,
}

console.log(obj2.regularFunction()) // Output: 'John'
console.log(obj2.arrowFunction()) // Output: undefined
// --------------------------

// --------------------------
let abdul = {
  firstName: 'abdul',
  lastName: 'WebDev',
  fullName: function () {
    // let firstName = "abdul";
    // let lastName = "WebDev";
    console.log(`Hello my name is ${this.firstName} ${this.lastName}`)
  },
}

abdul.fullName()
// --------------------------
