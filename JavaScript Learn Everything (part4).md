# JavaScript Advanced Course — Complete Notes

> **Course:** JavaScript 4 — Advanced Concepts for Real Engineers
> **Focus:** Design Patterns, Performance Optimization, Architecture Thinking

---

## 📋 Table of Contents

1. [Introduction — The Engineer Mindset](#1-introduction--the-engineer-mindset)
2. [Design Patterns in JavaScript](#2-design-patterns-in-javascript)
   - 2.1 [Module Pattern (IIFE-based)](#21-module-pattern-iife-based)
   - 2.2 [Revealing Module Pattern](#22-revealing-module-pattern)
   - 2.3 [Factory Function Pattern](#23-factory-function-pattern)
   - 2.4 [Observer Pattern](#24-observer-pattern)
3. [Performance Optimization](#3-performance-optimization)
   - 3.1 [Debouncing](#31-debouncing)
   - 3.2 [Throttling](#32-throttling)
   - 3.3 [Lazy Loading Images (Intersection Observer)](#33-lazy-loading-images-intersection-observer)
   - 3.4 [Code Splitting with Dynamic Import](#34-code-splitting-with-dynamic-import)
   - 3.5 [Avoiding Unnecessary Reflows & Repaints](#35-avoiding-unnecessary-reflows--repaints)
   - 3.6 [Memory Leaks — Timers & Event Listeners](#36-memory-leaks--timers--event-listeners)
4. [Advanced Topics & Architecture Thinking](#4-advanced-topics--architecture-thinking)
   - 4.1 [Separation of Concerns](#41-separation-of-concerns)
   - 4.2 [Custom Utilities — Building Your Own Map](#42-custom-utilities--building-your-own-map)
   - 4.3 [Deep Clone](#43-deep-clone)
   - 4.4 [How JavaScript Works in the Browser](#44-how-javascript-works-in-the-browser)
   - 4.5 [Call Stack](#45-call-stack)
   - 4.6 [Web APIs](#46-web-apis)
   - 4.7 [Event Loop](#47-event-loop)
5. [Interview Preparation — Deep Q&A](#5-interview-preparation--deep-qa)
   - 5.1 [Design Patterns Questions](#51-design-patterns-questions)
   - 5.2 [Performance Optimization Questions](#52-performance-optimization-questions)
   - 5.3 [JavaScript Internals Questions](#53-javascript-internals-questions)
   - 5.4 [Advanced / Architecture Questions](#54-advanced--architecture-questions)

---

## 1. Introduction — The Engineer Mindset

### What separates a college student's code from a real engineer's code?

The difference is not just syntax — it's **thinking**. Real software products are built with:

- **Millions of lines of code**, not 10–50
- **Maintainability** — can the code be understood 6 months later?
- **Scalability** — can the system handle growth without a full rewrite?
- **Modularity** — is each piece of the code independent and reusable?

> **Key Insight:** You don't just write code that _works_. You write code that is **optimized, modular, and maintainable**. That is what design patterns give you.

### Why learn advanced JavaScript?

| College Student          | Real Engineer                           |
| ------------------------ | --------------------------------------- |
| Builds small apps        | Builds production-grade products        |
| Writes code that works   | Writes code that is optimized           |
| Ignores encapsulation    | Carefully manages public/private access |
| No performance awareness | Uses debounce, throttle, lazy loading   |
| Single file logic        | Separation of concerns across modules   |

---

## 2. Design Patterns in JavaScript

> **Definition:** A design pattern is a **proven, reusable solution to a commonly occurring problem** in software design. It is not about visual design — it is about the _style and structure_ of how you write code.

### Why do design patterns exist?

- Large codebases (millions of lines) become **unmanageable** without structure.
- Patterns enforce rules about what is **public vs private**.
- They allow teams to **understand and extend** code without breaking it.
- They are the single biggest differentiator between a junior and a senior engineer.

---

### 2.1 Module Pattern (IIFE-based)

#### Concept

The Module Pattern wraps your code inside an **Immediately Invoked Function Expression (IIFE)**. Anything inside the IIFE is **private** by default. Only what you explicitly `return` becomes accessible from outside.

#### What is an IIFE?

```js
// A normal function
function myFunc() { ... }
myFunc(); // called separately

// An IIFE — defined AND called immediately
(function() {
  // code runs right away
})();
```

The function is wrapped in `()` and immediately invoked with `()` at the end.

#### The Problem It Solves

Without a module pattern, all variables live in the **global scope**:

```js
let bankBalance = 12000
// Anyone can access or modify this from the console!
```

With the Module Pattern:

```js
const Bank = (function () {
  // PRIVATE — not accessible from outside
  let bankBalance = 12000

  function checkBalance() {
    console.log(bankBalance)
  }

  function setBalance(value) {
    bankBalance = value
  }

  function withdraw(amount) {
    if (amount <= bankBalance) {
      bankBalance -= amount
      console.log(`Withdrawn. New balance: ${bankBalance}`)
    } else {
      console.log('Insufficient funds')
    }
  }

  // PUBLIC — returned object is accessible
  return {
    checkBalance,
    setBalance,
    withdraw,
  }
})()

Bank.checkBalance() // ✅ Works
Bank.bankBalance // ❌ undefined — it's private
```

#### Key Rules

- Everything **inside** the IIFE → **private**
- Everything inside the **returned object** → **public**
- The variable holding the IIFE result (e.g., `Bank`) becomes an **object** with only the public methods

---

### 2.2 Revealing Module Pattern

#### How is it different from Module Pattern?

The only difference is in **how you return** the public interface. In the Revealing Module Pattern, you can **rename** functions when you return them.

```js
const Bank = (function () {
  let bankBalance = 12000

  function checkBalance() {
    console.log(bankBalance)
  }

  function setBalance(value) {
    bankBalance = value
  }

  function withdraw(amount) {
    if (amount <= bankBalance) {
      bankBalance -= amount
    }
  }

  // Revealing: rename on export
  return {
    check: checkBalance, // public name: check
    set: setBalance, // public name: set
    draw: withdraw, // public name: draw
  }
})()

Bank.check() // calls checkBalance internally
Bank.draw(500) // calls withdraw internally
```

#### When to use which?

| Pattern                  | Use When                                       |
| ------------------------ | ---------------------------------------------- |
| Module Pattern           | Internal and external name are the same        |
| Revealing Module Pattern | You want to expose a different public API name |

---

### 2.3 Factory Function Pattern

#### Concept

A **Factory Function** is a function that **creates and returns a new object** every time it is called — without using `class` or the `new` keyword.

> The name "Factory" comes from the analogy: just like a factory machine produces identical products on demand, a factory function produces new objects with the same structure.

#### When to use it?

Use the Factory Function Pattern when you need **many objects of the same type** — e.g., users, products, tasks.

#### Full Example — Product Inventory System

```js
function createProduct(name, price) {
  // PRIVATE
  let stock = 10

  // PUBLIC interface
  return {
    name,
    price,

    buy(quantity) {
      if (quantity <= stock) {
        stock -= quantity
        console.log(`${quantity} pieces booked. ${stock} pieces left.`)
      } else {
        console.error(`We only have ${stock} pieces left.`)
      }
    },

    refill(quantity) {
      stock += quantity
      console.log(`Refilled. Stock is now ${stock} pieces.`)
    },

    checkStock() {
      console.log(`${name} stock: ${stock} pieces`)
    },
  }
}

// Each call creates a separate, independent object
const iPhone = createProduct('iPhone', 70000)
const kitkat = createProduct('KitKat', 10)

iPhone.buy(6) // 6 booked, 4 left
kitkat.buy(5) // 5 booked, 5 left
iPhone.checkStock() // iPhone stock: 4 pieces — unaffected by kitkat
```

#### Key Points

- Each object has **its own private `stock`** — they don't interfere with each other.
- No `class` or `new` needed.
- This is equivalent to what classes and constructors do, but in a simpler, more functional style.

---

### 2.4 Observer Pattern

#### Concept

The Observer Pattern implements a **subscription system**:

- One entity (the **subject/publisher**) maintains a list of **subscribers/observers**.
- When something happens, the subject **notifies all subscribers** automatically.

> Real-world analogy: YouTube subscriptions. When a channel uploads a video, all subscribers get a notification.

#### Implementation — YouTube Channel System

```js
class YouTubeChannel {
  constructor() {
    this.subscribers = [] // list of subscriber objects
  }

  subscribe(user) {
    this.subscribers.push(user)
    user.update(`${user.name}, you have subscribed to the channel.`)
  }

  unsubscribe(user) {
    this.subscribers = this.subscribers.filter((sub) => sub !== user)
    user.update(`${user.name}, you have unsubscribed.`)
  }

  notify(message) {
    this.subscribers.forEach((subscriber) => {
      subscriber.update(`${subscriber.name}: ${message}`)
    })
  }
}

class User {
  constructor(name) {
    this.name = name
  }

  update(message) {
    console.log(message)
  }
}

// Usage
const Sheriyans = new YouTubeChannel()

const user1 = new User('Mohammad Abdul')
const user2 = new User('Amit')

Sheriyans.subscribe(user1)
// Output: "Mohammad Abdul, you have subscribed to the channel."

Sheriyans.subscribe(user2)
// Output: "Amit, you have subscribed to the channel."

Sheriyans.notify('New video is live on the channel!')
// Output: "Mohammad Abdul: New video is live on the channel!"
// Output: "Amit: New video is live on the channel!"

Sheriyans.unsubscribe(user1)
// Output: "Mohammad Abdul, you have unsubscribed."
```

#### How it works internally

1. `YouTubeChannel` stores an array of `User` objects as `subscribers`.
2. `subscribe(user)` → pushes the user into the array and calls their `update()`.
3. `unsubscribe(user)` → uses `filter()` to remove that user from the array.
4. `notify(message)` → loops through all subscribers and calls `update()` on each one.

#### Key Points

- The **channel** is the **subject** (it holds the state and notifies others).
- The **users** are the **observers** (they react to notifications).
- This pattern is fundamental to event-driven systems and is used in React, Redux, and many frameworks.

---

## 3. Performance Optimization

> **Core Insight:** Building a website is the easy part. **Optimizing** it is what separates engineers from students. A slow website leads to poor user experience → users leave → company loses revenue.

---

### 3.1 Debouncing

#### Concept

Debouncing ensures that a function is only called **after a specified delay has passed since the last event**. If events keep firing rapidly, the function is NOT called until the user pauses.

> **Real-world example:** Amazon search suggestions — results appear only after you stop typing for a moment, not after every single keystroke.

#### Visual Understanding

- You type: `H` `E` `L` `L` `O` (fast)
- No function fires yet
- You pause for 1 second
- **NOW** the function fires — once

#### Implementation

```js
function debounce(fn, delay) {
  let timer // starts as undefined

  return function (...args) {
    // Every time the event fires:
    clearTimeout(timer) // cancel the previous timer
    timer = setTimeout(() => {
      // start a fresh timer
      fn(...args) // call the original function after delay
    }, delay)
  }
}

// Usage
const input = document.querySelector('input')

input.addEventListener(
  'input',
  debounce(function () {
    console.log('Search triggered!')
  }, 1000),
)
```

#### Step-by-Step Execution

1. Page loads → `debounce(fn, 1000)` is called immediately (bracket notation).
2. It returns a **new inner function** that replaces itself in the event listener.
3. User types `H` → inner function runs → `clearTimeout(undefined)` (no-op) → new timer starts (1000ms).
4. User types `E` immediately → inner function runs again → **previous timer is cancelled** → new timer starts.
5. User **stops typing** → 1000ms passes with no new keystrokes → `fn()` finally runs.

#### The Closure Connection

This is a classic **closure** example:

- `timer` is a variable in the outer `debounce` function.
- The returned inner function "closes over" `timer` — it can access and modify it even after `debounce` has finished running.

#### Key Principle

> The function fires only when the gap between two consecutive events is **at least** `delay` milliseconds.

---

### 3.2 Throttling

#### Concept

Throttling ensures that a function fires **at most once per specified interval**, regardless of how many events occur during that time.

> **Real-world example:** Tracking mouse position — you don't need 500 updates per second. You only need one update every 500ms.

#### Debounce vs Throttle — Key Difference

|                          | Debounce                             | Throttle                              |
| ------------------------ | ------------------------------------ | ------------------------------------- |
| **When does it fire?**   | After user **stops** acting for X ms | Every X ms **while** user is acting   |
| **Use case**             | Search boxes, form validation        | Scroll events, mouse tracking, resize |
| **If user never stops?** | Function never fires                 | Fires regularly every X ms            |

#### Implementation

```js
function throttle(fn, delay) {
  let lastTime = 0

  return function (...args) {
    const now = Date.now() // current timestamp in milliseconds

    if (now - lastTime >= delay) {
      lastTime = now // update the last execution time
      fn(...args) // call the function
    }
  }
}

// Usage
const input = document.querySelector('input')

input.addEventListener(
  'input',
  throttle(function () {
    console.log('Throttled event fired!')
  }, 1000),
)
```

#### Step-by-Step Execution

1. `lastTime = 0` initially.
2. User types `H` at time `T = 1700000000000ms` → `now - lastTime = huge number` → condition `true` → function fires → `lastTime = now`.
3. User types `E` at `T + 200ms` → `now - lastTime = 200` → `200 < 1000` → **function does NOT fire**.
4. User types `L` at `T + 1100ms` → `now - lastTime = 1100` → `1100 >= 1000` → **function fires again**.

---

### 3.3 Lazy Loading Images (Intersection Observer)

#### The Problem

When a webpage loads, **all images load immediately**, even those far below the fold that the user hasn't seen yet. This wastes bandwidth and slows initial page load.

#### The Solution — Lazy Loading

Only load an image **when it enters the viewport** (the visible screen area).

#### Strategy

1. Replace `src` with `data-src` on all images → images won't load.
2. Set `opacity: 0` on images via CSS.
3. Use **Intersection Observer** to watch images.
4. When an image enters the viewport → set `src = data-src` → add a `loaded` class (which sets `opacity: 1`).

#### CSS

```css
.lazy-image {
  opacity: 0;
  transition: opacity 0.3s;
}

.lazy-image.loaded {
  opacity: 1;
}
```

#### HTML

```html
<!-- data-src stores the real URL; src is absent so image doesn't load -->
<img class="lazy-image" data-src="image1.jpg" alt="Image 1" />
<img class="lazy-image" data-src="image2.jpg" alt="Image 2" />
```

#### JavaScript

```js
const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target

        // Set the real src from data-src
        img.src = img.dataset.src

        // Make image visible
        img.classList.add('loaded')

        // Stop watching this image
        observer.unobserve(img)
      }
    })
  },
  {
    root: null, // null = use the viewport
    threshold: 0.1, // trigger when 10% of image is visible
  },
)

// Attach observer to every lazy image
document.querySelectorAll('.lazy-image').forEach((img) => {
  observer.observe(img)
})
```

#### How IntersectionObserver Works

- `new IntersectionObserver(callback, options)` creates an observer.
- `callback` receives `entries` — an array-like list of elements currently intersecting.
- `entry.isIntersecting` → `true` when the element enters the viewport.
- `entry.target` → the actual DOM element being observed.
- `observer.unobserve(img)` → stop watching the image (saves memory after it has loaded).

#### Options

| Option           | Description                                  |
| ---------------- | -------------------------------------------- |
| `root: null`     | Use the browser viewport as the container    |
| `threshold: 0`   | Fire as soon as any pixel enters view        |
| `threshold: 0.5` | Fire when 50% of the element is visible      |
| `threshold: 1`   | Fire only when the entire element is visible |

---

### 3.4 Code Splitting with Dynamic Import

#### The Problem

If all your JavaScript is in one large file, the **entire file must download** before any code runs — even code the user may never need.

#### The Solution

Split code into separate files. Load each file **only when needed** using dynamic `import()`.

#### Setup

**heavy.js** — a large feature module:

```js
export function veryHeavyFunction() {
  console.log('Heavy feature loaded! 🔔')
  alert('Heavy feature loading completed.')
}
```

**script.js** — main file:

```js
const btn = document.querySelector('button')

btn.addEventListener('click', async function () {
  // This file is only fetched when the button is clicked
  const heavy = await import('./heavy.js')
  heavy.veryHeavyFunction()
})
```

#### Key Points

- `import()` returns a **Promise** — it's asynchronous.
- `await` pauses execution until the file is downloaded and parsed.
- The parent function must be `async` to use `await`.
- Add `type="module"` to your `<script>` tag to use `import/export`.

```html
<script type="module" src="script.js"></script>
```

#### When to use Code Splitting?

- Large features that are only used occasionally (admin panels, modals, chart libraries).
- Routes in a Single Page Application (each page loads its own JS).
- Third-party libraries only needed in specific contexts.

---

### 3.5 Avoiding Unnecessary Reflows & Repaints

#### What is a Reflow/Repaint?

Every time you modify the DOM or CSS, the browser recalculates styles and redraws the page. This is called a **reflow** (layout recalculation) and **repaint** (visual update). Doing this hundreds of times in a loop is very slow.

#### ❌ Bad Approach — Direct DOM Manipulation in Loop

```js
const ul = document.querySelector('ul')

for (let i = 0; i < 10000; i++) {
  const li = document.createElement('li')
  li.textContent = i
  ul.appendChild(li) // triggers a reflow EVERY iteration
}
```

This causes **10,000 reflows** — extremely slow.

#### ✅ Good Approach — Document Fragment

```js
const ul = document.querySelector('ul')
const fragment = document.createDocumentFragment() // in-memory container

for (let i = 0; i < 10000; i++) {
  const li = document.createElement('li')
  li.textContent = i
  fragment.appendChild(li) // no reflow — adds to memory only
}

ul.appendChild(fragment) // ONE reflow — all elements added at once
```

`document.createDocumentFragment()` gives you an **in-memory buffer**. Elements are built there without touching the real DOM, then inserted in one operation.

#### ✅ CSS Class Toggle Instead of Individual Style Changes

```js
// ❌ Bad — multiple repaints
element.style.color = 'red'
element.style.fontSize = '20px'
element.style.fontWeight = 'bold'

// ✅ Good — one repaint
element.classList.add('highlighted')
```

Define all the styles in a `.highlighted` CSS class and toggle it with one `classList.add()` call.

---

### 3.6 Memory Leaks — Timers & Event Listeners

#### What is a Memory Leak?

A memory leak occurs when your program **holds onto memory it no longer needs**, preventing the garbage collector from freeing it. This makes apps progressively slower.

#### Common Cause — `setInterval` not cleared

```js
let count = 0
const int = setInterval(() => {
  if (count < 10) {
    count++
    console.log(count)
  } else {
    // ❌ The interval is still running — it's just not doing useful work!
  }
}, 500)
```

Even after the `if` block stops executing, the interval **keeps firing forever**.

#### ✅ Fix — Always Clear Your Timers

```js
let count = 0
const int = setInterval(() => {
  if (count < 10) {
    count++
    console.log(count)
  } else {
    clearInterval(int) // ✅ Stop the interval
    console.log('Finished!')
  }
}, 500)
```

#### Rule of Thumb

> Every `setInterval` must have a corresponding `clearInterval`. Every `setTimeout` that you might cancel needs to be stored in a variable.

---

## 4. Advanced Topics & Architecture Thinking

---

### 4.1 Separation of Concerns

#### Concept

**Separation of Concerns (SoC)** means keeping different types of logic in different places. Specifically:

- **DOM/UI logic** → handles what the user sees
- **Business logic** → handles the actual computation/data

Mixing these together makes code hard to read, test, and maintain.

#### ❌ Bad — Mixed Logic

```js
const btn = document.querySelector('button')
const ul = document.querySelector('ul')

btn.addEventListener('click', () => {
  // Business logic mixed with DOM logic
  const num1 = Math.floor(Math.random() * 10)
  const num2 = Math.floor(Math.random() * 10)
  const result = num1 + num2

  const li = document.createElement('li')
  li.textContent = result
  ul.appendChild(li)
})
```

#### ✅ Good — Separated Logic

```js
// BUSINESS LOGIC — pure, testable, reusable
function add(a, b) {
  return a + b
}

function getRandomNumber() {
  return Math.floor(Math.random() * 10)
}

// DOM LOGIC — only handles UI updates
const btn = document.querySelector('button')
const ul = document.querySelector('ul')

btn.addEventListener('click', () => {
  const result = add(getRandomNumber(), getRandomNumber())

  const li = document.createElement('li')
  li.textContent = result
  ul.appendChild(li)
})
```

#### Benefits

- You can **test** `add()` and `getRandomNumber()` independently.
- You can **reuse** `add()` anywhere in the codebase.
- Changing the UI doesn't require touching the business logic.
- This is also the philosophy behind React's **component + hook** architecture.

---

### 4.2 Custom Utilities — Building Your Own `map`

#### Why build your own?

Understanding how built-in array methods work internally makes you a stronger engineer. If `Array.prototype.map` didn't exist, you could build it yourself.

#### How does `map` work?

1. Runs on an existing array.
2. Calls a callback for every element.
3. Collects the **return value** of each callback call.
4. Returns a **new array** of those collected values.

#### Custom `myMap` Implementation

```js
function myMap(arr, callback) {
  const newArray = []

  for (let i = 0; i < arr.length; i++) {
    // Pass: current value, index, original array (just like the real map)
    newArray.push(callback(arr[i], i, arr))
  }

  return newArray
}

// Usage
const numbers = [1, 2, 3, 4, 5]

const result = myMap(numbers, (value) => value + 2)
console.log(result) // [3, 4, 5, 6, 7]
```

#### Comparison with native `map`

```js
// Native map
const result1 = numbers.map((val) => val + 2)

// Custom map
const result2 = myMap(numbers, (val) => val + 2)

// Both produce: [3, 4, 5, 6, 7]
```

---

### 4.3 Deep Clone

Deep cloning is a critical topic that covers the difference between **shallow copy** and **deep copy** of objects and arrays. A shallow copy copies only the top-level structure; a deep copy recursively copies all nested objects.

> **Recommendation:** This topic has been covered in depth in a dedicated ~45-minute video on the Sheriyans channel titled **"Deep Copy, Shallow Copy"**. Study that video for full coverage including all edge cases.

#### Quick Summary

```js
// Shallow copy — nested objects are still shared
const original = { a: 1, nested: { b: 2 } }
const shallow = { ...original }
shallow.nested.b = 99
console.log(original.nested.b) // 99 — original is affected!

// Deep clone using JSON (simple objects only)
const deep = JSON.parse(JSON.stringify(original))
deep.nested.b = 99
console.log(original.nested.b) // 2 — original is safe
```

> **Note:** `JSON.parse/stringify` doesn't handle functions, `undefined`, `Date`, `Map`, `Set`, etc. Use `structuredClone()` (modern) or a recursive custom function for those cases.

---

### 4.4 How JavaScript Works in the Browser

JavaScript execution in the browser involves three key components working together:

| Component      | Role                                            |
| -------------- | ----------------------------------------------- |
| **Call Stack** | Tracks which function is currently running      |
| **Web APIs**   | Browser-provided features (timers, DOM, fetch)  |
| **Event Loop** | Moves completed async tasks into the call stack |

---

### 4.5 Call Stack

#### What is the Call Stack?

The Call Stack (also called Execution Stack) is a **data structure** that records where in the program execution currently is.

- JavaScript is **single-threaded** — it does one thing at a time.
- Code runs **synchronously** — each line completes before the next starts.
- When a function is called, it is **pushed** onto the stack.
- When a function returns/completes, it is **popped** off the stack.

#### Stack Structure (LIFO — Last In, First Out)

```
[ TOP ]
  C()
  B()
  A()
[ BOTTOM ]
```

#### Example

```js
function A() {
  console.log('A')
}

function B() {
  A()
  console.log('B')
}

function C() {
  B()
  console.log('C')
}

C()
// Output: A, B, C
```

**Execution trace:**

1. `C()` is called → pushed to stack
2. Inside `C`, `B()` is called → pushed on top
3. Inside `B`, `A()` is called → pushed on top
4. `A` runs → logs "A" → popped off
5. Back in `B` → logs "B" → popped off
6. Back in `C` → logs "C" → popped off
7. Stack is empty ✅

---

### 4.6 Web APIs

#### JavaScript vs Browser

JavaScript (the language specification) does NOT include things like:

- `console.log()`
- `setTimeout()` / `setInterval()`
- `alert()` / `prompt()`
- `fetch()`
- `document.querySelector()`

These are provided by the **browser** through the **Web API** layer.

> **That's why:** In **Node.js**, `alert()` and `prompt()` don't work — there's no browser to provide them. Node.js has its own set of APIs.

#### How to see Web APIs

Open Chrome DevTools console and type `window` — expand the object to see hundreds of browser-provided functions like `clearTimeout`, `caches`, `confirm`, `fetch`, etc.

#### Summary

```
JavaScript Language (400 features)
        +
Browser / Web APIs (100+ features)
        =
What you can use when running JS in a browser (~500 features)
```

---

### 4.7 Event Loop

#### The Full Picture

```
┌─────────────────────────────────────┐
│           Call Stack                │
│  (synchronous code runs here)       │
└───────────────┬─────────────────────┘
                │ (when stack is empty)
                │ ← Event Loop checks
┌───────────────▼─────────────────────┐
│          Task Queue                 │
│  (completed async tasks wait here)  │
└─────────────────────────────────────┘
```

#### How Async Code Works

```js
console.log('Start')

setTimeout(() => {
  console.log('Timer done')
}, 2000)

console.log('End')

// Output:
// Start
// End
// Timer done   ← appears after 2 seconds
```

#### Step-by-Step

1. `console.log("Start")` → pushed to Call Stack → runs → logs "Start" → popped.
2. `setTimeout(fn, 2000)` → pushed to Call Stack → **handed off to Web API** (browser handles the timer) → popped from stack immediately.
3. `console.log("End")` → pushed → runs → logs "End" → popped.
4. Call Stack is now **empty**.
5. After 2000ms, the timer completes → Web API puts the callback `fn` into the **Task Queue**.
6. **Event Loop** sees the Call Stack is empty → moves `fn` from Task Queue to Call Stack.
7. `fn` runs → logs "Timer done" → popped.

#### What is the Event Loop exactly?

The Event Loop is a **continuous loop** that keeps checking:

> "Is the Call Stack empty? If yes, is there anything in the Task Queue? If yes, move one item to the Call Stack."

It is what allows JavaScript to be non-blocking despite being single-threaded.

---

## 5. Interview Preparation — Deep Q&A

---

### 5.1 Design Patterns Questions

**Q1. What is a Design Pattern? Why should you use them?**

A design pattern is a reusable, proven solution to a recurring software problem. They exist to make code maintainable, scalable, and modular. Without patterns, large codebases (with millions of lines) become impossible to manage.

---

**Q2. What is the Module Pattern? How is it implemented?**

The Module Pattern uses an IIFE to create a private scope. Variables and functions inside the IIFE are private. Only what is returned from the IIFE is publicly accessible. This achieves encapsulation — a core OOP principle.

---

**Q3. What is the difference between Module Pattern and Revealing Module Pattern?**

Both use an IIFE. The only difference is in the return statement. In the Module Pattern, returned properties use the same internal names. In the Revealing Module Pattern, you can give returned functions **different public names**, giving you control over the public API surface.

---

**Q4. What is a Factory Function Pattern and how is it different from using classes?**

A Factory Function is a regular function that returns a new object each time it is called. It achieves the same result as a class constructor — creating multiple objects with the same structure — without using `class` or `new`. Factory Functions also allow private state through closures, which class instances cannot easily do.

---

**Q5. Explain the Observer Pattern with a real-world example.**

The Observer Pattern involves a subject (publisher) and multiple observers (subscribers). The subject maintains a list of observers and notifies them automatically when its state changes. Real-world example: YouTube subscriptions. When a channel (subject) posts a new video, all subscribers (observers) get notified via their `update()` method.

---

**Q6. Where is the Observer Pattern used in real frameworks?**

The Observer Pattern is the foundation of:

- **Event listeners** in the DOM (`addEventListener`)
- **React's state management** — component re-renders when state changes
- **Redux** — store notifies all connected components on state updates
- **RxJS** — entire library is based on the Observable/Observer pattern

---

### 5.2 Performance Optimization Questions

**Q7. What is debouncing? When would you use it?**

Debouncing delays function execution until a specified time has passed since the last event. Use it for: search inputs (avoid API call on every keystroke), window resize handlers, form validation on input.

---

**Q8. What is throttling? How is it different from debouncing?**

Throttling limits a function to execute at most once per interval, regardless of how many times the event fires. Use it for: scroll events, mouse move tracking, button click spam prevention.

|                      | Debounce             | Throttle                |
| -------------------- | -------------------- | ----------------------- |
| Fires when           | User pauses for X ms | Every X ms while active |
| If user never pauses | Never fires          | Fires regularly         |

---

**Q9. What is Lazy Loading and how does the Intersection Observer API enable it?**

Lazy Loading defers loading of off-screen resources until they are needed. The Intersection Observer API allows JavaScript to detect when an element enters or exits the viewport without expensive scroll event listeners. When an image enters the viewport, its `data-src` is moved to `src`, triggering the actual network request.

---

**Q10. What is a Document Fragment and why does it improve performance?**

`document.createDocumentFragment()` creates an in-memory DOM container. Elements are built inside it without touching the live DOM (no reflows/repaints). When you're done, the entire fragment is appended to the DOM in one operation — causing only a single reflow instead of one per element.

---

**Q11. What is a memory leak? How do setInterval and event listeners cause them?**

A memory leak is when your program retains memory that is no longer needed, because it can't be garbage collected. `setInterval` causes a leak if `clearInterval` is never called — the callback and everything it references stays in memory forever. Event listeners cause leaks when you add them to elements but never remove them (especially when those elements get removed from the DOM).

---

**Q12. What is Code Splitting?**

Code splitting is the technique of breaking a large JavaScript bundle into smaller chunks that are loaded on demand. Using dynamic `import()`, you can load a module only when a specific user action requires it (e.g., clicking a button, navigating to a route). This reduces initial load time significantly.

---

### 5.3 JavaScript Internals Questions

**Q13. What is the Call Stack in JavaScript?**

The Call Stack is a LIFO (Last In, First Out) data structure that tracks function execution. When a function is called, it is pushed onto the stack. When it returns, it is popped. JavaScript is single-threaded, so only one function can execute at a time — whichever is on top of the stack.

---

**Q14. What does it mean that JavaScript is single-threaded?**

JavaScript can only execute one piece of code at a time. There is only one call stack. This is why long synchronous operations (like a `while(true)` loop) block the entire page — nothing else can run while the stack is occupied.

---

**Q15. What are Web APIs? Give examples.**

Web APIs are features provided by the **browser** (not by the JavaScript language itself). Examples include: `setTimeout`, `setInterval`, `fetch`, `console.log`, `alert`, `localStorage`, `document.querySelector`. In Node.js environments, these browser Web APIs are not available — Node.js provides its own equivalent APIs.

---

**Q16. Explain the Event Loop in JavaScript.**

The Event Loop continuously monitors the Call Stack and the Task Queue. When the Call Stack is empty, it takes the first item from the Task Queue and pushes it onto the Call Stack for execution. This is what allows JavaScript to handle asynchronous operations (like timers and network requests) despite being single-threaded.

---

**Q17. What is the Task Queue (Callback Queue)?**

When an asynchronous Web API operation completes (e.g., a setTimeout fires), the callback is placed in the Task Queue — NOT directly in the Call Stack. The callback waits in the queue until the Event Loop moves it to the Call Stack (which only happens when the stack is empty).

---

**Q18. What is the output of this code and why?**

```js
console.log('1')
setTimeout(() => console.log('2'), 0)
console.log('3')
```

**Output:** `1`, `3`, `2`

Even though the timeout is `0ms`, the callback goes through the Web API → Task Queue → Event Loop cycle. It only runs after the current synchronous code (`1` and `3`) completes and the call stack is empty.

---

### 5.4 Advanced / Architecture Questions

**Q19. What is Separation of Concerns (SoC)?**

Separation of Concerns is the principle that different aspects of a program should be handled in different, independent sections. In frontend development: UI rendering logic and business/data logic should be kept separate. This makes code easier to test, reuse, and maintain. React enforces this through its component + hooks architecture.

---

**Q20. What is a closure and how is it used in debouncing/throttling?**

A closure is when an inner function retains access to variables in its outer function's scope, even after the outer function has finished executing. In debouncing, the `timer` variable is in the outer `debounce` function. The returned inner function "closes over" this variable, allowing it to `clearTimeout` and `setTimeout` on the same timer reference across multiple event calls.

---

**Q21. What is the difference between synchronous and asynchronous code?**

Synchronous code runs line by line — each line waits for the previous one to complete. Asynchronous code allows certain operations (network requests, timers) to be handled in the background while the rest of the program continues. Results from async operations are handled via callbacks, Promises, or async/await.

---

**Q22. How does `import()` differ from a static `import` statement?**

Static `import` at the top of a file is resolved at **parse time** — the module is always loaded when the file loads. Dynamic `import()` is called at **runtime** and returns a Promise — the module is only fetched when that line of code executes. Dynamic import enables code splitting and on-demand loading.

---

**Q23. What is `IntersectionObserver` and what problem does it solve?**

`IntersectionObserver` is a Web API that efficiently detects when an element enters or exits a specified container (usually the viewport). It solves the performance problem of scroll-event-based visibility detection — scroll events fire hundreds of times per second and require expensive `getBoundingClientRect()` calls. `IntersectionObserver` uses the browser's native optimized implementation instead.

---

**Q24. If JavaScript is single-threaded, how does it handle multiple setTimeout calls without blocking?**

The `setTimeout` callback is handed off to the **browser's Web API** layer, which runs the timer independently of the JavaScript engine. The JS engine is free to continue executing other synchronous code. When the timer completes, the Web API places the callback in the Task Queue. The Event Loop then moves it to the Call Stack when it is empty. This is why JS can appear to handle multiple async tasks "simultaneously" — they are actually managed by the browser, not the JS engine itself.

---

_End of Notes_

---

> 📌 **Next Steps:** Study React.js — the next major topic after mastering advanced JavaScript. Many patterns covered here (Observer, Separation of Concerns, closures) appear directly in React's architecture.
