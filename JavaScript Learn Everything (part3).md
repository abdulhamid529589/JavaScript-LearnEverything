# JavaScript Advanced Course — Complete Notes

> **Course:** Sheryians JavaScript Advanced Tutorial
> **Topics Covered:** Scope, Execution Context, Closures, `this` keyword, OOP, Async JS, Fetch API

---

## 📑 Table of Contents

1. [Scope & Types of Scope](#1-scope--types-of-scope)
   - [What is Scope?](#what-is-scope)
   - [Global Scope](#global-scope)
   - [Function Scope](#function-scope)
   - [Block Scope](#block-scope)
2. [Execution Context](#2-execution-context)
   - [What is Execution Context?](#what-is-execution-context)
   - [Memory (Creation) Phase](#memory-creation-phase)
   - [Execution Phase](#execution-phase)
3. [Lexical vs Dynamic Scoping](#3-lexical-vs-dynamic-scoping)
   - [Lexical Scoping](#lexical-scoping)
   - [Dynamic Scoping](#dynamic-scoping)
4. [Closures](#4-closures)
   - [Definition of Closure](#definition-of-closure)
   - [How Variables are Preserved](#how-variables-are-preserved)
   - [Practical Use Cases](#practical-use-cases)
   - [Project: Toast Notification System](#project-toast-notification-system)
5. [The `this` Keyword](#5-the-this-keyword)
   - [this in Global Scope](#this-in-global-scope)
   - [this in Function Scope](#this-in-function-scope)
   - [this in Method Scope](#this-in-method-scope)
   - [this in Event Handlers](#this-in-event-handlers)
   - [this in Classes](#this-in-classes)
   - [Arrow Functions & Lexical this](#arrow-functions--lexical-this)
6. [Manual Binding — call, apply, bind](#6-manual-binding--call-apply-bind)
   - [call()](#call)
   - [apply()](#apply)
   - [bind()](#bind)
   - [Project: User Manager App](#project-user-manager-app)
7. [Object-Oriented JavaScript (OOP)](#7-object-oriented-javascript-oop)
   - [Why OOP?](#why-oop)
   - [Constructor Functions](#constructor-functions)
   - [Prototypes](#prototypes)
   - [Classes](#classes)
   - [Inheritance with extends & super](#inheritance-with-extends--super)
   - [Prototypal vs Classical Inheritance](#prototypal-vs-classical-inheritance)
   - [Encapsulation](#encapsulation)
8. [Asynchronous JavaScript](#8-asynchronous-javascript)
   - [Synchronous vs Asynchronous Code](#synchronous-vs-asynchronous-code)
   - [Callbacks & Callback Hell](#callbacks--callback-hell)
   - [Promises](#promises)
   - [async / await](#async--await)
   - [Error Handling with try/catch](#error-handling-with-trycatch)
9. [Fetch API & HTTP Basics](#9-fetch-api--http-basics)
   - [What is an API?](#what-is-an-api)
   - [Using Fetch](#using-fetch)
   - [JSON Parsing](#json-parsing)
   - [GET vs POST](#get-vs-post)
   - [HTTP Status Codes](#http-status-codes)
   - [Project: Random User Card App](#project-random-user-card-app)
10. [Interview Questions & Answers](#10-interview-questions--answers)

---

## 1. Scope & Types of Scope

### What is Scope?

**Scope** defines where in your code a variable or function can be accessed (used). In simple terms:

> _"Scope is the boundary that decides how far a created variable or function can be used."_

Think of it like villages — inside your village you have access to certain items. If you need something from another village, you have to go there explicitly.

---

### Global Scope

A variable or function is in **global scope** when it is declared **outside any curly braces `{}`**.

```js
var a = 10 // Global scope — accessible anywhere in the code
```

- Available throughout the entire codebase
- `var` declared outside any function = global

---

### Function Scope

Variables declared inside a function using `var` are **function-scoped** — they can only be used within that function.

```js
function greet() {
  var a = 10 // Function scoped
  console.log(a) // ✅ works
}

console.log(a) // ❌ ReferenceError: a is not defined
```

**Rule:** `var` declared inside a function lives only within that function. It cannot be accessed outside.

---

### Block Scope

**Block scope** applies when you use `let` or `const` inside curly braces `{}` that belong to an `if`, `while`, or bare `{}` block (not a function).

```js
if (true) {
  let x = 5 // Block scoped
  const y = 10 // Block scoped
}

console.log(x) // ❌ ReferenceError
```

**Key distinction:**

| Situation                                          | Scope Type         |
| -------------------------------------------------- | ------------------ |
| `{` belongs to a function                          | **Function Scope** |
| `{` belongs to `if`, `while`, `for`, or standalone | **Block Scope**    |

---

## 2. Execution Context

### What is Execution Context?

An **Execution Context** is an abstract concept (you cannot see or touch it) that JavaScript creates **every time a function is called**. It is the environment in which the function's code runs.

> _"Whenever JavaScript sees a function, it creates an imaginary box (Execution Context) for that function."_

Think of it like air — you can't see it, but it exists and everything depends on it.

**Key point:** Every execution context is created in **two phases**.

---

### Memory (Creation) Phase

In the first phase, JavaScript:

- Allocates memory for all **variables** inside the function
- Allocates memory for all **function declarations** inside it
- At this point, variables hold `undefined` as their initial value

```
Phase 1 — Memory Phase:
┌─────────────────────────────────┐
│  a → undefined                  │
│  b → undefined                  │
│  c → undefined                  │
└─────────────────────────────────┘
```

---

### Execution Phase

In the second phase, JavaScript:

- Runs the code line by line
- Assigns actual values to variables
- Executes function calls

```
Phase 2 — Execution Phase:
┌─────────────────────────────────┐
│  a → 10  (actual value)         │
│  b → 20                         │
│  Code runs line by line...      │
└─────────────────────────────────┘
```

**Summary:**

```
Function detected → Execution Context created
         ↓
  Phase 1: Memory Phase (variables allocated)
         ↓
  Phase 2: Execution Phase (code runs)
```

---

## 3. Lexical vs Dynamic Scoping

### Lexical Scoping

**JavaScript uses Lexical Scoping.**

Lexical scoping means — _where a variable is physically written in the code_ determines where it can be accessed.

> _"Lexical = Physical. Your element's physical location in the code determines what it can access."_

```js
function outer() {
  // Line 3
  var a = 12 // Line 4: 'a' is lexically inside outer()

  function inner() {
    // Line 6
    console.log(a) // ✅ 'a' is accessible because inner() is inside outer()
  }

  inner()
}
```

Even if `inner()` is called from somewhere else, it always looks up variables based on **where it was written**, not where it was called from.

---

### Dynamic Scoping

JavaScript does **NOT** use dynamic scoping. In dynamic scoping, the value of a variable would depend on **where the function was called from**, not where it was defined.

```js
// This is how dynamic scoping WOULD work (not JS behavior):
var a = 12 // global

function abcd() {
  console.log(a) // Would print 13 in dynamic scope (because called from dfg)
}

function dfg() {
  var a = 13
  abcd() // In JS (lexical), prints 12 (global a)
}

dfg()
// Output in JS: 12 (lexical scoping — where abcd was WRITTEN matters)
```

---

## 4. Closures

### Definition of Closure

A **closure** is a function that:

1. Is nested inside a **parent function**
2. Is **returned** from the parent function
3. The returned (inner) function **uses a variable from the parent** function

```js
function parentFunction() {
  var a = 12 // Parent's variable

  return function innerFunction() {
    console.log(a) // Uses parent's variable → CLOSURE
  }
}

const myFunc = parentFunction()
myFunc() // Output: 12
```

> _"A closure is a function inside a function, where the inner function is returned and uses the parent's variable."_

---

### How Variables are Preserved

**The interesting problem:** When `parentFunction()` runs and finishes, its execution context should be destroyed — meaning `a` should be gone. Yet the returned function can still use `a`. How?

**Answer — `[[Environment]]` / Backlink:**

When JavaScript detects a closure, it creates a **backlink** (stored in `[[Environment]]` or `[[Scopes]]` internally) that preserves the parent function's variables even after the parent has finished executing.

```
parentFunction runs → Closure detected
         ↓
JS saves a backlink: [[Environment]] → { a: 12 }
         ↓
parentFunction ends, but 'a' is preserved via backlink
         ↓
Inner function can still access 'a' = 12 ✅
```

You can verify this in browser DevTools — expand the function, find `[[Scopes]]`, and you'll see the preserved variables there.

---

### Practical Use Cases

#### 1. Private Counter

```js
function countForMe() {
  let c = 0 // Private variable

  return function () {
    c++
    console.log(c)
  }
}

const fn1 = countForMe() // Creates its OWN counter
const fn2 = countForMe() // Creates a SEPARATE counter

fn1() // 1
fn1() // 2
fn1() // 3

fn2() // 1  ← Independent counter!
fn2() // 2
```

**Key insight:** Every time you call `countForMe()`, a brand new `c` is created. Each returned function remembers its **own** `c` — they are independent.

#### 2. Encapsulation (Hiding Internal Logic)

```js
function clickLimiter() {
  let clicks = 0 // Private — cannot be changed from outside

  return function () {
    if (clicks < 5) {
      clicks++
      console.log(`Clicked ${clicks} times`)
    } else {
      console.log('Limit exceeded! Try after some time.')
    }
  }
}

const handleClick = clickLimiter()
handleClick() // Clicked 1 times
handleClick() // Clicked 2 times
// ... after 5 clicks:
handleClick() // Limit exceeded! Try after some time.

// You CANNOT do this from outside:
// clicks = 0; ← This creates a NEW global variable, doesn't reset the closure's 'clicks'
```

**Encapsulation:** Hiding inner logic and only exposing what's needed. The `clicks` variable is completely private — outside code cannot tamper with it.

---

### Project: Toast Notification System

A real-world closure example — a configurable toast notification factory:

```js
function createToaster(config) {
  // config = { positionX, positionY, theme, duration }

  // Create parent container once
  const parentDiv = document.querySelector('.notifications')

  return function (message) {
    // Create individual toast
    const div = document.createElement('div')
    div.textContent = message

    // Apply classes
    div.className = `p-4 rounded shadow text-white transition opacity-100 duration-300`

    // Apply theme from config (closure variable)
    div.className += config.theme === 'dark' ? ' bg-gray-800 text-white' : ' bg-gray-100 text-black'

    parentDiv.appendChild(div)

    // Auto-remove after duration (from config)
    setTimeout(() => {
      parentDiv.removeChild(div)
    }, config.duration * 1000)
  }
}

// Create a toaster with default settings
const toast = createToaster({
  positionX: 'right',
  positionY: 'top',
  theme: 'dark',
  duration: 3,
})

// Use it anywhere
toast('Download Done!')
toast('Mohammad Abdul accepted your request')
```

**Why closures matter here:** The `config` is set once, and every toast created by that toaster automatically inherits those settings without passing them again.

---

## 5. The `this` Keyword

`this` is a **special keyword** in JavaScript whose value **changes** depending on where and how it is used. Unlike other keywords with fixed meanings, `this` is dynamic.

### Quick Reference Table

| Context                            | `this` Value                            |
| ---------------------------------- | --------------------------------------- |
| Global scope                       | `window`                                |
| Regular function                   | `window`                                |
| Method (ES5 function)              | The object containing the method        |
| Method (ES6 arrow function)        | `window` (takes from parent)            |
| Regular function inside ES5 method | `window`                                |
| Arrow function inside ES5 method   | The object (lexical `this`)             |
| Event handler                      | The element the listener is attached to |
| Class (with `new`)                 | The blank object created by `new`       |

---

### this in Global Scope

```js
console.log(this) // → window
```

---

### this in Function Scope

```js
function abcd() {
  console.log(this) // → window
}
abcd()
```

---

### this in Method Scope

A **method** is a function defined inside an object.

```js
const obj = {
  name: 'Mohammad Abdul',
  age: 26,
  sayName: function () {
    // ES5 method
    console.log(this) // → { name: "Mohammad Abdul", age: 26, sayName: f }
    console.log(this.age) // → 26
  },
}

obj.sayName()
```

> `this` inside an ES5 method always refers to the object that owns the method.

**Warning — Arrow function as method:**

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: () => {
    // ❌ Arrow function as method
    console.log(this) // → window (NOT the object!)
  },
}
```

Arrow functions do **not** have their own `this` — they inherit it from the parent scope. Since `obj` is defined in global scope, `this` becomes `window`.

---

### this in Event Handlers

```js
document.querySelector('h1').addEventListener('click', function () {
  console.log(this) // → <h1> element
  this.style.color = 'red' // Changes h1 color ✅
})
```

> In event handlers, `this` always refers to the **element the event listener is attached to**.

---

### this in Classes

```js
class MyClass {
  constructor() {
    this.a = 12 // 'this' = blank object created by 'new'
  }
}

const instance = new MyClass()
// instance = { a: 12 }
```

When using `new`:

1. A blank object `{}` is created
2. The constructor runs with `this` pointing to that blank object
3. Properties set via `this` are added to the blank object
4. The filled object is returned automatically

---

### Arrow Functions & Lexical this

Arrow functions always take `this` from their **lexical parent** (where they are written).

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: function () {
    // this → obj ✅

    const inner = () => {
      console.log(this) // → obj ✅ (arrow takes this from sayName)
    }

    inner()
  },
}
```

vs.

```js
const obj = {
  name: 'Mohammad Abdul',
  sayName: function () {
    // this → obj ✅

    function inner() {
      console.log(this) // → window ❌ (regular function loses this)
    }

    inner()
  },
}
```

**Rule:** Use arrow functions for **inner functions** inside methods to preserve `this`. Use regular functions for **the method itself**.

---

## 6. Manual Binding — call, apply, bind

You can **manually set** the value of `this` when calling a function using `call`, `apply`, or `bind`.

### call()

Calls the function immediately with a specified `this` value and arguments passed separately.

```js
const obj = { name: 'Mohammad Abdul', age: 26 }

function abcd(a, b, c) {
  console.log(this.name) // "Mohammad Abdul"
  console.log(a, b, c) // 1, 2, 3
}

abcd.call(obj, 1, 2, 3)
//         ↑    ↑ ↑ ↑
//         this  arguments
```

---

### apply()

Same as `call()`, but arguments are passed as an **array**.

```js
abcd.apply(obj, [1, 2, 3])
//          ↑    ↑
//          this  arguments as array
```

---

### bind()

Does **not** call the function immediately. Instead, it returns a **new copy** of the function with `this` permanently set.

```js
const fnc = abcd.bind(obj, 1, 2, 3)
// fnc is a NEW function with this = obj

fnc() // Call it later
```

**Use case:** When you need to pass a function as a callback but want `this` to be a specific object.

---

### Project: User Manager App

Demonstrates real-world use of `this` and `bind`:

```js
const userManager = {
  users: [],

  init: function () {
    const form = document.querySelector('form')
    form.addEventListener('submit', this.submitForm.bind(this))
    //                                                   ↑
    // Without bind, 'this' inside submitForm would be the form element!
    // With bind, 'this' = userManager object
  },

  submitForm: function (e) {
    e.preventDefault()
    this.addUser() // 'this' correctly refers to userManager
  },

  addUser: function () {
    const username = document.querySelector('#name').value
    const role = document.querySelector('#role').value

    this.users.push({ username, role })
    this.renderUI()
  },

  renderUI: function () {
    const container = document.querySelector('.users')
    container.innerHTML = '' // Clear old cards

    this.users.forEach((user) => {
      const div = document.createElement('div')
      div.textContent = user.username
      container.appendChild(div)
    })
  },
}

userManager.init()
```

**Why `bind` is needed:** Inside `addEventListener`, `this` would point to the `form` element. Using `.bind(this)` forces `this` to remain the `userManager` object.

---

## 7. Object-Oriented JavaScript (OOP)

### Why OOP?

Imagine a game with 100 enemies. Without OOP, you'd create 100 separate objects manually:

```js
const enemy1 = { name: 'Goblin', health: 100, attack: 10 }
const enemy2 = { name: 'Orc', health: 200, attack: 20 }
// ... repeat 100 times 😫
```

With OOP, you create a **blueprint (factory)** once and generate enemies from it:

```js
function createEnemy(name, health, attack) {
  this.name = name
  this.health = health
  this.attack = attack
}

const enemy1 = new createEnemy('Goblin', 100, 10)
const enemy2 = new createEnemy('Orc', 200, 20)
```

> _"OOP is like a mold (साँचा) for biscuits — one mold, infinite biscuits with the same shape."_

---

### Constructor Functions

A **constructor function** is a regular function that is called with the `new` keyword to create objects.

**Convention:** Always capitalize the first letter of a constructor function name.

```js
function CreatePencil(name, price, color, company) {
  this.name = name
  this.price = price
  this.color = color
  this.company = company
}

const pencil1 = new CreatePencil('Natraj', 10, 'black', 'Natraj')
const pencil2 = new CreatePencil('Apsara', 10, 'blue', 'Apsara')
```

**What `new` does:**

1. Creates a blank object `{}`
2. Sets `this` inside the function to that blank object
3. Runs the constructor function
4. All `this.property = value` statements fill the blank object
5. Returns the filled object automatically

---

### Prototypes

If you add a method directly inside the constructor, **every instance gets its own copy** of that method — wasting memory.

```js
function CreatePencil(name, color) {
  this.name = name
  this.color = color
  this.write = function (text) {
    // ❌ Each pencil has its own copy of write!
    // ...
  }
}
```

**Solution: Use the prototype (shared memory):**

```js
function CreatePencil(name, color) {
  this.name = name
  this.color = color
}

// Shared across ALL instances — only ONE copy in memory ✅
CreatePencil.prototype.write = function (text) {
  const h1 = document.createElement('h1')
  h1.textContent = text
  h1.style.color = this.color // 'this' = the specific pencil calling write
  document.body.appendChild(h1)
}

const p1 = new CreatePencil('Natraj', 'black')
const p2 = new CreatePencil('Apsara', 'blue')

p1.write('Hello!') // Black text
p2.write('World!') // Blue text
```

**How prototype lookup works:**

1. JS looks for `write` on `p1` itself → not found
2. JS looks on `p1`'s prototype chain → found on `CreatePencil.prototype`
3. Method is called with `this = p1`

---

### Classes

Classes are **syntactic sugar** over constructor functions — same behavior, cleaner syntax.

```js
class CreatePencil {
  constructor(name, price, color, company) {
    this.name = name
    this.price = price
    this.color = color
    this.company = company
  }

  // Methods defined here are automatically on the prototype (shared)
  write(text) {
    const h1 = document.createElement('h1')
    h1.textContent = text
    h1.style.color = this.color
    document.body.appendChild(h1)
  }

  erase() {
    document.querySelectorAll('h1').forEach((el) => {
      if (el.style.color === this.color) el.remove()
    })
  }
}

const p1 = new CreatePencil('Natraj', 10, 'black', 'Natraj')
const p2 = new CreatePencil('Apsara', 10, 'blue', 'Apsara')

p1.write('Written in black')
p2.write('Written in blue')
p1.erase() // Removes only black text
```

---

### Inheritance with extends & super

Use `extends` to create a class that **inherits** from another class.

```js
class User {
  constructor(name, address, username, email) {
    this.name = name
    this.address = address
    this.username = username
    this.email = email
    this.role = 'user' // Default role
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
  // Admin inherits everything from User
  constructor(name, address, username, email) {
    super(name, address, username, email) // Calls User's constructor first
    this.role = 'admin' // Override role
  }

  // Admin-only method
  removeAll() {
    document.querySelectorAll('h1').forEach((el) => el.remove())
  }
}

const u1 = new User('Mohammad Abdul', 'Bhopal', 'Mohammad Abdul123', 'Mohammad Abdul@hey.com')
const a1 = new Admin('Admin', 'Hidden', 'admin001', 'admin@hey.com')

u1.write('Hello!') // ✅
a1.write('Admin message') // ✅ Inherited from User
a1.removeAll() // ✅ Admin only
a1.checkRole() // → "You are a admin"
u1.checkRole() // → "You are a user"
```

**How `super` works:**

- `super(...)` calls the **parent class's constructor**
- Must be called before using `this` in the child constructor

---

### Prototypal vs Classical Inheritance

|         | Classical Inheritance   | Prototypal Inheritance       |
| ------- | ----------------------- | ---------------------------- |
| Used in | Java, C++, JS (classes) | JavaScript only              |
| How     | Class extends Class     | Object inherits from Object  |
| Syntax  | `class A extends B`     | `Object.create(existingObj)` |

**Prototypal inheritance example:**

```js
const coffee = {
  color: 'dark',
  drink() {
    console.log('Good Good Good')
  },
}

const arabicaCoffee = Object.create(coffee) // Inherits from coffee
arabicaCoffee.taste = 'bitter'

arabicaCoffee.drink() // "Good Good Good" ← inherited from coffee
```

`Object.create()` links the new object's prototype chain to the passed object, enabling access to all its properties and methods.

---

### Encapsulation

Encapsulation = **hiding internal details** and only exposing what's necessary.

Achieved through closures in functional patterns:

```js
function clickLimiter() {
  let clicks = 0 // PRIVATE — not accessible outside

  return function () {
    if (clicks < 5) {
      clicks++
      console.log(`Clicked ${clicks} times`)
    } else {
      console.log('Limit exceeded!')
    }
  }
}

const handleClick = clickLimiter()
// You CANNOT access or modify 'clicks' from outside — it's encapsulated ✅
```

---

## 8. Asynchronous JavaScript

### Synchronous vs Asynchronous Code

**Synchronous:** Code runs **line by line**, each line waits for the previous one to finish.

```js
console.log('Hey 1')
console.log('Hey 2')
console.log('Hey 3')
// Output: Hey 1 → Hey 2 → Hey 3 (in order)
```

**Asynchronous:** Some code is **deferred** — it runs when it's ready, not necessarily in order.

```js
console.log('Hey 1')
setTimeout(() => console.log('Hey 3'), 2000)
console.log('Hey 2')
// Output: Hey 1 → Hey 2 → (after 2s) Hey 3
```

The `setTimeout` callback waits 2 seconds — the rest of the code doesn't wait for it.

---

### Callbacks & Callback Hell

A **callback** is a function passed as an argument to another function, to be called later.

```js
function fetchProfile(userName, callback) {
  setTimeout(() => {
    const profileData = { username: userName, age: 26 }
    callback(profileData)
  }, 2000)
}

fetchProfile('Mohammad Abdul', function (data) {
  console.log(data) // Called when data arrives
})
```

**Callback Hell** occurs when you nest multiple async operations inside each other:

```js
fetchProfile('Mohammad Abdul', function (data) {
  fetchAllPosts(data._id, function (posts) {
    fetchSavedPosts(data._id, function (savedPosts) {
      fetchStories(data._id, function (stories) {
        // Deeply nested — hard to read, debug, and maintain 😩
      })
    })
  })
})
```

This pyramid/Christmas-tree pattern is called **Callback Hell**. Modern solutions: Promises and async/await.

---

### Promises

A **Promise** represents a future value — something that will be available later (or fail).

**Three states of a Promise:**

- `pending` — waiting, not yet resolved or rejected
- `fulfilled` — resolved successfully
- `rejected` — failed

```js
const pr = new Promise(function (resolve, reject) {
  setTimeout(() => {
    const randomNum = Math.floor(Math.random() * 10)

    if (randomNum > 5) {
      resolve(randomNum) // Success path
    } else {
      reject(randomNum) // Failure path
    }
  }, 1000)
})

// Handling the promise:
pr.then((value) => console.log('Resolved with:', value)) // If resolved
  .catch((error) => console.log('Rejected with:', error)) // If rejected
```

**Key points:**

- `resolve(value)` → triggers `.then()`
- `reject(value)` → triggers `.catch()`
- You can pass any value through resolve/reject

---

### async / await

`async/await` is cleaner syntax for working with Promises — it avoids `.then()` and `.catch()` chaining.

**Rules:**

1. Add `async` before a function to make it async
2. Inside an async function, you can use `await` before any Promise
3. `await` pauses execution of that line until the Promise resolves

```js
async function getData() {
  try {
    const value = await pr // Waits for pr to resolve
    console.log('Resolved with:', value)
  } catch (err) {
    console.log('Rejected with:', err)
  }
}

getData()
```

**Comparison:**

```js
// Promises (.then/.catch):
fetchData()
  .then((raw) => raw.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err))

// async/await:
async function load() {
  try {
    const raw = await fetchData()
    const data = await raw.json()
    console.log(data)
  } catch (err) {
    console.log(err)
  }
}
```

---

### Error Handling with try/catch

`try/catch` is used inside async functions to handle both:

- Promise rejections
- Runtime errors

```js
async function fetchUser() {
  try {
    const response = await fetch('https://api.example.com/users')
    const data = await response.json()
    console.log(data)
    // More code here — runs only if no error above
  } catch (error) {
    // Runs if fetch fails OR promise rejects
    console.log('Something went wrong:', error)
  }
}
```

---

## 9. Fetch API & HTTP Basics

### What is an API?

An **API (Application Programming Interface)** in web context is a **URL** that, when visited, returns data (usually JSON format).

Example: `https://randomuser.me/api/?results=5`

Visit this URL in the browser and you'll see JSON data with random user information.

**JSON (JavaScript Object Notation):** A text format that looks like a JavaScript object. Both sides of every key-value pair use double quotes.

```json
{
  "name": {
    "first": "John",
    "last": "Doe"
  },
  "email": "john@example.com"
}
```

---

### Using Fetch

`fetch()` is a built-in JavaScript function to make HTTP requests.

```js
fetch('https://randomuser.me/api/?results=3')
  .then((rawData) => rawData.json()) // Step 1: Convert raw stream to JSON
  .then((data) => console.log(data)) // Step 2: Use the actual data
  .catch((error) => console.log(error)) // Handle errors
```

**With async/await (cleaner):**

```js
async function getUsers() {
  try {
    const response = await fetch('https://randomuser.me/api/?results=3')
    const data = await response.json()
    console.log(data.results) // Array of user objects
  } catch (error) {
    console.log('Error:', error)
  }
}
```

---

### JSON Parsing

When `fetch` returns data, it comes as a **raw stream (ReadableStream)** — not readable directly.

```js
fetch(url)
  .then((rawData) => {
    // rawData is ReadableStream — cannot read it directly!
    // Must convert to JSON first:
    return rawData.json() // Returns a Promise
  })
  .then((data) => {
    // Now 'data' is a JavaScript object ✅
    console.log(data)
  })
```

**Shorthand with implicit return:**

```js
fetch(url)
  .then((raw) => raw.json()) // Arrow function implicit return
  .then((data) => console.log(data))
```

---

### GET vs POST

|               | GET                        | POST                          |
| ------------- | -------------------------- | ----------------------------- |
| Purpose       | **Fetch data** from a URL  | **Send data** to a URL        |
| Data location | URL / query params         | Request body                  |
| Fetch usage   | Default (no method needed) | Must specify `method: "POST"` |

**POST request example:**

```js
fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    username: nameInput.value,
    email: emailInput.value,
    password: passwordInput.value,
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data))
```

> Note: POST requests require a backend server to receive and process the data.

---

### HTTP Status Codes

Status codes tell you the **result of a request**:

| Range   | Category        | Common Codes                                           |
| ------- | --------------- | ------------------------------------------------------ |
| 100–199 | Informational   | `100 Continue`                                         |
| 200–299 | ✅ Success      | `200 OK`, `201 Created`                                |
| 300–399 | Redirection     | `301 Moved Permanently`                                |
| 400–499 | ❌ Client Error | `400 Bad Request`, `401 Unauthorized`, `404 Not Found` |
| 500–599 | ❌ Server Error | `500 Internal Server Error`                            |

**In code:**

```js
const response = await fetch(url)
if (response.ok) {
  // response.ok = true if status 200-299
  const data = await response.json()
} else {
  console.log('Error:', response.status)
}
```

---

### Project: Random User Card App

A complete project combining Fetch, async/await, and DOM manipulation:

```js
async function getUsers() {
  try {
    const response = await fetch('https://randomuser.me/api/?results=3')
    const data = await response.json()

    // Clear previous cards
    document.querySelector('.users').innerHTML = ''

    data.results.forEach((user) => {
      // Create card element
      const card = document.createElement('div')
      card.className = 'user-card'

      card.innerHTML = `
        <img src="${user.picture.large}" alt="User">
        <h2>${user.name.first} ${user.name.last}</h2>
        <p>${user.email}</p>
      `

      document.querySelector('.users').appendChild(card)
    })
  } catch (error) {
    console.log('Failed to fetch users:', error)
  }
}

// Load on start
getUsers()

// Refresh button
document.querySelector('#refresh').addEventListener('click', getUsers)
```

---

## 10. Interview Questions & Answers

### Section A: Scope & Execution Context

**Q1. What is scope in JavaScript? Explain the three types.**

> **Scope** determines where a variable or function can be accessed in code.
>
> - **Global scope:** Variables declared outside any `{}` — accessible everywhere
> - **Function scope:** Variables declared with `var` inside a function — accessible only within that function
> - **Block scope:** Variables declared with `let`/`const` inside `if`, `for`, etc. — only within that block

---

**Q2. What is the Execution Context? How many phases does it have?**

> An **Execution Context** is an abstract environment created by JavaScript every time a function is called. It runs in **two phases:**
>
> 1. **Memory (Creation) Phase** — All variables are allocated memory (initially `undefined`), and function declarations are stored
> 2. **Execution Phase** — Code runs line by line; variables get their actual values

---

**Q3. What is the difference between lexical and dynamic scoping?**

> - **Lexical scoping** (used by JavaScript): A variable's accessibility is determined by **where it is written** in the code (physical position)
> - **Dynamic scoping** (NOT in JS): A variable's accessibility would depend on **where the function is called from**

---

**Q4. What is hoisting? How does it relate to the Execution Context?**

> **Hoisting** is JavaScript's behavior of moving variable and function declarations to the top of their scope before code execution. It happens during the **Memory Phase** of the Execution Context — variables are allocated memory (set to `undefined`) before the code runs. This is why you can call a function before its declaration.

---

### Section B: Closures

**Q5. What is a closure? Give an example.**

> A **closure** is a function nested inside another function, where the inner function:
>
> 1. Is returned from the outer function
> 2. Accesses variables from the outer function even after the outer function has finished executing
>
> ```js
> function outer() {
>   let count = 0
>   return function () {
>     count++
>     console.log(count)
>   }
> }
> const counter = outer()
> counter() // 1
> counter() // 2
> ```

---

**Q6. How do closures preserve variables after the outer function has returned?**

> JavaScript creates a **backlink** (`[[Environment]]`/`[[Scopes]]`) when it detects a closure. This backlink holds a reference to the outer function's variables, preventing the garbage collector from deleting them. So even after the outer function's execution context is destroyed, the variables remain accessible through this backlink.

---

**Q7. What is meant by "closure-based encapsulation"?**

> Encapsulation through closures means making variables **private** — inaccessible from outside the function. The inner state can only be modified through exposed methods (the returned function).
>
> ```js
> function bank() {
>   let balance = 1000 // Private
>   return {
>     deposit: (amt) => (balance += amt),
>     withdraw: (amt) => (balance -= amt),
>     getBalance: () => balance,
>   }
> }
> ```

---

**Q8. What is the difference between these two?**

```js
const fn1 = counter()
const fn2 = counter()
fn1()
fn1()
fn2()
```

> Each call to `counter()` creates a **new closure with its own independent variable**. So `fn1` and `fn2` have **separate counters** — `fn1` remembers its own count, and `fn2` starts fresh from 0.

---

### Section C: `this` Keyword

**Q9. What is `this` in JavaScript and why is it tricky?**

> `this` is a special keyword whose value **changes depending on context**. Unlike other keywords with fixed meanings, `this` is dynamic — it refers to different things in different places (global = `window`, method = object, event handler = element, class = blank object).

---

**Q10. What is `this` inside an arrow function used as a method?**

> Arrow functions do **not** have their own `this`. They inherit `this` from their **lexical parent**. If used as an object method, the parent scope is usually global, so `this` becomes `window` — which is usually NOT what you want.

---

**Q11. How do you fix the `this` problem when using callbacks?**

> Use **`bind(this)`** to permanently attach the correct `this` to a function before passing it as a callback:
>
> ```js
> form.addEventListener('submit', this.handleSubmit.bind(this))
> ```

---

### Section D: call, apply, bind

**Q12. What is the difference between call, apply, and bind?**

> | Method                      | Calls Immediately?            | Argument Style  |
> | --------------------------- | ----------------------------- | --------------- |
> | `call(thisArg, a, b, c)`    | Yes                           | Comma-separated |
> | `apply(thisArg, [a, b, c])` | Yes                           | Array           |
> | `bind(thisArg, a, b, c)`    | **No** — returns new function | Comma-separated |

---

**Q13. When would you use `bind` over `call`?**

> Use `bind` when you need to **pass a function for later use** (e.g., event listeners, setTimeout) but still want to control the `this` value. Use `call` when you want to **immediately invoke** the function with a specific `this`.

---

### Section E: OOP

**Q14. What is a constructor function and how does `new` work?**

> A **constructor function** is a regular function meant to be called with `new`. When called with `new`:
>
> 1. A blank object `{}` is created
> 2. `this` inside the function points to that blank object
> 3. Properties set via `this.x = y` are added to the blank object
> 4. The filled object is automatically returned

---

**Q15. What is the prototype chain?**

> Every object in JavaScript has a hidden `[[Prototype]]` link to another object. When you access a property/method not found on the object itself, JS goes up the **prototype chain** looking for it. This is how inherited methods (on `ClassName.prototype`) become available to all instances.

---

**Q16. What is the difference between `class` and a constructor function?**

> They achieve the same result — `class` is **syntactic sugar** over constructor functions. A `class` is cleaner to read and write but internally still uses prototypes. Methods defined in a class are automatically placed on the prototype (shared memory), unlike methods defined inside a constructor with `this.method = function(){}`.

---

**Q17. What does `super()` do in a child class?**

> `super()` calls the **parent class's constructor**. It must be called in the child's `constructor` before using `this`. It passes data up to the parent, letting the parent initialize its properties on the new object.

---

**Q18. What is the difference between prototypal and classical inheritance?**

> - **Classical Inheritance:** Class extends class (`class Admin extends User`) — common in Java, C++, and modern JS
> - **Prototypal Inheritance:** Object inherits from object (`Object.create(parentObj)`) — unique to JavaScript; links prototype chains directly

---

### Section F: Async JavaScript

**Q19. What is the difference between synchronous and asynchronous code?**

> - **Synchronous:** Code runs line by line; each line waits for the previous one
> - **Asynchronous:** Certain operations (API calls, timers) are deferred; the rest of the code keeps running. The async result comes back "when ready"

---

**Q20. What is a callback? What is callback hell?**

> A **callback** is a function passed as an argument to another function, to be executed later (when the async operation completes). **Callback hell** is when multiple async operations are nested inside each other's callbacks, creating a deeply indented, hard-to-maintain "pyramid" structure.

---

**Q21. What are Promises? What are the three states?**

> A **Promise** is an object representing the eventual result of an async operation. States:
>
> - `pending` — not yet resolved or rejected
> - `fulfilled` — resolved successfully (`.then()` runs)
> - `rejected` — failed (`.catch()` runs)

---

**Q22. What is async/await and how does it improve on Promises?**

> `async/await` is syntactic sugar over Promises. `await` pauses execution inside an `async` function until the Promise settles, making async code look and feel synchronous. It avoids `.then()` chaining and is easier to read, debug, and handle errors with `try/catch`.

---

**Q23. What happens if you use `await` without `async`?**

> You get a **SyntaxError**. `await` can only be used inside a function marked with the `async` keyword.

---

### Section G: Fetch API

**Q24. What is the Fetch API?**

> `fetch()` is a built-in browser function for making HTTP requests. It returns a **Promise** that resolves to a `Response` object when the request completes.

---

**Q25. Why do you need to call `.json()` on the fetch response?**

> The fetch response body is a **ReadableStream** — raw bytes that cannot be read directly. Calling `.json()` reads the stream and parses it into a usable JavaScript object. `.json()` also returns a Promise, so you need another `await` or `.then()`.

---

**Q26. What is JSON? How is it different from a JS object?**

> **JSON (JavaScript Object Notation)** is a text format for data exchange. Differences from JS objects:
>
> - JSON **requires double quotes** around both keys and string values
> - JSON cannot contain functions, `undefined`, or comments
> - JSON is a **string**, while a JS object is a data structure in memory
> - Convert JS → JSON: `JSON.stringify(obj)`, JSON → JS: `JSON.parse(jsonString)` or `response.json()`

---

**Q27. What do HTTP status codes tell you?**

> Status codes indicate the **outcome of an HTTP request**:
>
> - `200-299` = Success
> - `400-499` = Client error (bad request, unauthorized, not found)
> - `500-599` = Server error
> - `response.ok` is `true` only when status is 200-299

---

**Q28. Write an async function to fetch 5 users from RandomUser API and display their names.**

> ```js
> async function displayUsers() {
>   try {
>     const response = await fetch('https://randomuser.me/api/?results=5')
>     const data = await response.json()
>
>     data.results.forEach((user) => {
>       const p = document.createElement('p')
>       p.textContent = `${user.name.first} ${user.name.last}`
>       document.body.appendChild(p)
>     })
>   } catch (err) {
>     console.log('Error:', err)
>   }
> }
>
> displayUsers()
> ```

---

_End of JavaScript Advanced Notes_
