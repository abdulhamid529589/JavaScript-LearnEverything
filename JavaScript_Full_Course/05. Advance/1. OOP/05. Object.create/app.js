/*
Concept Note:
This example uses Object.create() to build objects that inherit directly from another object.
This is a very important concept because it shows inheritance without relying on classes or constructors.

What this code teaches:
- How Object.create() sets an object's prototype.
- Why a child object can reuse methods from a parent object.
- How to define object properties at creation time.

Interview Q&A:
Q: What does Object.create() do?
A: It creates a new object and uses another object as its prototype.

Q: Why is Object.create() useful for inheritance?
A: It gives you a simple and explicit way to establish prototype-based inheritance.
*/

// The Object.create() method creates a new object, using an existing object as the prototype of the newly created object.

let person = {
  greet: function () {
    console.log(`Hello my name is ${this.firstName} ${this.lastName}`)
  },
}

const abdul = Object.create(person)
abdul.firstName = 'abdul'
abdul.lastName = 'WebDev'
abdul.greet()

let john = Object.create(person, {
  firstName: { value: 'John' },
  lastName: { value: 'Doe' },
})

console.log(john)
john.greet()
