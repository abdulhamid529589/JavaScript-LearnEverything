/*
Concept Note:
This exercise introduces ES6 classes, which provide a cleaner and more readable syntax for creating objects and applying inheritance.
Classes are built on the same prototype-based model as JavaScript objects, but they offer a syntax that is easier for many developers to understand.

What this code teaches:
- How a class defines properties and methods.
- The role of the constructor method.
- How inheritance is implemented with extends and super.

Interview Q&A:
Q: What is a class in JavaScript?
A: A class is a template for creating objects with shared properties and methods.

Q: What is the purpose of super() in a subclass?
A: It calls the parent class constructor so the child class can inherit the parent’s initialization logic.
*/

// 1. Create a class name "Hero", properties (name, level)
// 2. Create greet method which will just greet
// 3. Create Instance of "hero" class
// 4. Create New class name "Mega", inherit properties from "hero" class & provide property of spell
// 5. Create instance of "Mega" class

class Hero {
  constructor(name, level) {
    this.name = name
    this.level = level
  }

  // Adding a method to the constructor
  greet() {
    return `${this.name} says hello.`
  }
}
const hero1 = new Hero('Varg', 1)

// Creating a new class from the parent
class Mage extends Hero {
  constructor(name, level, spell) {
    // Chain constructor with super
    super(name, level)

    // Add a new property
    this.spell = spell
  }
}

const hero2 = new Mage('Lejon', 2, 'Magic Missile')
