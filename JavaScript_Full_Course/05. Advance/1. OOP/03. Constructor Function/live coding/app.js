/*
Concept Note:
This file demonstrates the constructor pattern in JavaScript in a more visual and practical way.
It shows how a single constructor function can create many objects with similar structure and how methods can be attached to each instance.

What this code teaches:
- The role of the new keyword in object creation.
- How constructor functions define properties and methods.
- How one blueprint can create many different objects.

Interview Q&A:
Q: What does the new keyword do in a constructor call?
A: It creates a new empty object and binds this to that object so the constructor can initialize it.

Q: How is a constructor different from a normal function?
A: It is designed to be used with new and usually sets up object properties and methods for a new instance.
*/

// Constructor functions in JavaScript are regular functions used with the new keyword to create and initialize objects with shared properties and methods. They act as blueprints for creating multiple instances of objects with the same structure and behavior.

// CONSTRUCTOR FUNCTION
function CreatePeople(firstName, lastName, pl) {
  this.firstName = firstName
  this.lastName = lastName
  this.pl = pl
  this.info = function () {
    console.log(`Hello my name is ${this.firstName} ${this.lastName} & i love ${this.pl}`)
  }
  console.log(this)
}

// NEW KEYWORD:
// 1. First create empty object {}
// 2. Sets "this" to point to that object
// 3. We can omit the return statement using "new" keyword

// Creating instances using the constructor function
const john = new CreatePeople('John', 'Doe', 'Golang')
const abdul = new CreatePeople('abdul', 'WebDev', 'Javascript')
// john.info();
// abdul.info();

// ******************** Example 2
function Book(title, author, year) {
  this.title = title
  this.author = author
  this.year = year

  this.getInfo = function () {
    // return this.title + " by " + this.author + " (" + this.year + ")";
    return `${this.title} by ${this.author} (${this.year})`
  }
}

// Creating instances using the constructor function
const book1 = new Book('The Alchemist', 'Paulo Coelho', 1988)
const book2 = new Book('To Kill a Mockingbird', 'Harper Lee', 1960)

console.log(book1.getInfo()) // The Alchemist by Paulo Coelho (1988)
console.log(book2.getInfo()) // To Kill a Mockingbird by Harper Lee (1960)
