# JavaScript — Complete Course Notes

### Based on Sheryians Coding School: JavaScript Learn Everything

---

## 📋 Index

1. [Prerequisites & Setup](#1-prerequisites--setup)
2. [History of JavaScript](#2-history-of-javascript)
3. [Keywords vs Words](#3-keywords-vs-words)
4. [Variables & Declarations](#4-variables--declarations)
   - 4.1 [var, let, const](#41-var-let-const)
   - 4.2 [Declaration vs Initialization](#42-declaration-vs-initialization)
   - 4.3 [Scope — Global, Block, Function](#43-scope--global-block-function)
   - 4.4 [Re-assignment & Re-declaration](#44-re-assignment--re-declaration)
   - 4.5 [Temporal Dead Zone (TDZ)](#45-temporal-dead-zone-tdz)
   - 4.6 [Hoisting](#46-hoisting)
5. [Data Types & Type System](#5-data-types--type-system)
   - 5.1 [Primitive Types](#51-primitive-types)
   - 5.2 [Reference Types](#52-reference-types)
   - 5.3 [Dynamic Typing](#53-dynamic-typing)
   - 5.4 [typeof & instanceof](#54-typeof--instanceof)
   - 5.5 [Type Coercion](#55-type-coercion)
   - 5.6 [Truthy & Falsy Values](#56-truthy--falsy-values)
6. [Operators](#6-operators)
   - 6.1 [Arithmetic Operators](#61-arithmetic-operators)
   - 6.2 [Comparison Operators](#62-comparison-operators)
   - 6.3 [Assignment Operators](#63-assignment-operators)
   - 6.4 [Logical Operators](#64-logical-operators)
   - 6.5 [Unary Operators](#65-unary-operators)
   - 6.6 [Ternary Operator](#66-ternary-operator)
7. [Control Flow](#7-control-flow)
   - 7.1 [if / else if / else](#71-if--else-if--else)
   - 7.2 [Switch Case](#72-switch-case)
   - 7.3 [Early Return Pattern](#73-early-return-pattern)
8. [Loops](#8-loops)
   - 8.1 [for Loop](#81-for-loop)
   - 8.2 [while Loop](#82-while-loop)
   - 8.3 [do...while Loop](#83-dowhile-loop)
   - 8.4 [break & continue](#84-break--continue)
9. [Functions](#9-functions)
   - 9.1 [Function Declaration](#91-function-declaration)
   - 9.2 [Function Expression](#92-function-expression)
   - 9.3 [Arrow Functions](#93-arrow-functions)
   - 9.4 [Parameters & Arguments](#94-parameters--arguments)
   - 9.5 [Default, Rest & Spread Parameters](#95-default-rest--spread-parameters)
   - 9.6 [Return Values & Early Return](#96-return-values--early-return)
   - 9.7 [First-Class Functions](#97-first-class-functions)
   - 9.8 [Higher-Order Functions (HOF)](#98-higher-order-functions-hof)
   - 9.9 [Pure vs Impure Functions](#99-pure-vs-impure-functions)
   - 9.10 [Closures & Lexical Scoping](#910-closures--lexical-scoping)
   - 9.11 [IIFE](#911-iife)
   - 9.12 [Hoisting in Functions](#912-hoisting-in-functions)
10. [Arrays](#10-arrays)
    - 10.1 [Creating & Accessing Arrays](#101-creating--accessing-arrays)
    - 10.2 [Array Methods — Mutating](#102-array-methods--mutating)
    - 10.3 [Array Methods — Non-Mutating](#103-array-methods--non-mutating)
    - 10.4 [Iteration Methods](#104-iteration-methods)
    - 10.5 [Destructuring & Spread](#105-destructuring--spread)
11. [Objects](#11-objects)
    - 11.1 [Creating & Accessing Objects](#111-creating--accessing-objects)
    - 11.2 [Nested Objects & Deep Access](#112-nested-objects--deep-access)
    - 11.3 [Object Destructuring](#113-object-destructuring)
    - 11.4 [Looping Objects](#114-looping-objects)
    - 11.5 [Copying Objects](#115-copying-objects)
    - 11.6 [Optional Chaining](#116-optional-chaining)
    - 11.7 [Computed Properties](#117-computed-properties)
12. [🎯 Interview Questions — Complete Bank](#12-interview-questions--complete-bank)

---

## 1. Prerequisites & Setup

### What You Need Before Starting

- **VS Code** installed and a folder opened inside it
- An **HTML file** (`index.html`) to load the JS in the browser
- A **JS file** (`script.js`) linked inside the HTML via `<script>`

### Linking JS to HTML

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>JS Practice</title>
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

- Open the HTML with **Live Server** extension in VS Code
- Your JS code runs in the browser; use **DevTools Console** (`F12`) to see output

---

## 2. History of JavaScript

| Year             | Event                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------- |
| ~1995            | **Brendan Eich** creates a language called **Mocha** while working at Netscape           |
| 1995             | Renamed to **LiveScript**, then **JavaScript** (to piggyback on Java's fame)             |
| Late 90s         | Multiple browsers created their own scripting languages; chaos for developers            |
| ~2009            | Web community standardized on JavaScript; **ECMA** (ECMAScript) community took ownership |
| ES5              | Old JavaScript — `var`, issues with scope, hoisting bugs                                 |
| **ES6 / ES2015** | **Modern JavaScript** — `let`, `const`, arrow functions, classes, etc. Major overhaul    |

> **Key Point:** JavaScript has **no relation to Java**. The name was a marketing decision. Both are completely different languages.

- The body that maintains JS standards is called **ECMAScript (ECMA)**
- When you see `var` in tutorials → ES5 (old). When you see `let` / `const` → ES6+ (modern)

---

## 3. Keywords vs Words

| Term                  | Meaning                                                            | Examples                                                  |
| --------------------- | ------------------------------------------------------------------ | --------------------------------------------------------- |
| **Keyword**           | A special reserved word in JS that has a specific meaning/function | `if`, `else`, `for`, `let`, `const`, `function`, `return` |
| **Word / Identifier** | Any name you make up for variables, functions, etc.                | `name`, `score`, `myFunction`, `Mohammad Abdul`           |

```js
// "let" is a keyword — it creates a variable
let name = 'Mohammad Abdul'

// "name" is just a word/identifier you made up
```

> You **cannot** use keywords as variable names because they already mean something to JavaScript.

---

## 4. Variables & Declarations

### 4.1 var, let, const

There are three ways to create a variable in JavaScript:

```js
var a = 10 // Old (ES5) — AVOID
let b = 20 // Modern — use when value will change
const c = 30 // Modern — use when value will NOT change
```

#### Why avoid `var`?

`var` has three major problems:

| Problem                     | Description                                                     |
| --------------------------- | --------------------------------------------------------------- |
| **Adds to `window` object** | `var` variables become properties of the global `window` object |
| **Function-scoped**         | Ignores block scope (`{}`) — only respects function boundaries  |
| **Can be re-declared**      | `var a = 1; var a = 2;` — no error, which hides bugs            |

#### `let` — Use when value changes

```js
let score = 0
score = 10 // ✅ Allowed
score = 50 // ✅ Allowed

let score = 99 // ❌ Error: score already declared
```

#### `const` — Use when value is fixed

```js
const PI = 3.14
PI = 3.15 // ❌ Error: Assignment to constant variable

const person = { name: 'Mohammad Abdul' }
person.name = 'Hamid' // ✅ Allowed — modifying property, not re-assigning
person = {} // ❌ Error — re-assigning the variable
```

> **Rule of thumb:** Always prefer `const`. If you need to change the value, use `let`. Never use `var`.

---

### 4.2 Declaration vs Initialization

```js
let a // Declaration only — value is undefined
let b = 10 // Declaration + Initialization (first value given)
```

| Term               | Meaning                                            |
| ------------------ | -------------------------------------------------- |
| **Declaration**    | Creating the variable (`let a`)                    |
| **Initialization** | Giving the variable its **first** value (`a = 10`) |
| **Re-assignment**  | Changing the value later (`a = 20`)                |

> **`const` cannot be declared without initialization.**
> `const x;` → ❌ Error — must assign immediately.

---

### 4.3 Scope — Global, Block, Function

**Scope** = the area where a variable can be accessed.

#### Global Scope

```js
let name = 'Mohammad Abdul' // Accessible everywhere in the file
```

#### Block Scope

Any code inside `{}` is a block.

```js
{
  let x = 10 // Only accessible inside these curly braces
  console.log(x) // ✅
}
console.log(x) // ❌ Error: x is not defined
```

- `let` and `const` are **block-scoped** — they respect `{}`
- `var` is **NOT block-scoped** — it leaks out of blocks (but stays inside functions)

#### Function Scope

```js
function greet() {
  var message = 'Hello' // var is function-scoped
  let greeting = 'Hi' // let is also accessible here
}
console.log(message) // ❌ Error (var is still inside the function)
console.log(greeting) // ❌ Error
```

#### Summary Table

| Keyword | Scope    | Re-declare | Re-assign | Hoisted?                |
| ------- | -------- | ---------- | --------- | ----------------------- |
| `var`   | Function | ✅ Yes     | ✅ Yes    | ✅ Yes (as `undefined`) |
| `let`   | Block    | ❌ No      | ✅ Yes    | ✅ Yes (TDZ applies)    |
| `const` | Block    | ❌ No      | ❌ No     | ✅ Yes (TDZ applies)    |

---

### 4.4 Re-assignment & Re-declaration

```js
// Re-declaration (var allows it — BAD)
var a = 1
var a = 2 // ✅ No error — bug hiding!

// let prevents re-declaration
let b = 1
let b = 2 // ❌ Error: Identifier 'b' has already been declared

// Re-assignment (both var and let allow it)
let c = 1
c = 2 // ✅ Fine

const d = 1
d = 2 // ❌ Error: Assignment to constant variable
```

---

### 4.5 Temporal Dead Zone (TDZ)

The **Temporal Dead Zone** is the period between when a `let`/`const` variable is **hoisted** (moved to top) and when it is **initialized** (given a value).

```js
console.log(a) // ❌ ReferenceError: Cannot access 'a' before initialization
let a = 5
```

- JS knows `a` exists (it was hoisted) but it hasn't been initialized yet
- Accessing it in this period throws a **ReferenceError** (not "not defined")

```js
console.log(b) // ✅ undefined (var gives undefined in TDZ, no error)
var b = 5
```

**Visual representation:**

```
Line 1 ──── TDZ for 'a' starts here (declared but not initialized)
Line 2 ────
Line 3 ──── let a = 5; → TDZ ENDS here
```

---

### 4.6 Hoisting

**Hoisting** = JavaScript moves variable/function **declarations** to the top of their scope before execution.

```js
// What you write:
console.log(x) // undefined
var x = 10

// What JS sees internally:
var x // declaration hoisted to top
console.log(x) // undefined (no value yet)
x = 10 // initialization stays in place
```

#### Hoisting with `let`/`const`:

```js
console.log(y) // ❌ ReferenceError (TDZ)
let y = 10
```

`let`/`const` ARE hoisted, but they sit in the TDZ until their line is reached. So you get a **ReferenceError**, not "undefined".

#### Hoisting with Functions:

```js
greet() // ✅ Works! — function declarations are fully hoisted
function greet() {
  console.log('Hello')
}
```

---

## 5. Data Types & Type System

JavaScript has **two categories** of data types:

```
Data Types
├── Primitive  (no brackets, copied by value)
│   ├── String
│   ├── Number
│   ├── Boolean
│   ├── null
│   ├── undefined
│   ├── Symbol
│   └── BigInt
└── Reference  (have brackets, copied by reference)
    ├── Array     → []
    ├── Object    → {}
    └── Function  → ()
```

---

### 5.1 Primitive Types

#### String

```js
let name1 = 'Mohammad Abdul' // Single quotes
let name2 = 'Mohammad Abdul' // Double quotes
let name3 = `Hello ${name1}` // Template literal (backtick) — allows expressions
```

#### Number

```js
let age = 26 // Integer
let price = 9.99 // Float (decimal)
// Both are just "number" type in JS
```

#### Boolean

```js
let isLoggedIn = true
let hasToken = false
```

#### null

```js
let selectedUser = null // Intentionally empty — you set this
// Means: "I know this will have a value later, but right now there's nothing"
```

#### undefined

```js
let x
console.log(x) // undefined — JS assigns this automatically when no value is given
```

> **null vs undefined:**
>
> - `null` → You set it deliberately: "empty for now"
> - `undefined` → JS sets it: "no value was ever assigned"

#### Symbol

```js
const id1 = Symbol('uid')
const id2 = Symbol('uid')

console.log(id1 === id2) // false — each Symbol is always unique

// Use case: unique keys in objects to avoid property name collisions
const obj = {}
obj[id1] = 'user123'
```

#### BigInt

```js
// Regular numbers have a max safe integer:
console.log(Number.MAX_SAFE_INTEGER) // 9007199254740991

// Beyond this, precision errors occur. Use BigInt:
const big = 9007199254740991n // Add 'n' at the end
const result = big + 3n // Must use 'n' with BigInt operations
```

---

### 5.2 Reference Types

Reference types are called "reference" because when you assign or copy them, you get a **reference (pointer)** to the same data in memory — not a new copy.

#### Array

```js
const arr1 = [1, 2, 3]
const arr2 = arr1 // NOT a copy — arr2 points to the same array

arr2.pop()
console.log(arr1) // [1, 2] — arr1 is also changed!
```

#### Object

```js
const obj1 = { name: 'Mohammad Abdul' }
const obj2 = obj1 // NOT a copy

obj2.name = 'Hamid'
console.log(obj1.name) // "Hamid" — both changed!
```

#### Function

```js
const greet = function () {
  return 'Hello'
}
```

> **Memory model:**
>
> - **Primitives** → stored directly in the variable (stack)
> - **References** → variable stores an address; actual data is in the heap

---

### 5.3 Dynamic Typing

JavaScript uses **dynamic typing** — a variable can change its type at any time.

```js
let x = 10 // number
x = 'Hello' // string — completely fine in JS
x = true // boolean — still fine
x = [1, 2, 3] // array — still fine
```

This is different from **statically typed** languages like Java/C++ where:

```java
int x = 10;
x = "Hello"; // ❌ Compile error in Java
```

> **Tip:** Once you're comfortable with JS, learn **TypeScript** — it adds static typing on top of JS, catching errors early.

---

### 5.4 typeof & instanceof

#### `typeof` — Check the type of a value

```js
typeof 42 // "number"
typeof 'hello' // "string"
typeof true // "boolean"
typeof undefined // "undefined"
typeof null // "object" ⚠️ — famous JS bug, null is NOT an object
typeof [] // "object" ⚠️ — arrays show as "object"
typeof {} // "object"
typeof function () {} // "function"
typeof NaN // "number" ⚠️ — NaN is technically a failed number
```

**Quirks to memorize:**

| Expression    | Result     | Why it's weird                 |
| ------------- | ---------- | ------------------------------ |
| `typeof null` | `"object"` | Historical JS bug              |
| `typeof []`   | `"object"` | Arrays are objects             |
| `typeof NaN`  | `"number"` | NaN = failed numeric operation |

#### `instanceof` — Check if value belongs to a reference type

```js
[] instanceof Array;    // true
[] instanceof Object;   // true (arrays inherit from Object)
{} instanceof Object;   // true

// Works with reference types only:
42 instanceof Number;   // false — doesn't work with primitives
```

---

### 5.5 Type Coercion

JavaScript automatically converts types when needed — this is called **implicit type coercion**.

```js
// String + Number = String (concatenation wins when + is used)
'5' + 1 // "51" (not 6)
5 + '1' // "51"

// Other operators force Number conversion:
'5' - 1 // 4   (minus has only one job: subtract)
'5' * 2 // 10
'5' / 2 // 2.5

// Why?
// "+" operator does two things: ADD and CONCATENATE
// If either operand is a string, JS picks concatenation
// "-", "*", "/" only do math, so JS converts string to number
```

```js
// More examples:
true + 1 // 2  (true → 1)
false + 1 // 1  (false → 0)
null + 1 // 1  (null → 0)
```

---

### 5.6 Truthy & Falsy Values

Every value in JS is either **truthy** or **falsy** when used in a boolean context (like `if` statements).

#### Falsy Values (only 7 exist):

```
0
""           (empty string)
false
null
undefined
NaN
document.all (rare browser quirk)
```

#### Everything else is Truthy:

```js
// These are all TRUTHY:
;(1, -1, 'hello', '0', [], {}, function () {})
```

#### Quick Check with `!!` (double negation):

```js
!!0 // false
!!'' // false
!!null // false
!!undefined // false
!!NaN // false

!!1 // true
!!'hello' // true
!![] // true
!!{} // true
```

```js
// In practice:
if (username) {
  // only runs if username is not "", null, undefined, etc.
}
```

---

## 6. Operators

### 6.1 Arithmetic Operators

| Operator | Name                     | Example  | Result   |
| -------- | ------------------------ | -------- | -------- |
| `+`      | Addition / Concatenation | `5 + 3`  | `8`      |
| `-`      | Subtraction              | `5 - 3`  | `2`      |
| `*`      | Multiplication           | `5 * 3`  | `15`     |
| `/`      | Division                 | `10 / 2` | `5`      |
| `%`      | Modulus (remainder)      | `10 % 3` | `1`      |
| `**`     | Exponentiation           | `2 ** 3` | `8` (2³) |

```js
12 % 5 // 2  — because 5 goes into 12 twice (10), remainder is 2
12 % 2 // 0  — 12 is exactly divisible by 2
2 ** 10 // 1024
```

---

### 6.2 Comparison Operators

| Operator | Name                  | Notes                                    |
| -------- | --------------------- | ---------------------------------------- |
| `==`     | Loose equality        | Ignores type — `"5" == 5` is `true`      |
| `===`    | Strict equality       | Checks type too — `"5" === 5` is `false` |
| `!=`     | Loose inequality      |                                          |
| `!==`    | Strict inequality     |                                          |
| `>`      | Greater than          |                                          |
| `<`      | Less than             |                                          |
| `>=`     | Greater than or equal |                                          |
| `<=`     | Less than or equal    |                                          |

```js
// Always prefer === over ==
5 == '5' // true  (type coercion happens)
5 === '5' // false (different types)

5 != '5' // false (loose)
5 !== '5' // true  (strict — they ARE different)
```

> **Rule:** Always use `===` and `!==` in real code. Never `==` or `!=`.

---

### 6.3 Assignment Operators

```js
let a = 10

a += 5 // a = a + 5  → 15
a -= 3 // a = a - 3  → 12
a *= 2 // a = a * 2  → 24
a /= 4 // a = a / 4  → 6
a %= 4 // a = a % 4  → 2
a **= 3 // a = a ** 3 → 8
```

---

### 6.4 Logical Operators

| Operator | Name | Returns true when...            |
| -------- | ---- | ------------------------------- |
| `&&`     | AND  | **Both** sides are truthy       |
| `\|\|`   | OR   | **At least one** side is truthy |
| `!`      | NOT  | Inverts the boolean value       |

```js
true && true // true
true && false // false
false && true // false

true || false // true
false || false // false

!true // false
!false // true
!0 // true (0 is falsy, negated = true)
```

#### Practical use:

```js
if (isLoggedIn && hasPermission) {
  // Only runs if BOTH are true
}

if (isAdmin || isModerator) {
  // Runs if EITHER is true
}
```

---

### 6.5 Unary Operators

Operators that work on a **single value**:

```js
// + (convert to number)
;+'5' // 5
;+'hello' // NaN

// - (negate)
;-5 // -5
let x = 5
;-x // -5

// ! (logical NOT)
!true // false

// typeof
typeof 42 // "number"

// ++ (increment)
let a = 5
a++ // Post-increment: use current value (5), then increment to 6
++a // Pre-increment: increment first (to 7), then use

// -- (decrement)
a-- // Post-decrement
--a // Pre-decrement
```

#### Increment/Decrement Deep Dive:

```js
let x = 3
let y = x++ // y = 3 (current value), then x becomes 4
// x = 4, y = 3

let a = 3
let b = ++a // a becomes 4 first, then b = 4
// a = 4, b = 4
```

---

### 6.6 Ternary Operator

A shorthand for simple `if/else` — the only operator that takes **3 operands**.

```js
condition ? valueIfTrue : valueIfFalse
```

```js
let age = 20
let status = age >= 18 ? 'Adult' : 'Minor'
// status = "Adult"

// Nested ternary (use carefully — can hurt readability):
let score = 78
let grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'Fail'
// grade = "B"
```

---

## 7. Control Flow

### 7.1 if / else if / else

```js
if (condition1) {
  // runs if condition1 is truthy
} else if (condition2) {
  // runs if condition1 was false AND condition2 is truthy
} else {
  // runs if all conditions above were false
}
```

```js
// Real example:
let temperature = 35

if (temperature > 40) {
  console.log('Extremely hot')
} else if (temperature > 30) {
  console.log('Hot')
} else if (temperature > 20) {
  console.log('Warm')
} else {
  console.log('Cold')
}
```

---

### 7.2 Switch Case

Use `switch` when you're comparing **one variable** against multiple specific values.

```js
switch (value) {
  case option1:
    // code
    break
  case option2:
    // code
    break
  default:
  // code if no case matches
}
```

```js
let day = 3

switch (day) {
  case 1:
    console.log('Monday')
    break
  case 2:
    console.log('Tuesday')
    break
  case 3:
    console.log('Wednesday')
    break
  default:
    console.log('Other day')
}
```

> ⚠️ **Always include `break`!** Without it, execution "falls through" to the next case automatically.

```js
// Fall-through bug:
switch (2) {
  case 2:
    console.log('Two') // prints
  // NO BREAK!
  case 3:
    console.log('Three') // also prints! — unintended
}
```

---

### 7.3 Early Return Pattern

Instead of nested `if/else if/else`, you can use **early returns** to make code cleaner:

```js
// Nested approach (harder to read):
function getGrade(score) {
  if (score >= 90) {
    return 'A'
  } else if (score >= 75) {
    return 'B'
  } else if (score >= 60) {
    return 'C'
  } else {
    return 'Fail'
  }
}

// Early return pattern (cleaner):
function getGrade(score) {
  if (score < 33) return 'Fail'
  if (score < 50) return 'D'
  if (score < 60) return 'C'
  if (score < 75) return 'B'
  return 'A'
}
```

> **Key insight:** Once a `return` executes, the function exits immediately — no need for `else`.

---

## 8. Loops

### When to use which loop?

| Situation                                                    | Loop to Use  |
| ------------------------------------------------------------ | ------------ |
| You know **start, end, and step** clearly                    | `for`        |
| You only know **when to stop** (condition)                   | `while`      |
| You want to run code **at least once**, then check condition | `do...while` |

---

### 8.1 for Loop

```js
for (initialization; condition; change) {
  // code
}
```

```js
// Print 1 to 10:
for (let i = 1; i <= 10; i++) {
  console.log(i)
}

// Print 10 to 1 (reverse):
for (let i = 10; i >= 1; i--) {
  console.log(i)
}

// Only even numbers:
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i)
  }
}

// Multiplication table of 5:
for (let i = 1; i <= 10; i++) {
  console.log(`5 × ${i} = ${5 * i}`)
}
```

---

### 8.2 while Loop

```js
let i = 1 // initialization (outside)
while (i <= 10) {
  // condition
  console.log(i)
  i++ // change (inside the loop)
}
```

```js
// Real-world use: loop until something happens
let foundUser = false
let attempts = 0

while (!foundUser) {
  attempts++
  // imagine searching for a user...
  if (attempts === 5) foundUser = true
}
```

---

### 8.3 do...while Loop

```js
let i = 1
do {
  console.log(i)
  i++
} while (i <= 10)
```

The body runs **at least once**, even if the condition is immediately false:

```js
let i = 100
do {
  console.log('This runs once') // prints, even though 100 > 2
  i++
} while (i < 2)
```

---

### 8.4 break & continue

#### `break` — Stop the loop entirely

```js
for (let i = 1; i <= 100; i++) {
  if (i === 32) break // Stop when we hit 32
  console.log(i)
}
// Prints 1 to 31, then stops
```

#### `continue` — Skip current iteration, go to next

```js
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) continue // Skip multiples of 3
  console.log(i)
}
// Prints all except 3, 6, 9, 12, 15, 18
```

---

## 9. Functions

### Why Functions?

1. **Reusability** — write code once, run it multiple times
2. **Deferred execution** — code runs only when you call the function, not immediately
3. **Organization** — group related code together

---

### 9.1 Function Declaration

Also called **Function Statement**.

```js
function functionName(param1, param2) {
  // code
}

// Call it:
functionName(arg1, arg2)
```

```js
function greet(name) {
  console.log(`Hello, ${name}!`)
}

greet('Mohammad Abdul') // Hello, Mohammad Abdul!
greet('Hamid') // Hello, Hamid!
```

---

### 9.2 Function Expression

A function stored in a variable.

```js
const greet = function (name) {
  console.log(`Hello, ${name}!`)
}

greet('Mohammad Abdul') // Hello, Mohammad Abdul!
```

---

### 9.3 Arrow Functions

Modern, shorter syntax (ES6+). Also called **Fat Arrow Functions**.

```js
// Regular function:
const add = function (a, b) {
  return a + b
}

// Arrow function:
const add = (a, b) => {
  return a + b
}

// Shorthand (single expression — implicit return):
const add = (a, b) => a + b

// Single parameter — parentheses optional:
const double = (n) => n * 2

// No parameters:
const greet = () => console.log('Hello!')
```

---

### 9.4 Parameters & Arguments

```js
function add(v1, v2) {
  // v1, v2 are PARAMETERS (in definition)
  return v1 + v2
}

add(5, 10) // 5, 10 are ARGUMENTS (values passed when calling)
```

| Term          | Location            | Example                |
| ------------- | ------------------- | ---------------------- |
| **Parameter** | Function definition | `function add(v1, v2)` |
| **Argument**  | Function call       | `add(5, 10)`           |

---

### 9.5 Default, Rest & Spread Parameters

#### Default Parameters

```js
function greet(name = 'Guest') {
  console.log(`Hello, ${name}!`)
}

greet() // Hello, Guest!
greet('Mohammad Abdul') // Hello, Mohammad Abdul!
```

#### Rest Parameters (`...`)

Collects all remaining arguments into an array:

```js
function sum(...numbers) {
  // numbers is an array of all arguments passed
  let total = 0
  numbers.forEach((n) => (total += n))
  return total
}

sum(1, 2, 3, 4, 5) // 15
```

Mix with named parameters:

```js
function log(first, second, ...rest) {
  console.log(first) // "a"
  console.log(second) // "b"
  console.log(rest) // ["c", "d", "e"]
}

log('a', 'b', 'c', 'd', 'e')
```

#### Spread in Arrays/Objects (same `...` syntax, different context)

```js
const arr1 = [1, 2, 3]
const arr2 = [...arr1, 4, 5] // [1, 2, 3, 4, 5]

const obj1 = { a: 1 }
const obj2 = { ...obj1, b: 2 } // { a: 1, b: 2 }
```

> **Rest vs Spread — same `...` operator:**
>
> - **Rest** = in function parameter position → collects into array
> - **Spread** = in array/object literal → expands an iterable

---

### 9.6 Return Values & Early Return

```js
function add(a, b) {
  return a + b // sends value back to the caller
}

const result = add(3, 4) // result = 7
```

- `return` sends a value back to wherever the function was called
- After `return`, no more code in the function runs
- A function with no `return` returns `undefined` by default

```js
function checkAge(age) {
  if (age < 18) return 'Too young' // Early return
  // No 'else' needed — if we reach here, age >= 18
  return 'Allowed'
}
```

---

### 9.7 First-Class Functions

In JavaScript, **functions are values** — they can be:

```js
// 1. Stored in a variable
const greet = function () {
  return 'Hello'
}

// 2. Passed as an argument to another function
function runFunction(fn) {
  fn() // call the passed function
}
runFunction(greet)

// 3. Returned from another function
function makeGreeter() {
  return function () {
    return 'Hello!'
  }
}
const greeter = makeGreeter()
greeter() // "Hello!"
```

---

### 9.8 Higher-Order Functions (HOF)

A function is a **Higher-Order Function** if it:

1. **Accepts** a function as a parameter, OR
2. **Returns** a function

```js
// Accepts a function — HOF
function applyOperation(a, b, operation) {
  return operation(a, b)
}

applyOperation(5, 3, (a, b) => a + b) // 8
applyOperation(5, 3, (a, b) => a * b) // 15

// Returns a function — HOF
function multiplier(factor) {
  return (number) => number * factor
}

const double = multiplier(2)
const triple = multiplier(3)

double(5) // 10
triple(5) // 15
```

---

### 9.9 Pure vs Impure Functions

#### Pure Function

- Same input → always same output
- Does NOT modify anything outside itself (no side effects)

```js
// Pure — only uses its parameters, returns value
function add(a, b) {
  return a + b
}
```

#### Impure Function

- Modifies external state (side effect)

```js
let total = 0

// Impure — modifies external variable
function addToTotal(amount) {
  total += amount // side effect!
}
```

> **Why does this matter?** Pure functions are predictable, testable, and safe to reuse. Impure functions can cause bugs that are hard to trace.

---

### 9.10 Closures & Lexical Scoping

#### Lexical Scoping

A variable is accessible within the **curly braces** where it was defined, and inside any nested functions.

```js
function outer() {
  let a = 10 // accessible throughout outer() and inner()

  function inner() {
    let b = 20 // only accessible inside inner()
    console.log(a) // ✅ can access outer's variable
  }

  console.log(b) // ❌ Error — b is not accessible here
}
```

#### Closure

A **closure** is created when:

1. A function **returns** another function
2. The returned (inner) function **uses a variable from the outer function**

```js
function counter() {
  let count = 0 // outer variable

  return function () {
    // returned function
    count++ // uses outer variable — CLOSURE!
    return count
  }
}

const increment = counter()
increment() // 1
increment() // 2
increment() // 3

// A new counter has its own separate count:
const increment2 = counter()
increment2() // 1  (separate count, starts fresh)
increment() // 4  (original still continuing)
```

> **Why closures are powerful:** The inner function "closes over" the outer variable — it keeps it alive in memory even after the outer function has finished running.

---

### 9.11 IIFE

**Immediately Invoked Function Expression** — a function that runs the moment it's defined.

```js
;(function () {
  let privateVar = 'secret'
  console.log('Runs immediately!')
})()
```

```js
// With parameters:
;(function (name) {
  console.log(`Hello, ${name}!`)
})('Mohammad Abdul')
```

**Use case:** Create **private scope** — variables inside the IIFE are not accessible from outside.

```js
const counter = (function () {
  let count = 0 // private — not accessible outside

  return {
    increment: () => ++count,
    getCount: () => count,
  }
})()

counter.increment() // 1
counter.getCount() // 1
console.log(count) // ❌ Error — count is private
```

---

### 9.12 Hoisting in Functions

| Type                                            | Hoisted?   | Behavior                                         |
| ----------------------------------------------- | ---------- | ------------------------------------------------ |
| Function Declaration                            | ✅ Yes     | Fully hoisted — can call before it's written     |
| Function Expression (`const fn = function(){}`) | ⚠️ Partial | Variable hoisted but in TDZ — cannot call before |
| Arrow Function (`const fn = () => {}`)          | ⚠️ Partial | Same as function expression                      |

```js
// Function declaration — hoisting works:
greet() // ✅ "Hello"

function greet() {
  console.log('Hello')
}

// Function expression — hoisting does NOT work:
greet2() // ❌ ReferenceError

const greet2 = function () {
  console.log('Hello')
}
```

---

## 10. Arrays

An **array** stores **multiple values** in a single variable, in an ordered list.

```js
const fruits = ['apple', 'banana', 'mango']
//               index 0   index 1   index 2
```

> Arrays in JS can hold **mixed types**: `[1, "hello", true, null, {name: "Mohammad Abdul"}]`

---

### 10.1 Creating & Accessing Arrays

```js
// Create:
const arr = [10, 20, 30, 40, 50]
const arr2 = new Array(1, 2, 3) // alternative (rarely used)

// Access by index (starts at 0):
arr[0] // 10 (first element)
arr[2] // 30 (third element)
arr[4] // 50 (last element)
arr[9] // undefined (doesn't exist)

// Modify:
arr[2] = 99 // arr is now [10, 20, 99, 40, 50]

// Length:
arr.length // 5
```

---

### 10.2 Array Methods — Mutating

These **change the original array**.

| Method                           | What it does              | Example                  |
| -------------------------------- | ------------------------- | ------------------------ |
| `push(val)`                      | Add to END                | `arr.push(6)`            |
| `pop()`                          | Remove from END           | `arr.pop()`              |
| `unshift(val)`                   | Add to START              | `arr.unshift(0)`         |
| `shift()`                        | Remove from START         | `arr.shift()`            |
| `splice(start, count, ...items)` | Remove/insert at position | `arr.splice(1, 2)`       |
| `reverse()`                      | Reverse in place          | `arr.reverse()`          |
| `sort(compareFn)`                | Sort in place             | `arr.sort((a,b) => a-b)` |

```js
const arr = [1, 2, 3, 4, 5]

arr.push(6) // [1, 2, 3, 4, 5, 6]
arr.pop() // [1, 2, 3, 4, 5]
arr.unshift(0) // [0, 1, 2, 3, 4, 5]
arr.shift() // [1, 2, 3, 4, 5]

// splice(startIndex, deleteCount, ...itemsToInsert)
arr.splice(1, 2) // removes 2 and 3 → [1, 4, 5]
arr.splice(1, 0, 99, 100) // inserts at index 1, removes 0 → [1, 99, 100, 4, 5]

// Sort — ALWAYS provide compare function for numbers!
;[3, 1, 4, 1, 5].sort((a, b) => a - b) // [1, 1, 3, 4, 5] ascending
;[3, 1, 4, 1, 5].sort((a, b) => b - a) // [5, 4, 3, 1, 1] descending
// WARNING: [10, 2, 20].sort() → [10, 20, 2] (wrong! treats as strings)
```

---

### 10.3 Array Methods — Non-Mutating

These **return a new array** and leave the original unchanged.

| Method              | What it does                             |
| ------------------- | ---------------------------------------- |
| `slice(start, end)` | Copy portion of array (end not included) |
| `concat(arr2)`      | Merge arrays                             |
| `flat()`            | Flatten nested arrays                    |

```js
const arr = [1, 2, 3, 4, 5]

arr.slice(1, 3) // [2, 3] — original unchanged
arr.slice(2) // [3, 4, 5]
;[1, 2].concat([3, 4]) // [1, 2, 3, 4]
```

---

### 10.4 Iteration Methods

All these accept a **callback function** that runs for each element.

#### `forEach` — Run code for each element (no new array)

```js
const numbers = [1, 2, 3, 4]

numbers.forEach((val) => {
  console.log(val * 2) // 2, 4, 6, 8
})
// Returns undefined — does not create a new array
```

#### `map` — Transform each element into a new array

```js
const numbers = [1, 2, 3, 4]
const squared = numbers.map((val) => val * val)
// squared = [1, 4, 9, 16], numbers unchanged

// map always returns a new array of the SAME LENGTH
```

#### `filter` — Keep only elements that pass a test

```js
const numbers = [1, 2, 3, 4, 5, 6, 7, 8]
const evens = numbers.filter((val) => val % 2 === 0)
// evens = [2, 4, 6, 8]

// The callback must return true (keep) or false (remove)
```

#### `reduce` — Combine all elements into a single value

```js
const numbers = [1, 2, 3, 4, 5]

const sum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue
}, 0) // 0 is the initial value of accumulator

// sum = 15
```

How reduce works step by step:

```
Initial: acc = 0
Step 1: acc = 0 + 1 = 1
Step 2: acc = 1 + 2 = 3
Step 3: acc = 3 + 3 = 6
Step 4: acc = 6 + 4 = 10
Step 5: acc = 10 + 5 = 15
Final: 15
```

#### `find` — Get the first element matching a condition

```js
const users = [
  { id: 1, name: 'Mohammad Abdul' },
  { id: 2, name: 'Hamid' },
]
const user = users.find((u) => u.id === 1)
// user = {id: 1, name: "Mohammad Abdul"} — first match only
```

#### `some` — Returns true if ANY element passes the test

```js
const scores = [45, 62, 78, 92, 55]
const anyPassed = scores.some((s) => s >= 90)
// true — at least one score is >= 90
```

#### `every` — Returns true only if ALL elements pass the test

```js
const numbers = [2, 4, 6, 8]
const allEven = numbers.every((n) => n % 2 === 0)
// true — all are even
```

#### Summary: forEach vs map vs filter vs reduce

| Method    | Returns                      | Use when...                                  |
| --------- | ---------------------------- | -------------------------------------------- |
| `forEach` | `undefined`                  | You just want to DO something for each item  |
| `map`     | New array (same length)      | You want to TRANSFORM each item              |
| `filter`  | New array (shorter or equal) | You want to KEEP some items, remove others   |
| `reduce`  | Single value                 | You want to COMBINE all items into one value |

---

### 10.5 Destructuring & Spread

#### Array Destructuring

```js
const fruits = ['apple', 'banana', 'mango', 'grape']

// Old way:
const first = fruits[0]
const second = fruits[1]

// Destructuring:
const [first, second] = fruits
// first = "apple", second = "banana"

// Skip elements:
const [a, , c] = fruits // a = "apple", c = "mango"

// Rest:
const [head, ...rest] = fruits // head = "apple", rest = ["banana", "mango", "grape"]
```

#### Spread Operator

```js
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

// Merge arrays:
const merged = [...arr1, ...arr2] // [1, 2, 3, 4, 5, 6]

// Copy array (proper, not by reference):
const copy = [...arr1] // [1, 2, 3] — new array

// Add elements:
const withFirst = [0, ...arr1] // [0, 1, 2, 3]
```

---

## 11. Objects

An **object** stores data about a **single entity** as key-value pairs.

```js
// Use arrays for: many similar items (list of users, list of scores)
// Use objects for: one entity with multiple properties (a single user, a single product)
```

---

### 11.1 Creating & Accessing Objects

```js
const person = {
  name: 'Mohammad Abdul', // string value
  age: 26, // number value
  isStudent: false, // boolean value
  hobbies: ['coding', 'reading'], // array value
  address: { city: 'Bhopal' }, // nested object
}
```

#### Dot Notation (most common)

```js
person.name // "Mohammad Abdul"
person.age // 26
```

#### Bracket Notation (use when key has special characters or is dynamic)

```js
person['name'] // "Mohammad Abdul"

// Use bracket notation for:
// 1. Keys with hyphens or spaces:
obj['first-name']

// 2. Dynamic keys (from a variable):
const key = 'age'
person[key] // 26 — uses the VALUE of key, not the word "key"
// person.key would look for property literally named "key" — wrong!
```

#### Add & Modify Properties

```js
person.email = 'Mohammad Abdul@email.com' // add new property
person.age = 27 // modify existing property
delete person.hobbies // remove property
```

---

### 11.2 Nested Objects & Deep Access

```js
const user = {
  name: 'Mohammad Abdul',
  address: {
    city: 'Bhopal',
    location: {
      lat: 23.2,
      lng: 77.4,
    },
  },
}

// Deep access:
user.address.city // "Bhopal"
user.address.location.lat // 23.2
```

---

### 11.3 Object Destructuring

```js
const person = { name: 'Mohammad Abdul', age: 26, city: 'Bhopal' }

// Extract into variables:
const { name, age } = person
// name = "Mohammad Abdul", age = 26

// Rename while destructuring:
const { name: fullName } = person
// fullName = "Mohammad Abdul"

// Default value:
const { salary = 50000 } = person
// salary = 50000 (person has no salary property)

// Nested destructuring:
const {
  address: { city },
} = user
// city = "Bhopal"
```

---

### 11.4 Looping Objects

#### `for...in` Loop

```js
const obj = { name: 'Mohammad Abdul', age: 26, city: 'Bhopal' }

for (let key in obj) {
  console.log(key, obj[key]) // must use bracket notation for dynamic key
}
// name Mohammad Abdul
// age 26
// city Bhopal
```

#### `Object.keys()` — Array of keys

```js
Object.keys(obj) // ["name", "age", "city"]
```

#### `Object.values()` — Array of values

```js
Object.values(obj) // ["Mohammad Abdul", 26, "Bhopal"]
```

#### `Object.entries()` — Array of [key, value] pairs

```js
Object.entries(obj)
// [["name", "Mohammad Abdul"], ["age", 26], ["city", "Bhopal"]]

// Loop with entries:
Object.entries(obj).forEach(([key, value]) => {
  console.log(`${key}: ${value}`)
})
```

---

### 11.5 Copying Objects

#### Shallow Copy (spread) — Works for flat objects

```js
const obj1 = { name: 'Mohammad Abdul', age: 26 }
const obj2 = { ...obj1 } // spread operator
const obj3 = Object.assign({}, obj1) // alternative

obj2.name = 'Hamid'
console.log(obj1.name) // "Mohammad Abdul" — not affected ✅
```

#### Shallow Copy Limitation — Nested objects still share reference!

```js
const obj1 = { name: 'Mohammad Abdul', scores: { math: 90 } }
const obj2 = { ...obj1 }

obj2.scores.math = 50
console.log(obj1.scores.math) // 50 — AFFECTED! ❌
// scores is a reference type, spread only copies the reference
```

#### Deep Clone — For nested objects

```js
const obj1 = { name: 'Mohammad Abdul', scores: { math: 90 } }
const obj2 = JSON.parse(JSON.stringify(obj1))

obj2.scores.math = 50
console.log(obj1.scores.math) // 90 — NOT affected ✅
```

> **Note:** `JSON.parse(JSON.stringify())` doesn't work with functions, `undefined`, or circular references. For those, use libraries like `lodash.cloneDeep`.

---

### 11.6 Optional Chaining

Safely access deeply nested properties that might not exist.

```js
const user = { profile: { name: 'Mohammad Abdul' } }

// Without optional chaining — throws error if address is undefined:
user.address.city // ❌ TypeError: Cannot read properties of undefined

// With optional chaining — returns undefined instead of throwing:
user?.address?.city // undefined ✅ — no error
```

---

### 11.7 Computed Properties

Dynamically set property names using variables:

```js
const role = 'admin'

const user = {
  name: 'Mohammad Abdul',
  [role]: true, // computed property — key is the VALUE of role
}

// user = { name: "Mohammad Abdul", admin: true }
```

---

## 12. 🎯 Interview Questions — Complete Bank

### Section A — Variables & Scope

**Q1. What is the difference between `var`, `let`, and `const`?**

| Feature                | `var`                | `let`     | `const`   |
| ---------------------- | -------------------- | --------- | --------- |
| Scope                  | Function             | Block     | Block     |
| Hoisting               | Yes (as `undefined`) | Yes (TDZ) | Yes (TDZ) |
| Re-declare             | ✅                   | ❌        | ❌        |
| Re-assign              | ✅                   | ✅        | ❌        |
| Global object property | ✅                   | ❌        | ❌        |

**Q2. What is Hoisting? Give an example.**

Hoisting is JavaScript's behavior of moving declarations to the top of their scope before execution. `var` declarations are hoisted and initialized as `undefined`. `let`/`const` are hoisted but placed in the Temporal Dead Zone.

```js
console.log(x) // undefined (not an error)
var x = 5

console.log(y) // ReferenceError (TDZ)
let y = 5
```

**Q3. What is the Temporal Dead Zone (TDZ)?**

The TDZ is the period between when a `let`/`const` variable's declaration is hoisted to the top of its scope and when its initialization line is reached in code execution. Accessing the variable in this period throws a `ReferenceError: Cannot access 'x' before initialization`.

**Q4. Why does `const` allow modifying object properties but not re-assignment?**

`const` prevents the **binding** (the variable itself) from being re-assigned. But the object it points to can still be mutated because you're not changing what the variable points to — you're changing what's inside it.

```js
const obj = { name: 'Mohammad Abdul' }
obj.name = 'Hamid' // ✅ mutating the object — allowed
obj = {} // ❌ re-assigning the variable — not allowed
```

**Q5. What is the difference between function scope and block scope?**

- **Function scope:** Variable is accessible anywhere inside the function where it's declared. `var` is function-scoped.
- **Block scope:** Variable is accessible only within the `{}` block where it's declared. `let` and `const` are block-scoped.

```js
function test() {
  if (true) {
    var a = 1 // function-scoped — accessible outside the if
    let b = 2 // block-scoped — only inside the if
  }
  console.log(a) // 1 ✅
  console.log(b) // ReferenceError ❌
}
```

---

### Section B — Data Types

**Q6. What are the primitive data types in JavaScript?**

String, Number, Boolean, null, undefined, Symbol, BigInt — 7 in total.

**Q7. What is the difference between `null` and `undefined`?**

- `undefined`: Variable declared but no value assigned. JavaScript sets this automatically.
- `null`: Intentionally set by the developer to indicate "empty" or "no value yet."

```js
let a // undefined — JS assigned this
let b = null // null — developer intentionally set this
```

**Q8. Why does `typeof null` return `"object"`?**

It's a long-standing **bug** in JavaScript from its early days (1995). The original implementation stored types in bits, and null's bit pattern matched the object pattern. It was never fixed to maintain backward compatibility.

**Q9. What is the difference between Primitive and Reference types? Explain with an example.**

- **Primitive** (string, number, boolean, etc.): Copied by value. Each variable has its own independent copy.
- **Reference** (arrays, objects, functions): Copied by reference. Multiple variables can point to the same data in memory.

```js
// Primitive — copy by value:
let a = 10
let b = a
b = 20
console.log(a) // 10 — unaffected

// Reference — copy by reference:
let arr1 = [1, 2, 3]
let arr2 = arr1
arr2.push(4)
console.log(arr1) // [1, 2, 3, 4] — AFFECTED!
```

**Q10. What is `NaN` and what is its type?**

`NaN` stands for "Not a Number." It's the result of a failed numeric operation (e.g., `"hello" * 2`). Its `typeof` is `"number"` — which is counterintuitive but intentional: it represents a failed attempt at a numeric result.

```js
typeof NaN // "number"
NaN === NaN // false — NaN is not equal to itself!
isNaN(NaN) // true — use this to check
Number.isNaN(NaN) // true — more precise version
```

**Q11. What is type coercion? Give examples.**

Type coercion is JavaScript's automatic conversion of one type to another.

```js
'5' + 1 // "51" — number coerced to string (+ prefers string)
'5' - 1 // 4    — string coerced to number (- forces math)
true + 1 // 2    — true coerced to 1
false + 0 // 0    — false coerced to 0
null + 1 // 1    — null coerced to 0
```

**Q12. What is `==` vs `===`?**

- `==` (loose equality): Compares values after type coercion. `"5" == 5` → `true`
- `===` (strict equality): Compares values AND types. `"5" === 5` → `false`

Always use `===` in production code to avoid unexpected behavior.

---

### Section C — Functions

**Q13. What is the difference between function declaration and function expression?**

```js
// Declaration — hoisted fully, can call before it's defined
function greet() {
  return 'Hello'
}

// Expression — NOT hoisted, must define before calling
const greet = function () {
  return 'Hello'
}

// Arrow function expression — also not hoisted
const greet = () => 'Hello'
```

**Q14. What are arrow functions and how do they differ from regular functions?**

Arrow functions are a shorter syntax for function expressions (ES6+). Key differences:

1. Shorter syntax
2. No own `this` binding (inherits from surrounding scope)
3. Cannot be used as constructors
4. No `arguments` object

```js
// Regular:
const add = function (a, b) {
  return a + b
}
// Arrow:
const add = (a, b) => a + b
```

**Q15. What is a closure? Explain with example.**

A closure is when an inner function retains access to the outer function's variables, even after the outer function has returned.

```js
function makeCounter() {
  let count = 0 // this variable is "closed over"
  return function () {
    count++
    return count
  }
}

const counter = makeCounter()
counter() // 1
counter() // 2
counter() // 3
// count persists in memory because the inner function holds a reference to it
```

**Q16. What is a Higher-Order Function? Name some built-in examples.**

A function that either takes a function as an argument or returns a function.

Built-in examples: `map`, `filter`, `reduce`, `forEach`, `sort`, `find`, `some`, `every`

```js
// map is a HOF — takes a function as argument:
;[1, 2, 3].map((n) => n * 2) // [2, 4, 6]
```

**Q17. What is the difference between a pure and impure function?**

- **Pure:** Same inputs → same output. No side effects (doesn't modify external state).
- **Impure:** May produce different outputs for same inputs, or modifies something outside itself.

```js
// Pure:
const add = (a, b) => a + b

// Impure:
let total = 0
const addToTotal = (n) => {
  total += n
} // modifies external state
```

**Q18. What is an IIFE and why is it used?**

An Immediately Invoked Function Expression runs as soon as it's defined. Used to:

- Create private scope (variables inside aren't accessible outside)
- Avoid polluting the global scope

```js
;(function () {
  const secret = 'private'
  // secret is not accessible outside
})()
```

**Q19. What are first-class functions?**

In JavaScript, functions are "first-class citizens" — they can be treated like any other value: stored in variables, passed as arguments, and returned from functions. This enables patterns like HOFs, callbacks, and closures.

**Q20. What is the difference between `rest` and `spread` operator?**

Both use `...` syntax but in different contexts:

- **Rest** (`...` in function parameters): Collects remaining arguments into an array
- **Spread** (`...` in array/object literals): Expands an iterable into individual elements

```js
// Rest:
function log(first, ...rest) {
  console.log(rest)
}
log(1, 2, 3, 4) // rest = [2, 3, 4]

// Spread:
const arr = [1, 2, 3]
const copy = [...arr] // expands arr elements
```

---

### Section D — Arrays

**Q21. What is the difference between `map`, `filter`, and `reduce`?**

| Method   | Returns                   | Purpose                          |
| -------- | ------------------------- | -------------------------------- |
| `map`    | New array (same length)   | Transform each element           |
| `filter` | New array (shorter/equal) | Keep elements matching condition |
| `reduce` | Single value              | Combine all elements into one    |

```js
const nums = [1, 2, 3, 4, 5]

nums.map((n) => n * 2) // [2, 4, 6, 8, 10]
nums.filter((n) => n % 2 === 0) // [2, 4]
nums.reduce((acc, n) => acc + n, 0) // 15
```

**Q22. What is the difference between `splice` and `slice`?**

- `splice(start, count, ...items)`: **Mutates** the original array — removes/inserts elements in place
- `slice(start, end)`: **Does not mutate** — returns a new array with selected elements

```js
const arr = [1, 2, 3, 4, 5]

arr.slice(1, 3) // [2, 3] — original unchanged
arr.splice(1, 2) // removes [2, 3], arr is now [1, 4, 5]
```

**Q23. How do you remove duplicates from an array?**

```js
const arr = [1, 2, 2, 3, 3, 4]
const unique = [...new Set(arr)] // [1, 2, 3, 4]
```

**Q24. How do you create a copy of an array without reference issues?**

For flat arrays:

```js
const copy = [...original] // spread
const copy2 = original.slice() // slice
```

For nested arrays (deep copy):

```js
const deep = JSON.parse(JSON.stringify(original))
```

**Q25. What is the difference between `find` and `filter`?**

- `find`: Returns the **first matching element** (a single value or `undefined`)
- `filter`: Returns **all matching elements** as a new array (possibly empty)

```js
const users = [{ id: 1 }, { id: 2 }, { id: 1 }]
users.find((u) => u.id === 1) // {id: 1} — first match
users.filter((u) => u.id === 1) // [{id: 1}, {id: 1}] — all matches
```

**Q26. Why is `.sort()` without a compare function wrong for numbers?**

Without a compare function, `sort()` converts elements to strings and sorts alphabetically:

```js
;[10, 2, 20, 1].sort() // [1, 10, 2, 20] — WRONG
;[10, 2, 20, 1].sort((a, b) => a - b) // [1, 2, 10, 20] — correct
```

---

### Section E — Objects

**Q27. What is the difference between dot notation and bracket notation?**

- **Dot notation** (`obj.key`): Simple, readable. Key must be a valid identifier (no hyphens/spaces).
- **Bracket notation** (`obj["key"]` or `obj[variable]`): Needed when key has special characters or is stored in a variable.

```js
const key = 'name'
obj.key // looks for property literally named "key"
obj[key] // looks for property named by the VALUE of key → "name"
```

**Q28. What is object destructuring? Give an example.**

Destructuring extracts values from objects into named variables:

```js
const { name, age } = person // basic
const { name: fullName } = person // rename
const { salary = 50000 } = person // default value
const {
  address: { city },
} = person // nested
```

**Q29. What is Optional Chaining (`?.`) and when do you use it?**

Optional chaining safely accesses nested object properties. If any part of the chain is `null` or `undefined`, it returns `undefined` instead of throwing a `TypeError`.

```js
const user = null
user?.address?.city // undefined (no error)

// Without ?.:
user.address.city // ❌ TypeError: Cannot read properties of null
```

Use it when a property might not always exist (e.g., API response data).

**Q30. Explain shallow copy vs deep copy in objects.**

- **Shallow copy** (`{...obj}` or `Object.assign`): Copies top-level properties. Nested objects still share the same reference.
- **Deep copy** (`JSON.parse(JSON.stringify(obj))`): Recursively copies all levels. Nested objects get their own copies.

**Q31. What are computed property names?**

Computed properties let you use an expression (like a variable) as a property name:

```js
const propName = 'score'
const obj = {
  [propName]: 100, // property name is "score"
}
// { score: 100 }
```

**Q32. What is the difference between `Object.keys()`, `Object.values()`, and `Object.entries()`?**

```js
const obj = { a: 1, b: 2, c: 3 }
Object.keys(obj) // ["a", "b", "c"]
Object.values(obj) // [1, 2, 3]
Object.entries(obj) // [["a", 1], ["b", 2], ["c", 3]]
```

---

### Section F — Advanced / Tricky Questions

**Q33. What will be the output?**

```js
console.log(typeof null) // ?
console.log(typeof undefined) // ?
console.log(null == undefined) // ?
console.log(null === undefined) // ?
```

**Answers:** `"object"`, `"undefined"`, `true`, `false`

**Q34. What is the output of this closure example?**

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
```

**Answer:** `3, 3, 3` — because `var` is function-scoped, all callbacks share the same `i` which is `3` after the loop.

**Fix with `let`:**

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
// 0, 1, 2 — let creates a new binding for each iteration
```

**Q35. What is the difference between `==` and `===` for these cases?**

```js
0 == false // true  (false → 0)
0 === false // false (different types)
'' == false // true  ("" → 0, false → 0)
'' === false // false
null == 0 // false (null only loosely equals undefined)
null == undefined // true (special case)
```

**Q36. Explain the concept of function currying.**

Currying transforms a function with multiple arguments into a sequence of functions each taking a single argument.

```js
// Normal:
const add = (a, b) => a + b
add(2, 3) // 5

// Curried:
const add = (a) => (b) => a + b
add(2)(3) // 5

// Useful for partial application:
const add5 = add(5)
add5(3) // 8
add5(10) // 15
```

**Q37. What is the difference between `forEach` and `map`?**

- `forEach`: Executes a callback for each element, returns `undefined`. Used for side effects.
- `map`: Creates and returns a new array with the results of calling a callback for each element.

```js
const result1 = [1, 2, 3].forEach((n) => n * 2) // undefined
const result2 = [1, 2, 3].map((n) => n * 2) // [2, 4, 6]
```

**Q38. Can you explain the event loop in one sentence (conceptual)?**

The event loop allows JavaScript (single-threaded) to handle asynchronous operations by putting callback functions in a queue and executing them one at a time after the current synchronous code completes.

**Q39. What is the `this` keyword?**

`this` refers to the object that is currently executing the function. Its value depends on how the function is called:

- In a regular function: `this` is the calling object
- In an arrow function: `this` is lexically inherited from the enclosing scope
- In global scope: `this` is `window` (browser)

**Q40. What is memoization?**

Memoization is an optimization technique where function results are cached so that repeated calls with the same arguments don't recompute — they return the cached result.

```js
function memoize(fn) {
  const cache = {}
  return function (n) {
    if (cache[n] !== undefined) return cache[n]
    cache[n] = fn(n)
    return cache[n]
  }
}
```

---

_Notes compiled from Sheryians Coding School — JavaScript Learn Everything_
_Topics: Variables → Data Types → Operators → Control Flow → Loops → Functions → Arrays → Objects_
