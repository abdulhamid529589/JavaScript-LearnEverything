/*
Concept Note:
This file introduces JavaScript's built-in constructors such as Number, String, Boolean, Array, and Object.
These constructors allow you to create objects that represent primitive values or standard native structures, even though they are not the same as primitive literals.

What this code teaches:
- The difference between primitives and objects created with constructors.
- How wrapper objects behave.
- Why JavaScript has both literal syntax and constructor syntax.

Interview Q&A:
Q: What is the difference between a primitive and an object created with a constructor?
A: Primitives are simple values, while constructor-based objects are wrapper objects with additional properties and methods.

Q: Why might developers avoid using new Number() in normal code?
A: It creates object wrappers, which can be less intuitive and can cause unexpected comparisons.
*/

// Built-in constructors, also known as native constructors, are standard constructors provided by JavaScript that allow you to create objects of various data types. These constructors are available globally and do not need to be explicitly defined. They provide a convenient way to create instances of primitive data types and built-in objects.

// --> Number Constructor:
const num1 = new Number(42)
console.log(typeof num1) // Output: "object"
console.log(num1.valueOf()) // Output: 42

const num2 = 7
console.log(typeof num2) // Output: "number"

// --> String Constructor
const str1 = new String('Hello')
console.log(typeof str1) // Output: "object"
console.log(str1.valueOf()) // Output: "Hello"

const str2 = 'World'
console.log(typeof str2) // Output: "string"

// --> Boolean Constructor
const bool1 = new Boolean(true)
console.log(typeof bool1) // Output: "object"
console.log(bool1.valueOf()) // Output: true

const bool2 = false
console.log(typeof bool2) // Output: "boolean"

// --> Array Constructor
const arr1 = new Array(1, 2, 3)
console.log(arr1) // Output: [1, 2, 3]
console.log(Array.isArray(arr1)) // Output: true

const arr2 = [4, 5, 6]
console.log(arr2) // Output: [4, 5, 6]
console.log(Array.isArray(arr2)) // Output: true

// --> Object Constructor
const obj1 = new Object()
obj1.name = 'John'
obj1.age = 30
console.log(obj1) // Output: { name: "John", age: 30 }

const obj2 = { city: 'New York' }
console.log(obj2) // Output: { city: "New York" }

// ==> and there are countless more...
