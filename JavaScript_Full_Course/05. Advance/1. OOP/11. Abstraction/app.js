/*
Concept Note:
Abstraction focuses on defining a clear interface while hiding the details of implementation.
This file uses a base class with a method that must be implemented by subclasses, which is a common way to model abstraction in JavaScript.

What this code teaches:
- How a base class can define a common contract.
- Why subclasses implement the behavior in their own way.
- How abstraction simplifies code by focusing on what an object does, not how it does it.

Interview Q&A:
Q: What is abstraction?
A: Abstraction is the process of hiding implementation details and exposing only the essential behavior.

Q: Why does Animal define makeSound() but not implement it fully?
A: Because the parent class describes the expected behavior while each subclass provides the specific implementation.
*/

// Abstract class (providing a blueprint for subclasses)
class Animal {
  constructor(name) {
    this.name = name
  }

  // Abstract method (to be implemented by subclasses)
  makeSound() {
    throw new Error('Method "makeSound" must be implemented.')
  }
}

// Concrete subclass
class Dog extends Animal {
  constructor(name) {
    super(name)
  }

  // Implementing the abstract method
  makeSound() {
    return 'Woof!'
  }
}

// Concrete subclass
class Cat extends Animal {
  constructor(name) {
    super(name)
  }

  // Implementing the abstract method
  makeSound() {
    return 'Meow!'
  }
}

const dog = new Dog('Buddy')
console.log(dog.name) // Output: Buddy
console.log(dog.makeSound()) // Output: Woof!

const cat = new Cat('Whiskers')
console.log(cat.name) // Output: Whiskers
console.log(cat.makeSound()) // Output: Meow!

// ---------- Define
// In this example, we have an abstract class Animal that contains an abstract method makeSound(). The makeSound() method is declared in the Animal class but doesn't provide an implementation. It's meant to be implemented by subclasses like Dog and Cat.

// The Dog and Cat classes are concrete subclasses that inherit from the Animal class. They implement the abstract method makeSound() with their own specific implementations for making sounds.

// By using abstraction, we define a common interface (makeSound()) that each subclass must implement, while hiding the internal details of how each animal makes its sound. This simplifies the code and allows us to work with animals at a higher level of abstraction, without worrying about the specifics of each animal's sound implementation.
