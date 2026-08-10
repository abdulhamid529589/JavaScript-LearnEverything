/*
Concept Note:
This file introduces the factory function pattern, which is a clean way to create multiple objects with similar structure without manually repeating code.
Factory functions return new objects and are useful when you want to avoid constructors or when you need a flexible object creation pattern.

What this code teaches:
- How a factory function returns an object.
- How parameters are used to customize each object.
- Why this pattern is useful for creating multiple similar objects.

Interview Q&A:
Q: What is a factory function?
A: A factory function is a function that returns a new object each time it is called.

Q: Why might a developer prefer a factory function over a constructor?
A: Factory functions are simpler and more flexible for object creation, especially when you want to avoid the new keyword or create objects without class syntax.
*/

// create a factory function that generates different types of vehicles. Each vehicle object should have properties like type, brand, model, and year.

// Create a factory function for vehicles
function createVehicle(type, brand, model, year) {
  return { type, brand, model, year }
}

// Create two different vehicles using the factory function
const vehicle1 = createVehicle('Car', 'Toyota', 'Camry', 2020)
const vehicle2 = createVehicle('Motorcycle', 'Honda', 'CBR500R', 2019)

// Test the vehicles
console.log(vehicle1) // { type: 'Car', brand: 'Toyota', model: 'Camry', year: 2020 }
console.log(vehicle2) // { type: 'Motorcycle', brand: 'Honda', model: 'CBR500R', year: 2019 }
