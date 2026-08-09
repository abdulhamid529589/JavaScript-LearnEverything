# JavaScript Objects & Classes — Backend Course

### Complete Study Guide with OOP, Cybersecurity Context & Interview Prep

---

## Table of Contents

1. [Why Primitive Data Types Are Not Enough](#1-why-primitive-data-types-are-not-enough)
2. [JavaScript Primitive Data Types](#2-javascript-primitive-data-types)
3. [Objects — The Core Concept](#3-objects--the-core-concept)
4. [Approach 1 — Object Literals](#4-approach-1--object-literals)
5. [Approach 2 — Constructor Functions (ES5)](#5-approach-2--constructor-functions-es5)
6. [Prototypes & Prototype Chain](#6-prototypes--prototype-chain)
7. [Approach 3 — Classes (ES6+, Modern Standard)](#7-approach-3--classes-es6-modern-standard)
8. [The `this` Keyword — Deep Dive](#8-the-this-keyword--deep-dive)
9. [Advanced OOP — Getters, Setters, Private Fields, Static Methods, Inheritance](#9-advanced-oop--getters-setters-private-fields-static-methods-inheritance)
10. [Real-World Examples — WebSocket, Express.js, Mongoose](#10-real-world-examples--websocket-expressjs-mongoose)
11. [OOP in Backend Security — Cybersecurity Perspective](#11-oop-in-backend-security--cybersecurity-perspective)
12. [Common OOP Security Vulnerabilities & Fixes](#12-common-oop-security-vulnerabilities--fixes)
13. [Interview Questions & Answers](#13-interview-questions--answers)

---

## 1. Why Primitive Data Types Are Not Enough

When building real applications, storing individual pieces of data in isolated variables quickly becomes unmanageable.

### The Problem: Managing a Game with Primitives

```javascript
// ❌ BAD: Using primitives for each player's data
let player1Name = 'Rakesh'
let player1Score = 5
let player1Position = [100, 200]

let player2Name = 'John'
let player2Score = 4
let player2Position = [50, 50]

let player3Name = 'Sujoy'
let player3Score = 8
let player3Position = [300, 200]

// Moving a player requires a separate function for each!
function movePlayer1(x, y) {
  player1Position = [x, y]
}
function movePlayer2(x, y) {
  player2Position = [x, y]
}
// ... repeat for every player, every action
```

**Problems with this approach:**

- Every new player requires duplicating all variables
- Related data is scattered — no grouping
- Functions for each player are not reusable
- Code becomes impossible to read and maintain at scale
- Adding a new property means updating every player separately

**The solution:** **Objects** — group related data and behavior together.

---

## 2. JavaScript Primitive Data Types

| Type        | Example                     | Notes                           |
| ----------- | --------------------------- | ------------------------------- |
| `number`    | `let age = 25`              | Integers and floats             |
| `string`    | `let name = "Rakesh"`       | Text data                       |
| `boolean`   | `let isPro = true`          | True or false only              |
| `undefined` | `let x;`                    | Variable declared, not assigned |
| `null`      | `let x = null`              | Intentional absence of value    |
| `bigint`    | `let n = 9007199254740993n` | Very large integers             |
| `symbol`    | `let s = Symbol("id")`      | Unique identifiers              |

These are called **primitives** because they hold a single value. They are:

- **Immutable** — you cannot change a string, you create a new one
- **Passed by value** — a copy is made when assigned or passed to functions
- **Stored on the Stack** — fast memory allocation

```javascript
// Primitive: passed by value
let a = 10
let b = a // b is a COPY of a
b = 20
console.log(a) // 10 — a is unchanged
console.log(b) // 20
```

---

## 3. Objects — The Core Concept

An **object** is a collection of **key-value pairs** where:

- **Keys** (also called properties or attributes) describe characteristics
- **Values** can be any data type — including functions (called **methods**)

Objects are:

- **Passed by reference** — variables hold a reference (memory address) to the object
- **Mutable** — properties can be changed after creation
- **Stored on the Heap** — dynamic memory allocation

```javascript
// Object: passed by reference
let player1 = { name: 'Rakesh', score: 5 }
let player2 = player1 // player2 POINTS to the SAME object
player2.score = 100
console.log(player1.score) // 100 — player1 IS affected!

// To make a true copy:
let player3 = { ...player1 } // Spread operator = shallow copy
let player4 = JSON.parse(JSON.stringify(player1)) // Deep copy
```

### Object-Oriented Programming (OOP)

OOP is a programming paradigm where you model your application around **objects** that represent real-world entities.

Each object has:

- **Properties** (attributes) — what it IS (`name`, `score`, `position`)
- **Methods** (behaviors) — what it DOES (`move()`, `run()`, `jump()`)

---

## 4. Approach 1 — Object Literals

The simplest way to create an object in JavaScript.

```javascript
// ✅ BETTER: Using object literals
const player1 = {
  name: 'Rakesh',
  score: 5,
  position: { x: 100, y: 200 },

  // Method (function as a property)
  move(x, y) {
    this.position = { x, y }
  },

  jump() {
    console.log(`${this.name} jumps!`)
  },
}

// Accessing properties — dot notation
console.log(player1.name) // "Rakesh"
console.log(player1.position) // { x: 100, y: 200 }

// Accessing properties — bracket notation
console.log(player1['score']) // 5  (useful for dynamic keys)

// Calling methods
player1.move(400, 500)
console.log(player1.position) // { x: 400, y: 500 }

player1.jump() // "Rakesh jumps!"
```

### Adding and Deleting Properties

```javascript
// Add a new property at any time
player1.level = 3
player1.isAlive = true

// Delete a property
delete player1.level

// Check if property exists
console.log('score' in player1) // true
console.log(player1.hasOwnProperty('name')) // true
```

### Problem with Object Literals at Scale

```javascript
// ❌ Must copy-paste entire object for each player
const player2 = {
  name: 'John',
  score: 4,
  position: { x: 50, y: 50 },
  move(x, y) {
    // <-- REPEATED CODE
    this.position = { x, y }
  },
  jump() {
    // <-- REPEATED CODE
    console.log(`${this.name} jumps!`)
  },
}
```

**Repetition problem:** Every method is duplicated in memory for each object. For 100 players, the `move()` function exists 100 times in memory.

---

## 5. Approach 2 — Constructor Functions (ES5)

A **constructor function** is a blueprint (template) for creating objects. It defines the structure once and lets you create multiple instances from it.

### Convention

Constructor function names start with a **Capital Letter** (PascalCase) by convention.

```javascript
// ✅ Blueprint (Constructor Function)
function Player(name, score, position) {
  this.name = name
  this.score = score
  this.position = position
}

// Add shared methods to the prototype (not duplicated per instance)
Player.prototype.move = function (x, y) {
  this.position = { x, y }
}

Player.prototype.jump = function () {
  console.log(`${this.name} jumps!`)
}

Player.prototype.updateScore = function (newScore) {
  this.score = newScore
}

// Creating instances with the `new` keyword
const player1 = new Player('Rakesh', 5, { x: 100, y: 200 })
const player2 = new Player('John', 4, { x: 50, y: 50 })
const player3 = new Player('Sujoy', 8, { x: 300, y: 200 })

// Each player has its OWN data (separate memory)
player1.score = 99
console.log(player1.score) // 99
console.log(player2.score) // 4  ← unchanged

// But METHODS are shared (one copy in memory, accessed via prototype)
player1.move(400, 500)
player2.jump()

console.log(player1 instanceof Player) // true
console.log(player2 instanceof Player) // true
```

### What `new` Does Internally

When you write `new Player("Rakesh", 5, {...})`, JavaScript does:

```javascript
// Internally, `new` does these 4 steps:
// 1. Creates a new empty object {}
// 2. Sets its [[Prototype]] to Player.prototype
// 3. Runs the Player function with `this` pointing to the new object
// 4. Returns the new object

// Equivalent manual version (for understanding only):
function createPlayer(name, score, position) {
  const obj = Object.create(Player.prototype) // step 1 & 2
  Player.call(obj, name, score, position) // step 3
  return obj // step 4
}
```

---

## 6. Prototypes & Prototype Chain

JavaScript uses **prototypal inheritance** — objects can inherit properties and methods from other objects through the **prototype chain**.

```javascript
// Every function has a .prototype property
console.log(Player.prototype)
// { move: [Function], jump: [Function], updateScore: [Function], constructor: [Function: Player] }

// Every object has a hidden [[Prototype]] link (accessible via __proto__)
console.log(player1.__proto__ === Player.prototype) // true

// Prototype chain: player1 → Player.prototype → Object.prototype → null
console.log(player1.__proto__.__proto__ === Object.prototype) // true
console.log(player1.__proto__.__proto__.__proto__) // null
```

### How Property Lookup Works

```javascript
// When you access player1.move:
// 1. JS looks for `move` on player1 itself → NOT FOUND
// 2. JS looks on player1.__proto__ (= Player.prototype) → FOUND ✓

// When you access player1.toString:
// 1. Not on player1
// 2. Not on Player.prototype
// 3. Found on Object.prototype → FOUND ✓
```

### Prototype Chain Visualization

```
player1
  ├── name: "Rakesh"
  ├── score: 5
  ├── position: { x: 100, y: 200 }
  └── [[Prototype]] → Player.prototype
                          ├── move()
                          ├── jump()
                          ├── updateScore()
                          └── [[Prototype]] → Object.prototype
                                                  ├── toString()
                                                  ├── hasOwnProperty()
                                                  └── [[Prototype]] → null
```

---

## 7. Approach 3 — Classes (ES6+, Modern Standard)

Classes are **syntactic sugar** over constructor functions + prototypes. They look cleaner but work the same way under the hood.

```javascript
// ✅ MODERN: Using Classes (ES6+)
class Player {
  constructor(name, score, position) {
    this.name = name
    this.score = score
    this.position = position
  }

  // Methods automatically go on the prototype
  move(x, y) {
    this.position = { x, y }
  }

  jump() {
    console.log(`${this.name} jumps!`)
  }

  updateScore(newScore) {
    this.score = newScore
  }

  // Display info
  getInfo() {
    return `${this.name} | Score: ${this.score} | Position: (${this.position.x}, ${this.position.y})`
  }
}

// Usage — identical to constructor functions
const player1 = new Player('Rakesh', 5, { x: 100, y: 200 })
const player2 = new Player('John', 4, { x: 50, y: 50 })

player1.move(400, 500)
console.log(player1.getInfo()) // "Rakesh | Score: 5 | Position: (400, 500)"

// Proof: classes are just constructor functions internally
console.log(typeof Player) // "function" — not "class"!
console.log(player1 instanceof Player) // true
```

### Class vs Constructor Function — Under the Hood

```javascript
// These two are functionally IDENTICAL:

// ES5 Constructor Function
function PlayerES5(name) {
  this.name = name
}
PlayerES5.prototype.greet = function () {
  return `Hi, I'm ${this.name}`
}

// ES6 Class
class PlayerES6 {
  constructor(name) {
    this.name = name
  }
  greet() {
    return `Hi, I'm ${this.name}`
  }
}

// Difference: classes are NOT hoisted; constructor functions ARE
// const p = new PlayerES6("test"); // ← Error if defined below
```

---

## 8. The `this` Keyword — Deep Dive

`this` is one of the most important and confusing concepts in JavaScript. Its value depends on **how a function is called**, not where it is defined.

```javascript
// Rule 1: In a method, `this` = the object the method belongs to
const player = {
  name: 'Rakesh',
  greet() {
    console.log(this.name) // "Rakesh" — `this` is the player object
  },
}

// Rule 2: In a regular function (non-strict), `this` = global object (window/global)
function standalone() {
  console.log(this) // window (browser) or global (Node.js)
}

// Rule 3: In strict mode, `this` in regular function = undefined
;('use strict')
function strictFn() {
  console.log(this) // undefined
}

// Rule 4: Arrow functions inherit `this` from the surrounding scope
class Timer {
  constructor() {
    this.seconds = 0
  }

  start() {
    // ❌ Regular function loses `this`
    // setInterval(function() { this.seconds++; }, 1000); // this = window/undefined

    // ✅ Arrow function inherits `this` from start()
    setInterval(() => {
      this.seconds++
      console.log(this.seconds)
    }, 1000)
  }
}

// Rule 5: explicit binding with call, apply, bind
function greet(greeting) {
  return `${greeting}, I'm ${this.name}`
}

const person = { name: 'Rakesh' }

greet.call(person, 'Hello') // "Hello, I'm Rakesh" — calls immediately
greet.apply(person, ['Hello']) // same, but args as array
const boundGreet = greet.bind(person) // returns new function, not called yet
boundGreet('Hello') // "Hello, I'm Rakesh"
```

### `this` in Class Methods — Common Gotcha

```javascript
class Player {
  constructor(name) {
    this.name = name
  }

  greet() {
    console.log(`Hi, I'm ${this.name}`)
  }
}

const p = new Player('Rakesh')
p.greet() // ✅ Works — "Hi, I'm Rakesh"

// ❌ Common mistake: extracting a method loses `this`
const greetFn = p.greet
greetFn() // Error or undefined — `this` is lost!

// ✅ Fix 1: bind
const greetBound = p.greet.bind(p)
greetBound() // "Hi, I'm Rakesh"

// ✅ Fix 2: Arrow function in class field (modern)
class PlayerFixed {
  constructor(name) {
    this.name = name
  }
  // Arrow function as class field — `this` is always bound
  greet = () => {
    console.log(`Hi, I'm ${this.name}`)
  }
}
```

---

## 9. Advanced OOP — Getters, Setters, Private Fields, Static Methods, Inheritance

### Getters & Setters

Control access to properties — add validation, computed values, logging.

```javascript
class BankAccount {
  #balance = 0 // Private field (ES2022)

  constructor(owner, initialBalance) {
    this.owner = owner
    this.#balance = initialBalance
  }

  // Getter — accessed like a property, not called like a method
  get balance() {
    return `$${this.#balance.toFixed(2)}`
  }

  // Setter — validates before setting
  set balance(amount) {
    if (typeof amount !== 'number' || amount < 0) {
      throw new Error('Balance must be a non-negative number')
    }
    this.#balance = amount
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Deposit must be positive')
    this.#balance += amount
    return this // enables chaining
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error('Insufficient funds')
    this.#balance -= amount
    return this
  }
}

const account = new BankAccount('Rakesh', 1000)
console.log(account.balance) // "$1000.00" — getter, no ()

account.deposit(500).withdraw(200) // method chaining
console.log(account.balance) // "$1300.00"

// account.#balance; // ❌ SyntaxError — private field!
```

### Static Methods & Properties

Belong to the **class itself**, not to instances.

```javascript
class MathHelper {
  static PI = 3.14159265358979

  static add(a, b) {
    return a + b
  }
  static square(n) {
    return n * n
  }
  static randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }
}

// Called on the class, NOT on instances
console.log(MathHelper.PI) // 3.14159...
console.log(MathHelper.add(2, 3)) // 5
console.log(MathHelper.square(4)) // 16

// Common use: factory methods
class User {
  constructor(name, role) {
    this.name = name
    this.role = role
    this.createdAt = new Date()
  }

  static createAdmin(name) {
    return new User(name, 'admin')
  }

  static createGuest() {
    return new User('Guest', 'guest')
  }
}

const admin = User.createAdmin('Rakesh')
const guest = User.createGuest()
```

### Inheritance — `extends` and `super`

A child class inherits all properties and methods of the parent class, and can add or override them.

```javascript
// Parent class
class Animal {
  constructor(name, sound) {
    this.name = name
    this.sound = sound
    this.isAlive = true
  }

  speak() {
    return `${this.name} says: ${this.sound}`
  }

  eat(food) {
    return `${this.name} is eating ${food}`
  }
}

// Child class inherits from Animal
class Dog extends Animal {
  constructor(name, breed) {
    super(name, 'Woof') // MUST call super() before using `this`
    this.breed = breed
    this.tricks = []
  }

  // Add new method
  learnTrick(trick) {
    this.tricks.push(trick)
    return `${this.name} learned: ${trick}`
  }

  // Override parent method
  speak() {
    return `${super.speak()}! 🐕` // super.method() calls parent's method
  }
}

class Cat extends Animal {
  constructor(name, indoor) {
    super(name, 'Meow')
    this.indoor = indoor
  }
}

const dog = new Dog('Buddy', 'Labrador')
const cat = new Cat('Whiskers', true)

console.log(dog.speak()) // "Buddy says: Woof! 🐕"
console.log(cat.speak()) // "Whiskers says: Meow"
console.log(dog.eat('bone')) // "Buddy is eating bone" (inherited)
console.log(dog.learnTrick('sit')) // "Buddy learned: sit"

console.log(dog instanceof Dog) // true
console.log(dog instanceof Animal) // true — Dog IS-A Animal
```

---

## 10. Real-World Examples — WebSocket, Express.js, Mongoose

### WebSocket (Browser Built-in)

```javascript
// The browser's WebSocket is a built-in class
const ws = new WebSocket('ws://localhost:3000')

// Properties — set on the object instance
console.log(ws.readyState) // 0 = CONNECTING
console.log(ws.url) // "ws://localhost:3000"
console.log(ws.binaryType) // "blob" (default)

// Methods — inherited from WebSocket.prototype
ws.send('Hello Server!')
ws.close()

// Events are methods too
ws.onopen = function (event) {
  console.log('Connected!')
}

ws.onmessage = function (event) {
  console.log('Received:', event.data)
}
```

The internal class definition looks something like:

```javascript
// How WebSocket might be defined internally (simplified)
class WebSocket {
  constructor(url, protocols) {
    this.url = url
    this.readyState = 0 // CONNECTING
    this.binaryType = 'blob'
    this.bufferedAmount = 0
    // ... connects to WebSocket server
  }

  send(data) {
    /* ... */
  }
  close(code, reason) {
    /* ... */
  }

  // Static constants
  static CONNECTING = 0
  static OPEN = 1
  static CLOSING = 2
  static CLOSED = 3
}
```

### Express.js — Controller Classes

```javascript
// controllers/UserController.js
class UserController {
  constructor(userService) {
    this.userService = userService // Dependency injection
  }

  async createUser(req, res) {
    try {
      const { name, email, password } = req.body
      const user = await this.userService.create({ name, email, password })
      res.status(201).json({ success: true, data: user })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  }

  async getUser(req, res) {
    try {
      const user = await this.userService.findById(req.params.id)
      if (!user) return res.status(404).json({ error: 'User not found' })
      res.json({ success: true, data: user })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  }

  async updateUser(req, res) {
    try {
      const user = await this.userService.update(req.params.id, req.body)
      res.json({ success: true, data: user })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  }

  async deleteUser(req, res) {
    try {
      await this.userService.delete(req.params.id)
      res.json({ success: true, message: 'User deleted' })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  }
}

// routes/userRoutes.js
const userController = new UserController(userService)

router.post('/users', userController.createUser.bind(userController))
router.get('/users/:id', userController.getUser.bind(userController))
router.put('/users/:id', userController.updateUser.bind(userController))
router.delete('/users/:id', userController.deleteUser.bind(userController))
```

### Mongoose Model (behind the scenes)

```javascript
// When you do this in Mongoose:
const User = mongoose.model('User', userSchema)
User.create({ name: 'Rakesh', email: 'rakesh@example.com' })
User.findById('someId')

// Mongoose internally uses constructor functions + prototype:
// class Model { ... }
// User.__proto__ === Model.prototype
// User.create, User.find, etc. are static methods on the Model class
```

---

## 11. OOP in Backend Security — Cybersecurity Perspective

Understanding OOP is critical for cybersecurity because almost every vulnerability in backend code involves objects being manipulated in unexpected ways.

### Prototype Pollution Attack

One of the most severe JavaScript-specific vulnerabilities. An attacker pollutes `Object.prototype`, affecting ALL objects in the application.

```javascript
// ❌ VULNERABLE: Unsafe object merge
function merge(target, source) {
  for (let key in source) {
    target[key] = source[key] // No validation!
  }
  return target
}

// Attacker sends this JSON payload:
const attackerPayload = JSON.parse('{"__proto__": {"isAdmin": true}}')
const userObj = {}
merge(userObj, attackerPayload)

// Now ALL objects in the application have isAdmin = true!
const newObj = {}
console.log(newObj.isAdmin) // true ← ATTACK SUCCESSFUL

// This means any authorization check like:
if (user.isAdmin) {
  /* grant admin access */
}
// ...will pass for ANY user!
```

**Secure merge function:**

```javascript
// ✅ SECURE: Block prototype pollution
function secureMerge(target, source) {
  for (let key in source) {
    // Block prototype chain access
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      continue // Skip dangerous keys
    }
    // Only own properties
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      target[key] = source[key]
    }
  }
  return target
}

// Better: use Object.assign with null prototype
function createSafeObject(data) {
  return Object.assign(Object.create(null), data)
  // Object.create(null) has NO prototype — immune to prototype pollution
}

// Best: use structuredClone (modern) or lodash's cloneDeep
const safeClone = structuredClone(userInput) // Built-in deep clone (Node 17+)
```

### Testing Prototype Pollution (Your Own Application)

```javascript
// test_prototype_pollution.js — run against your own app
const axios = require('axios')

async function testPrototypePollution(targetUrl) {
  const payloads = [
    { __proto__: { isAdmin: true } },
    { constructor: { prototype: { isAdmin: true } } },
    { __proto__: { polluted: 'yes' } },
  ]

  for (const payload of payloads) {
    try {
      const response = await axios.post(targetUrl + '/api/data', payload)
      console.log(`Status: ${response.status}`)

      // Check if server reflected anything suspicious
      if (JSON.stringify(response.data).includes('polluted')) {
        console.log('⚠️  POSSIBLE PROTOTYPE POLLUTION VULNERABILITY')
      }
    } catch (err) {
      console.log(`Request failed: ${err.message}`)
    }
  }
}

testPrototypePollution('http://localhost:3000')
```

### Mass Assignment Vulnerability

When user-supplied data is directly spread into an object, users can set fields they shouldn't.

```javascript
// ❌ VULNERABLE: Mass assignment
app.post('/users/register', async (req, res) => {
  // If req.body = { name: "Hacker", email: "h@h.com", isAdmin: true }
  const user = new User(req.body) // isAdmin gets set!
  await user.save()
  res.json(user)
})
```

**Secure pattern:**

```javascript
// ✅ SECURE: Explicit field allowlisting
app.post('/users/register', async (req, res) => {
  // Only allow specific fields
  const { name, email, password } = req.body
  const user = new User({ name, email, password })
  // isAdmin, role, etc. are NOT accepted from user input
  await user.save()
  res.json({ id: user._id, name: user.name, email: user.email })
})
```

### Insecure Deserialization via Objects

```javascript
// ❌ VULNERABLE: eval-based deserialization
function deserialize(data) {
  return eval(`(${data})`) // NEVER DO THIS
}

// Attacker sends: {"cmd": (function(){ require('child_process').exec('rm -rf /'); })()}
// Remote Code Execution!

// ✅ SECURE: Use JSON.parse
function safeDeserialize(data) {
  try {
    return JSON.parse(data)
  } catch (e) {
    throw new Error('Invalid JSON data')
  }
}
```

---

## 12. Common OOP Security Vulnerabilities & Fixes

### Vulnerability 1 — Information Leakage via Object Serialization

```javascript
// ❌ VULNERABLE: Sending entire user object to client
class User {
  constructor(name, email, password, role) {
    this.name = name
    this.email = email
    this.password = password // hashed but still!
    this.role = role
    this.loginAttempts = 0
  }
}

app.get('/user/:id', async (req, res) => {
  const user = await User.findById(req.params.id)
  res.json(user) // ❌ Sends password hash, role, loginAttempts to client!
})

// ✅ SECURE: Explicit field selection
class User {
  toPublicJSON() {
    return { id: this._id, name: this.name, email: this.email }
  }
}

app.get('/user/:id', async (req, res) => {
  const user = await User.findById(req.params.id)
  res.json(user.toPublicJSON()) // ✅ Only safe fields
})
```

### Vulnerability 2 — Mutable Shared State

```javascript
// ❌ VULNERABLE: Shared mutable config object
const config = { apiKey: 'secret123', debug: false }

class Service {
  constructor() {
    this.config = config // REFERENCE to shared object
  }

  enableDebug() {
    this.config.debug = true // Mutates SHARED object!
  }
}

const s1 = new Service()
s1.enableDebug()
// Now ALL services have debug = true — unintended side effect

// ✅ SECURE: Immutable config with Object.freeze or copy
class ServiceSafe {
  constructor() {
    this.config = Object.freeze({ ...config }) // Frozen shallow copy
  }
}
```

### Vulnerability 3 — Unsafe `eval` with Object Methods

```javascript
// ❌ VULNERABLE: Dynamic method calls from user input
class DataProcessor {
  processCSV(data) {
    /* ... */
  }
  processJSON(data) {
    /* ... */
  }
  processXML(data) {
    /* ... */
  }

  process(type, data) {
    // Attacker sends type = "constructor.constructor('require(\"child_process\")')();"
    return this[type](data) // Arbitrary method call!
  }
}

// ✅ SECURE: Allowlist valid methods
class DataProcessorSafe {
  #allowedMethods = new Set(['processCSV', 'processJSON', 'processXML'])

  process(type, data) {
    if (!this.#allowedMethods.has(type)) {
      throw new Error(`Invalid processor type: ${type}`)
    }
    return this[type](data)
  }
}
```

### Complete Secure User Class for Backend

```javascript
// models/User.js — Production-ready secure implementation
const bcrypt = require('bcrypt')
const crypto = require('crypto')

class User {
  #password = null // Private — never exposed
  #loginAttempts = 0
  #lockUntil = null

  static MAX_LOGIN_ATTEMPTS = 5
  static LOCK_DURATION_MS = 15 * 60 * 1000 // 15 minutes

  constructor({ name, email, password, role = 'user' }) {
    // Input validation
    if (!name || typeof name !== 'string') throw new Error('Invalid name')
    if (!this.#isValidEmail(email)) throw new Error('Invalid email')

    this.id = crypto.randomUUID()
    this.name = name.trim()
    this.email = email.toLowerCase().trim()
    this.role = role === 'admin' ? 'user' : role // Prevent admin self-assignment
    this.createdAt = new Date()
    this.#password = password // Will be hashed when saved
  }

  async setPassword(plaintext) {
    if (plaintext.length < 8) throw new Error('Password too short')
    this.#password = await bcrypt.hash(plaintext, 12)
  }

  async verifyPassword(plaintext) {
    if (this.isLocked()) {
      throw new Error('Account locked. Try again later.')
    }

    const isValid = await bcrypt.compare(plaintext, this.#password)

    if (!isValid) {
      this.#loginAttempts++
      if (this.#loginAttempts >= User.MAX_LOGIN_ATTEMPTS) {
        this.#lockUntil = new Date(Date.now() + User.LOCK_DURATION_MS)
      }
    } else {
      this.#loginAttempts = 0
      this.#lockUntil = null
    }

    return isValid
  }

  isLocked() {
    return this.#lockUntil && this.#lockUntil > new Date()
  }

  toPublicJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      createdAt: this.createdAt,
    }
    // Note: password, loginAttempts, lockUntil are NOT included
  }

  #isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }
}

module.exports = User
```

---

## 13. Interview Questions & Answers

---

### Section A — Core OOP Concepts

---

**Q1: What is an object in JavaScript? How is it different from a primitive?**

**A:**
An object in JavaScript is a collection of key-value pairs where keys are strings (or Symbols) and values can be any data type, including functions (called methods). Objects represent complex entities with multiple properties and behaviors.

Key differences from primitives:

|            | Primitives              | Objects             |
| ---------- | ----------------------- | ------------------- |
| Stores     | Single value            | Key-value pairs     |
| Memory     | Stack                   | Heap                |
| Assignment | Passed by value (copy)  | Passed by reference |
| Mutability | Immutable               | Mutable             |
| Examples   | number, string, boolean | {}, [], function    |

```javascript
// Value vs Reference
let a = 5
let b = a
b = 10
console.log(a) // 5 — unchanged (value copy)

let obj1 = { x: 5 }
let obj2 = obj1
obj2.x = 10
console.log(obj1.x) // 10 — changed! (reference copy)
```

---

**Q2: What is the difference between Object Literal, Constructor Function, and Class?**

**A:**
All three create objects, but differ in syntax, use case, and era:

**Object Literal** — best for one-off objects, no blueprint needed:

```javascript
const config = { host: 'localhost', port: 3000 }
```

**Constructor Function (ES5)** — blueprint for multiple objects, prototype-based:

```javascript
function User(name) {
  this.name = name
}
User.prototype.greet = function () {
  return `Hi, ${this.name}`
}
const u = new User('Rakesh')
```

**Class (ES6+)** — modern syntax, same underlying mechanism, cleaner:

```javascript
class User {
  constructor(name) {
    this.name = name
  }
  greet() {
    return `Hi, ${this.name}`
  }
}
const u = new User('Rakesh')
```

Classes are preferred today because: cleaner syntax, easier to read, better support for inheritance (`extends`, `super`), private fields (`#`), static members.

---

**Q3: What is `this` in JavaScript? Why is it tricky?**

**A:**
`this` refers to the execution context — it depends on **how** a function is called, not where it's defined:

- **Method call** (`obj.method()`): `this` = `obj`
- **Regular call** (`fn()`): `this` = `undefined` (strict) or `window`/`global`
- **Arrow function**: `this` is inherited from the enclosing lexical scope
- **`new` call**: `this` = the newly created object
- **Explicit binding** (`.call`, `.apply`, `.bind`): `this` = what you specify

It's tricky because extracting a method from an object loses the binding:

```javascript
const obj = {
  name: 'Rakesh',
  greet() {
    return this.name
  },
}
const fn = obj.greet
fn() // undefined — `this` is lost!
fn.bind(obj)() // "Rakesh" — fixed
```

In backend Express.js, this commonly causes bugs when passing controller methods as route handlers.

---

**Q4: What is the prototype chain? Why does it matter?**

**A:**
Every JavaScript object has a hidden `[[Prototype]]` link to another object. When you access a property, JavaScript first looks on the object itself, then walks up the chain until it finds it or reaches `null`.

```
player1 → Player.prototype → Object.prototype → null
```

This enables **inheritance** — child objects automatically have access to parent methods without duplicating them in memory.

It matters because:

1. **Performance:** methods on the prototype are shared across all instances (one copy in memory)
2. **Inheritance:** child classes inherit parent methods
3. **Security:** prototype pollution attacks exploit this chain by adding malicious properties to `Object.prototype`, affecting all objects

---

**Q5: What is the difference between `==` and `===` when comparing objects?**

**A:**
For objects, both `==` and `===` compare **references** (memory addresses), not content:

```javascript
const a = { x: 1 }
const b = { x: 1 }
const c = a

console.log(a == b) // false — different objects in memory
console.log(a === b) // false — same
console.log(a === c) // true — same reference!

// Deep equality requires manual check or library
JSON.stringify(a) === JSON.stringify(b) // true (simple objects)
// Or: lodash _.isEqual(a, b)
```

---

**Q6: What is prototype pollution and why is it dangerous?**

**A:**
Prototype pollution is a vulnerability where an attacker injects properties into `Object.prototype` via unsafe object manipulation. Since all JavaScript objects inherit from `Object.prototype`, the injected properties appear on every object in the application.

**How it happens:**

```javascript
// Vulnerable code that merges user input into an object
function merge(target, source) {
  for (let key in source) {
    target[key] = source[key] // No key validation
  }
}

// Malicious payload from attacker:
merge({}, JSON.parse('{"__proto__": {"isAdmin": true}}'))

// Now EVERY object has isAdmin = true
const normalUser = {}
console.log(normalUser.isAdmin) // true — ATTACK SUCCEEDED
```

**Why dangerous:** Bypasses authorization checks, denial of service (crashing node), remote code execution in some cases.

**Prevention:** Sanitize keys (block `__proto__`, `constructor`, `prototype`), use `Object.create(null)`, use `Object.freeze` on prototypes, and use libraries like `lodash` that have patched their merge functions.

---

**Q7: What are private class fields (`#`)? Why use them?**

**A:**
Private fields (introduced in ES2022) are class properties prefixed with `#` that are completely inaccessible from outside the class:

```javascript
class BankAccount {
  #balance = 0 // Private
  owner // Public

  constructor(owner, balance) {
    this.owner = owner
    this.#balance = balance
  }

  deposit(amount) {
    this.#balance += amount
  }

  get balance() {
    return this.#balance // Expose via getter — controlled access
  }
}

const acc = new BankAccount('Rakesh', 1000)
console.log(acc.balance) // 1000 (via getter)
console.log(acc.#balance) // SyntaxError — truly private!
```

**Why use them:**

- **Encapsulation:** Internal implementation details are hidden
- **Security:** Sensitive data (passwords, tokens) can't be accidentally leaked or tampered with from outside
- **Prevents mass assignment attacks:** You can't set `user.#password = "hacked"` from outside the class
- **Better API design:** Only expose what external code needs

---

**Q8: What is the difference between `class` method and `static` method?**

**A:**

|                      | Instance Method             | Static Method                     |
| -------------------- | --------------------------- | --------------------------------- |
| Belongs to           | Each instance               | The class itself                  |
| Accessed via         | `instance.method()`         | `ClassName.method()`              |
| Has access to `this` | Yes — the instance          | Yes — the class (not an instance) |
| Use case             | Actions on specific objects | Utility functions, factories      |

```javascript
class User {
  constructor(name) {
    this.name = name
  }

  // Instance method
  greet() {
    return `Hi, I'm ${this.name}` // `this` = the specific user
  }

  // Static method
  static validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    // No access to `this.name` — no specific user
  }

  // Static factory method
  static createAdmin(name) {
    const user = new User(name)
    user.role = 'admin'
    return user
  }
}

const user = new User('Rakesh')
user.greet() // ✅ Instance method
User.validateEmail('test@test.com') // ✅ Static method
user.validateEmail('test@test.com') // ❌ TypeError — not on instance
```

---

**Q9: What is inheritance in JavaScript classes? Explain `extends` and `super`.**

**A:**
Inheritance lets a child class acquire all properties and methods of a parent class, plus define its own additions or overrides.

`extends` establishes the parent-child relationship. `super` refers to the parent class:

- `super()` — calls the parent constructor (must be called before using `this` in child)
- `super.method()` — calls a parent method from an overridden method

```javascript
class Vehicle {
  constructor(make, model, year) {
    this.make = make
    this.model = model
    this.year = year
  }

  describe() {
    return `${this.year} ${this.make} ${this.model}`
  }
}

class ElectricCar extends Vehicle {
  constructor(make, model, year, range) {
    super(make, model, year) // MUST call parent constructor
    this.range = range // Additional property
    this.batteryLevel = 100
  }

  // Override parent method
  describe() {
    return `${super.describe()} (Electric, ${this.range}km range)`
  }

  // New method
  charge() {
    this.batteryLevel = 100
    return 'Fully charged!'
  }
}

const car = new ElectricCar('Tesla', 'Model 3', 2024, 560)
console.log(car.describe()) // "2024 Tesla Model 3 (Electric, 560km range)"
console.log(car instanceof ElectricCar) // true
console.log(car instanceof Vehicle) // true — IS-A relationship
```

---

**Q10: What is encapsulation? How do you achieve it in JavaScript?**

**A:**
Encapsulation is the OOP principle of **bundling data and the methods that operate on that data into one unit**, and **restricting direct access to internal state**.

In JavaScript:

```javascript
class Temperature {
  #celsius // Private — can't be accessed directly

  constructor(celsius) {
    this.#validateTemperature(celsius)
    this.#celsius = celsius
  }

  // Controlled access via getters
  get celsius() {
    return this.#celsius
  }
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32
  }
  get kelvin() {
    return this.#celsius + 273.15
  }

  // Controlled modification via setter with validation
  set celsius(value) {
    this.#validateTemperature(value)
    this.#celsius = value
  }

  // Private helper method
  #validateTemperature(value) {
    if (value < -273.15) throw new Error('Below absolute zero!')
  }
}

const temp = new Temperature(100)
console.log(temp.fahrenheit) // 212
temp.celsius = 0 // Triggers validation
temp.celsius = -300 // Error: Below absolute zero!
temp.#celsius = -300 // SyntaxError: can't access private field
```

Benefits: prevents invalid states, hides implementation details (you can change how temperature is stored internally without breaking external code), clear API boundary.

---

**Q11: What is mass assignment vulnerability? How do you prevent it in a Node.js backend?**

**A:**
Mass assignment occurs when a user-supplied object (e.g., `req.body`) is directly assigned to a model or merged into a sensitive object, allowing users to set fields they shouldn't control (like `isAdmin`, `role`, `verified`).

**Example attack:** User sends `POST /register` with body `{"name":"Hacker","email":"h@h.com","password":"123","isAdmin":true}`. If the backend does `new User(req.body)`, the user becomes an admin.

**Prevention strategies:**

```javascript
// 1. Explicit field extraction (most common)
const { name, email, password } = req.body // Only take what you need
const user = new User({ name, email, password })

// 2. Allowlist validation (with a validation library like Joi or Zod)
const schema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  // isAdmin is NOT in the schema — will be stripped
})
const { value, error } = schema.validate(req.body, { stripUnknown: true })

// 3. Private fields in the model
class User {
  #isAdmin = false // Can't be set from outside the class
  constructor({ name, email }) {
    this.name = name
    this.email = email
  }
}
```

---

## Quick Reference Cheat Sheet

```javascript
// Object Literal
const obj = { key: value, method() {} }

// Constructor Function (ES5)
function MyClass(arg) {
  this.prop = arg
}
MyClass.prototype.method = function () {}
const instance = new MyClass(arg)

// Class (ES6+ — preferred)
class MyClass {
  #private // Private field
  static count = 0 // Static field

  constructor(arg) {
    this.prop = arg
    this.#private = 'secret'
    MyClass.count++
  }

  method() {
    return this.prop
  } // Instance method
  static create(arg) {
    return new MyClass(arg)
  } // Static factory

  get value() {
    return this.#private
  } // Getter
  set value(v) {
    this.#private = v
  } // Setter
}

// Inheritance
class Child extends Parent {
  constructor(a, b) {
    super(a) // Must call before using `this`
    this.extra = b
  }
  method() {
    return super.method() + ' extended'
  }
}

// `this` binding
obj.method() // this = obj
fn.call(obj, args) // this = obj, called immediately
fn.apply(obj, [args]) // this = obj, args as array
fn.bind(obj) // returns new fn with this = obj
const arrow = () => {} // this = enclosing scope

// Security
Object.freeze(obj) // Prevent modification
Object.create(null) // No prototype (immune to pollution)
structuredClone(obj) // Safe deep copy
```

---

_This guide covers the JavaScript Objects & Classes lecture from the Backend Course, with OOP deep-dive, cybersecurity vulnerabilities, real-world backend examples, and interview preparation._
