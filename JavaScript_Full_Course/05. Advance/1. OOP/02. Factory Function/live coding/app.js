/*
Concept Note:
This example shows how a factory function can be used to generate object instances with shared structure but different data.
The key benefit is that the logic for object creation is centralized in one place, which makes the code easier to maintain and reuse.

What this code teaches:
- The difference between a factory function and a constructor.
- How to build objects dynamically from input values.
- Why object methods can be created inside the factory function.

Interview Q&A:
Q: What makes a factory function different from a constructor?
A: A factory function returns an object directly and does not rely on the new keyword.

Q: Why is this pattern useful in real projects?
A: It reduces repetition, improves readability, and makes object creation more controlled.
*/

// A factory function is a type of function that is used to create and return objects. It's a design pattern that provides an alternative way to create objects compared to using constructors and the new keyword.

// ------------------------------------------
// let abdul = {
//   firstName: "abdul",
//   lastName: "WebDev",
//   fullName: function () {
//     console.log(
//       `Hello my name is ${this.firstName} ${this.lastName} & i love javascript`
//     );
//   },
// };

// let john = {
//   firstName: "John",
//   lastName: "doe",
//   fullName: function () {
//     console.log(
//       `Hello my name is ${this.firstName} ${this.lastName} & i love javascript`
//     );
//   },
// };

// john.fullName();

// ------------------------------------------
// function createPerson(firstName, lastName, pl) {
//   return {
//     firstName: "john",
//     lastName: "doe",
//     fullName: function () {
//       console.log(
//         `Hello my name is ${this.firstName} ${this.lastName} & i love ${this.pl}`
//       );
//     },
//   };
// }

// const john = createPerson("John", "Doe", "Python");
// const abdul = createPerson("abdul", "WebDev", "Golang");
// const jordan = createPerson("jordan", "peterson", "JavaScript");
// console.log(john);
// console.log(abdul);
// console.log(jordan);

// console.log(john.fullName());
// console.log(abdul.fullName());
// console.log(jordan.fullName());
// ------------------------------------------

// ------------------------------------------
function createPerson(firstName, lastName, pl) {
  return {
    firstName: firstName,
    lastName: lastName,
    pl: pl,
    fullName: function () {
      console.log(`Hello my name is ${this.firstName} ${this.lastName} & i love ${this.pl}`)
    },
  }
}

const john = createPerson('John', 'Doe', 'Python')
const abdul = createPerson('abdul', 'WebDev', 'Golang')
const jordan = createPerson('jordan', 'peterson', 'JavaScript')
console.log(john)
console.log(abdul)
console.log(jordan)

console.log(john.fullName())
console.log(abdul.fullName())
console.log(jordan.fullName())
// ------------------------------------------
