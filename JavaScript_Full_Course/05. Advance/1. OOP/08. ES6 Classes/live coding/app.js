/*
Concept Note:
This file shows how ES6 classes provide a cleaner syntax for object-oriented programming in JavaScript.
It demonstrates both class creation and inheritance, making it easier to move from prototype-based examples to modern class-based code.

What this code teaches:
- The difference between instance members and prototype members.
- How inheritance works with extends.
- Why classes simplify object creation in larger applications.

Interview Q&A:
Q: What is the purpose of the constructor method in a class?
A: It initializes the object’s properties when a new instance is created.

Q: What is the difference between a method inside the class body and a method assigned inside the constructor?
A: Methods declared in the class body are shared through the prototype, while methods assigned in the constructor are created on each instance.
*/

// Classes are one of the features introduced in the ES6 version of JavaScript.
// A class is a blueprint for the object. You can create an object from the class.

// You can think of the class as a sketch (prototype) of a house. It contains all the details about the floors, doors, windows, etc. Based on these descriptions, you build the house.

// Since many houses can be made from the same description, we can create many objects from a class.

// Class Declaration
class Person {
  constructor(firstName, lastName, age) {
    // Instance Members
    this.firstName = firstName
    this.lastName = lastName
    this.age = age
    this.printUserInfo = function () {
      return `Name: ${this.firstName} ${this.lastName}, Age: ${this.age}`
    }
  }
  // Prototype Members
  greeting() {
    return `Hello there ${this.firstName} ${this.lastName}`
  }
}

// const alex = new Person("Alex", "Mead", 19);
// console.log(alex);
// console.log(alex.printUserInfo());

// Inheritance
class Programmer extends Person {
  constructor(firstName, lastName, age, pl, experience) {
    super(firstName, lastName, age) // This just calls the parent class constructor
    this.pl = pl
    this.experience = experience
  }
}

const john = new Programmer('John', 'Doe', 19, 'JavaScript', 12)
console.log(john)
console.log(john.greeting())
