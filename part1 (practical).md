# JavaScript — Complete Course Notes (Part 1)

### Comprehensive Theory + Practical + Interview Q&A

> Based on Sheryians Coding School — JavaScript Learn Everything Series

---

## Table of Contents

1. [History of JavaScript](#1-history-of-javascript)
2. [Setup & Prerequisites](#2-setup--prerequisites)
3. [Keywords vs Words](#3-keywords-vs-words)
4. [Variables & Declarations](#4-variables--declarations)
5. [Scope — Global, Block, Function](#5-scope--global-block-function)
6. [Hoisting & Temporal Dead Zone](#6-hoisting--temporal-dead-zone)
7. [Data Types & Type System](#7-data-types--type-system)
8. [Operators](#8-operators)
9. [Control Flow — if / else / switch](#9-control-flow--if--else--switch)
10. [Loops](#10-loops)
11. [Functions](#11-functions)
12. [Arrays](#12-arrays)
13. [Objects](#13-objects)
14. [Interview Questions & Answers](#14-interview-questions--answers)
15. [Practice Tasks](#15-practice-tasks)

---

## 1. History of JavaScript

### The Origin Story

JavaScript was created by **Brendan Eich** while working at **Netscape** (a browser company). The language was originally called **Mocha**, then renamed to **LiveScript**, and finally to **JavaScript** — a marketing decision to ride the popularity wave of **Java** (though the two languages have nothing to do with each other).

> JavaScript is a **scripting language**, not a programming language in the traditional sense. The difference lies in how they execute and interact with the environment.

### ECMAScript (ES)

The web industry needed a single standardized language across all browsers. A community called **ECMA (European Computer Manufacturers Association)** took ownership of JavaScript and created the standard known as **ECMAScript**.

| Version    | Key Change                                                                    |
| ---------- | ----------------------------------------------------------------------------- |
| ES5        | Old JavaScript — uses `var`, has many quirks                                  |
| ES6 (2015) | Modern JavaScript — introduced `let`, `const`, arrow functions, classes, etc. |
| ES7+       | Yearly incremental updates                                                    |

- When you read `var` → you are reading **ES5** JavaScript.
- When you read `let` / `const` → you are reading **ES6+** JavaScript.

---

## 2. Setup & Prerequisites

### Required Tools

- **VS Code** (Visual Studio Code) — code editor
- **Live Server** extension for VS Code — to run HTML in browser automatically

### Project Structure

```
my-project/
├── index.html
└── script.js
```

### Linking JavaScript to HTML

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

> Always place `<script>` at the **bottom** of `<body>` so the HTML loads first.

### How Code Runs

1. You write code in `script.js`
2. HTML loads in browser via Live Server
3. Browser's **JavaScript engine** reads and executes the script
4. Results appear in the **Console** (DevTools → F12 → Console tab)

---

## 3. Keywords vs Words

### What is a Word?

Any identifier you create that has no built-in meaning in JavaScript.

```js
let harsh = 'hello' // 'harsh' is a word (user-defined)
let shyam = 'world' // 'shyam' is a word
```

### What is a Keyword?

A **keyword** is a special reserved word that has a predefined meaning in JavaScript. You cannot use keywords as variable names.

```js
let    // keyword — used to declare a variable
const  // keyword — used to declare a constant
var    // keyword — old way to declare a variable
if     // keyword — conditional statement
else   // keyword — alternative branch
for    // keyword — loop
function // keyword — declares a function
return   // keyword — exits a function with a value
```

### Rules for Naming Variables

- Cannot start with a number (`1name` ❌)
- Cannot use special characters except `_` and `$`
- Cannot use reserved keywords (`let`, `if`, etc.)
- Case-sensitive (`name` ≠ `Name`)

---

## 4. Variables & Declarations

### What is a Variable?

A variable is a **named container** used to store data during a program's lifecycle.

**Real-world analogy:** An ATM remembers who you are (your account) throughout your transaction. That memory = variable.

---

### Three Ways to Declare Variables

#### `var` — Old (ES5) — Avoid

```js
var name = 'Harsh'
var age = 26
```

#### `let` — Modern (ES6) — Preferred for changeable values

```js
let score = 0
score = 10 // allowed — value can change
```

#### `const` — Modern (ES6) — For values that never change

```js
const PI = 3.14
// PI = 3;  // ❌ Error — cannot reassign a constant
```

---

### Declaration vs Initialization

| Term               | Meaning                                 | Example       |
| ------------------ | --------------------------------------- | ------------- |
| **Declaration**    | Creating a variable without a value     | `let a;`      |
| **Initialization** | Giving the variable its **first** value | `let a = 12;` |
| **Reassignment**   | Changing an existing variable's value   | `a = 20;`     |

```js
let a // Declaration only → value is undefined
let b = 5 // Declaration + Initialization
b = 10 // Reassignment
```

---

### Problems with `var`

```js
// Problem 1: Gets attached to the global window object
var x = 10
console.log(window.x) // 10 — bad practice

// Problem 2: Function-scoped, not block-scoped
if (true) {
  var leaked = 'I am outside!'
}
console.log(leaked) // "I am outside!" — leaks out of block

// Problem 3: Can be re-declared — no error!
var a = 5
var a = 10 // No error — dangerous
```

### Why `let` is Better

```js
// let is block-scoped
if (true) {
  let blockVar = 'I stay inside!'
}
// console.log(blockVar); // ❌ ReferenceError

// let cannot be re-declared
let b = 5
// let b = 10; // ❌ SyntaxError: Identifier 'b' has already been declared
```

### When to use `const` vs `let`

```js
// Use const when value will NOT change
const TAX_RATE = 0.18
const GRAVITY = 9.8

// Use let when value WILL change
let userScore = 0
userScore += 10

// const with objects — properties CAN change, reference cannot
const user = { name: 'Harsh' }
user.name = 'Sharma' // ✅ allowed — modifying property
// user = {};           // ❌ not allowed — reassigning reference
```

---

## 5. Scope — Global, Block, Function

### What is Scope?

Scope defines **where** a variable can be accessed in your code.

---

### Global Scope

Variables declared **outside** any block or function — accessible everywhere.

```js
let globalVar = 'I am global'

function greet() {
  console.log(globalVar) // ✅ accessible
}
greet()
console.log(globalVar) // ✅ accessible
```

---

### Block Scope

Variables declared inside `{}` curly braces — accessible only within that block.

```js
{
  let blockVar = 'I am block-scoped'
  console.log(blockVar) // ✅
}
// console.log(blockVar); // ❌ ReferenceError

// if, for, while all create blocks
if (true) {
  let x = 10
  console.log(x) // ✅
}
// console.log(x); // ❌ Error
```

> `let` and `const` are **block-scoped**.
> `var` is **NOT** block-scoped — it ignores `{}` (except function blocks).

---

### Function Scope

Variables declared inside a function — accessible only within that function.

```js
function myFunc() {
  let funcVar = 'I live inside the function'
  console.log(funcVar) // ✅
}
myFunc()
// console.log(funcVar); // ❌ ReferenceError
```

> `var` is function-scoped: it respects function boundaries but **ignores** all other `{}` blocks.

### Scope Summary Table

| Keyword | Global Scope | Block Scope  | Function Scope |
| ------- | ------------ | ------------ | -------------- |
| `var`   | ✅           | ❌ (ignores) | ✅             |
| `let`   | ✅           | ✅           | ✅             |
| `const` | ✅           | ✅           | ✅             |

---

## 6. Hoisting & Temporal Dead Zone

### What is Hoisting?

Hoisting is JavaScript's behavior of **moving declarations to the top** of their scope before code executes. Only the **declaration** is hoisted — not the initialization.

```js
console.log(a) // undefined (not an error!)
var a = 5

// Behind the scenes, JS processes it as:
var a // declaration hoisted to top
console.log(a) // undefined
a = 5 // initialization stays in place
```

---

### Hoisting with `let` and `const`

`let` and `const` are also hoisted, BUT they are placed in the **Temporal Dead Zone (TDZ)** — they exist but cannot be accessed.

```js
console.log(b) // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 10
```

---

### Temporal Dead Zone (TDZ)

The **TDZ** is the region of code between the start of the block and the point where the variable is initialized. Accessing a `let` or `const` variable in its TDZ throws a `ReferenceError`.

```js
// TDZ starts here ↓
console.log(x) // ❌ TDZ — ReferenceError
console.log(y) // ❌ TDZ — ReferenceError
let x = 5 // TDZ ends for x here
const y = 10 // TDZ ends for y here
```

**Visual explanation:**

```
Line 1: [TDZ for x] ← cannot access x
Line 2: [TDZ for x] ← cannot access x
Line 3: let x = 5;  ← x is now initialized, TDZ over
```

---

### Hoisting Comparison Table

| Keyword | Hoisted? | Initial Value in TDZ | Can Access Before Init? |
| ------- | -------- | -------------------- | ----------------------- |
| `var`   | ✅       | `undefined`          | ✅ (gets undefined)     |
| `let`   | ✅       | In TDZ               | ❌ ReferenceError       |
| `const` | ✅       | In TDZ               | ❌ ReferenceError       |

---

## 7. Data Types & Type System

### Two Categories of Data Types

```
Data Types
├── Primitive (no brackets, copied by value)
│   ├── String
│   ├── Number
│   ├── Boolean
│   ├── null
│   ├── undefined
│   ├── Symbol
│   └── BigInt
│
└── Reference (has brackets, copied by reference)
    ├── Array       [ ]
    ├── Object      { }
    └── Function    ( ) { }
```

---

### Primitive Data Types

#### String

Text data wrapped in quotes.

```js
let name1 = 'Harsh' // single quotes
let name2 = 'Sharma' // double quotes
let greeting = `Hello ${name1}` // template literal (backtick)

console.log(typeof name1) // "string"
```

#### Number

Both integers and decimals are of type `number`.

```js
let age = 26 // integer
let price = 99.99 // float
let neg = -5

console.log(typeof age) // "number"
```

#### Boolean

Only two possible values: `true` or `false`.

```js
let isLoggedIn = true
let isAdmin = false

console.log(typeof isLoggedIn) // "boolean"
```

#### null

Intentionally assigned empty value — you **explicitly** set it.

```js
let selectedUser = null // no user selected yet

// Later:
selectedUser = { name: 'Harsh' } // now a user is selected
```

#### undefined

Default value when a variable is declared but not initialized — set by **JavaScript engine**.

```js
let x
console.log(x) // undefined
console.log(typeof x) // "undefined"
```

#### Difference: `null` vs `undefined`

|          | `null`                               | `undefined`                       |
| -------- | ------------------------------------ | --------------------------------- |
| Set by   | Developer (intentionally)            | JavaScript engine (automatically) |
| Meaning  | "No value right now, will set later" | "Never given a value"             |
| `typeof` | `"object"` ← (famous bug!)           | `"undefined"`                     |

```js
let a = null
let b
console.log(typeof a) // "object" ← quirk of JS
console.log(typeof b) // "undefined"
```

---

#### Symbol

Creates a **unique** and **immutable** identifier. Used to avoid property name collisions in objects (especially in libraries).

```js
const id1 = Symbol('id')
const id2 = Symbol('id')

console.log(id1 === id2) // false — always unique!

const user = { name: 'Harsh' }
user[id1] = 'unique-id-001' // safe — won't overwrite 'name'
```

#### BigInt

For integers larger than `Number.MAX_SAFE_INTEGER` (2^53 - 1).

```js
console.log(Number.MAX_SAFE_INTEGER) // 9007199254740991

const bigNum = 9007199254740999n // append 'n'
const result = bigNum + 3n // must add BigInt to BigInt
console.log(result)
```

---

### Reference Data Types

Reference types are stored in **heap memory**. Variables hold a **reference (address)** to the data, not the data itself.

#### Array

```js
let marks = [10, 40, 52, 37, 92]
console.log(marks[0]) // 10 (index starts at 0)
```

#### Object

```js
let user = { name: 'Harsh', age: 26 }
```

#### Function

```js
function greet() {
  return 'Hello'
}
```

---

### Primitive vs Reference — The Copy Problem

#### Primitives are copied by VALUE (safe)

```js
let a = 10
let b = a // b gets its OWN copy of 10
b = 20
console.log(a) // 10 — unchanged ✅
console.log(b) // 20
```

#### References are copied by REFERENCE (dangerous)

```js
let arr1 = [1, 2, 3]
let arr2 = arr1 // arr2 points to SAME array

arr2.pop() // removes from arr2...
console.log(arr1) // [1, 2] — arr1 is ALSO affected! ❌
console.log(arr2) // [1, 2]
```

**Fix — use spread operator for shallow copy:**

```js
let arr2 = [...arr1] // real copy
arr2.pop()
console.log(arr1) // [1, 2, 3] ✅ — unchanged
```

---

### Dynamic Typing

JavaScript is **dynamically typed** — a variable's type can change at runtime.

```js
let x = 42 // number
x = 'hello' // now string — no error
x = true // now boolean — no error
x = [1, 2, 3] // now array — no error
```

Statically typed languages (Java, C++) would throw an error at compile time.

---

### `typeof` Operator

```js
console.log(typeof 42) // "number"
console.log(typeof 'hello') // "string"
console.log(typeof true) // "boolean"
console.log(typeof undefined) // "undefined"
console.log(typeof null) // "object"   ← famous bug
console.log(typeof [1, 2, 3]) // "object"   ← arrays are objects
console.log(typeof function () {}) // "function"
console.log(typeof Symbol()) // "symbol"
console.log(typeof NaN) // "number"   ← NaN is a failed number
```

---

### Truthy & Falsy Values

In JavaScript, every value has an inherent boolean nature.

**Falsy values** (only 7):

```js
false
0
;('') // empty string
null
undefined
NaN
document.all // legacy
```

**Everything else is Truthy:**

```js
;(1, -1, 'hello', [], {}, function () {}, '0', 'false')
```

**Quick check using `!!`:**

```js
console.log(!!0) // false
console.log(!!'') // false
console.log(!!null) // false
console.log(!!undefined) // false
console.log(!!NaN) // false
console.log(!!1) // true
console.log(!!'hello') // true
console.log(!![]) // true  ← empty array is TRUTHY!
console.log(!!{}) // true  ← empty object is TRUTHY!
```

---

### Type Coercion

JavaScript **automatically converts** types when needed — this is called implicit type coercion.

```js
// String + Number = String concatenation (+ prefers strings)
'5' + 1 // "51"
'5' + 1 + 2 // "512"  (left to right)
1 + 2 + '5' // "35"   (1+2=3 first, then 3+"5"="35")

// Other operators convert string to number
'5' - 1 // 4   (- forces number conversion)
'5' * 2 // 10
'5' / 1 // 5
'abc' - 1 // NaN

// Comparison
'5' == 5 // true  (loose — coerces type)
'5' === 5 // false (strict — checks type too)
```

---

## 8. Operators

### Arithmetic Operators

```js
let a = 10,
  b = 3

console.log(a + b) // 13  — addition
console.log(a - b) // 7   — subtraction
console.log(a * b) // 30  — multiplication
console.log(a / b) // 3.33 — division
console.log(a % b) // 1   — modulus (remainder)
console.log(a ** b) // 1000 — exponentiation (10³)
```

**Modulus use case — check even/odd:**

```js
let num = 7
if (num % 2 === 0) {
  console.log('Even')
} else {
  console.log('Odd') // prints Odd
}
```

---

### Assignment Operators

```js
let x = 10

x += 5 // x = x + 5 → 15
x -= 3 // x = x - 3 → 12
x *= 2 // x = x * 2 → 24
x /= 4 // x = x / 4 → 6
x %= 4 // x = x % 4 → 2
x **= 3 // x = x ** 3 → 8
```

---

### Comparison Operators

```js
// Loose equality (coerces types)
5 == '5' // true  ← dangerous
null == undefined // true

// Strict equality (no coercion) — always prefer ===
5 === '5' // false ✅
5 === 5 // true  ✅

// Inequality
5 != '5' // false (coerces)
5 !== '5' // true  (strict)

// Relational
5 > 3 // true
5 < 3 // false
5 >= 5 // true
5 <= 4 // false
```

---

### Logical Operators

#### `&&` — AND (both must be true)

```js
true && true // true
true && false // false
false && true // false
false && false // false

// Practical
let age = 20
let hasID = true
if (age >= 18 && hasID) {
  console.log('Entry allowed')
}
```

#### `||` — OR (at least one must be true)

```js
true || false // true
false || true // true
false || false // false

// Practical — default value pattern
let username = '' || 'Guest' // "Guest"
```

#### `!` — NOT (inverts boolean)

```js
!true // false
!false // true
!0 // true  (0 is falsy)
!'hello' // false ("hello" is truthy)
```

---

### Increment & Decrement Operators

```js
let a = 5

// Post-increment: use current value THEN increment
console.log(a++) // 5 (uses 5, then a becomes 6)
console.log(a) // 6

// Pre-increment: increment FIRST then use
console.log(++a) // 7 (a becomes 7 first, then uses 7)

// Post-decrement
let b = 10
console.log(b--) // 10 (uses 10, then b becomes 9)

// Pre-decrement
console.log(--b) // 8 (b becomes 8, then uses 8)
```

**Tricky example:**

```js
let x = 5
let y = x++ + ++x
// x++ → uses 5, x becomes 6
// ++x → x becomes 7, uses 7
// y = 5 + 7 = 12
console.log(y) // 12
console.log(x) // 7
```

---

### Unary Operators

```js
// Unary plus — convert to number
;+'5' + // 5  (number)
  'hello' + // NaN
  true + // 1
  false + // 0
  null - // 0
  // Unary minus — negate
  5 - // -5
  -5 // 5

// typeof — check data type
typeof 42 // "number"

// Logical NOT
!true // false
```

---

### Ternary Operator

Shorthand for `if...else`.

**Syntax:**

```
condition ? valueIfTrue : valueIfFalse
```

```js
let age = 20
let result = age >= 18 ? 'Adult' : 'Minor'
console.log(result) // "Adult"

// Nested ternary (use sparingly)
let score = 78
let grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'F'
console.log(grade) // "B"
```

---

### `typeof` vs `instanceof`

```js
// typeof — works best with primitives
typeof 42          // "number"
typeof "hello"     // "string"
typeof null        // "object" ← bug
typeof []          // "object" ← misleading

// instanceof — works with reference types
[] instanceof Array    // true
{} instanceof Object   // true
42 instanceof Number   // false (primitive, not object)

// Safe array check
Array.isArray([1,2,3]) // true ← best way
Array.isArray("hello") // false
```

---

## 9. Control Flow — if / else / switch

### if / else if / else

```js
let temperature = 38

if (temperature >= 40) {
  console.log('Very Hot')
} else if (temperature >= 30) {
  console.log('Hot') // prints this
} else if (temperature >= 20) {
  console.log('Warm')
} else {
  console.log('Cold')
}
```

---

### Early Return Pattern (Clean Code)

Instead of deeply nested if-else, return early:

```js
// ❌ Nested (harder to read)
function getGrade(score) {
  if (score >= 90) {
    return 'A'
  } else {
    if (score >= 75) {
      return 'B'
    } else {
      return 'C'
    }
  }
}

// ✅ Early return (cleaner)
function getGrade(score) {
  if (score < 33) return 'Fail'
  if (score < 50) return 'D'
  if (score < 60) return 'C'
  if (score < 75) return 'B'
  return 'A'
}
```

---

### Truthy/Falsy in Conditions

```js
let user = null

if (user) {
  // won't run — null is falsy
  console.log('User exists')
} else {
  console.log('No user') // prints this
}

let name = 'Harsh'
if (name) {
  console.log('Name:', name) // prints — "Harsh" is truthy
}
```

---

### switch / case

Best used when comparing **one variable** against multiple fixed values.

```js
let day = 'Monday'

switch (day) {
  case 'Monday':
    console.log('Start of work week')
    break
  case 'Friday':
    console.log('Almost weekend!')
    break
  case 'Saturday':
  case 'Sunday':
    console.log('Weekend!')
    break
  default:
    console.log('Midweek')
}
```

> ⚠️ Always add `break` — without it, execution **falls through** to the next case.

**Fall-through example (intentional):**

```js
let num = 2
switch (num) {
  case 1:
  case 2:
  case 3:
    console.log('1, 2, or 3') // runs for 1, 2, and 3
    break
  default:
    console.log('Other')
}
```

---

### Rock Paper Scissors — Full Logic Example

```js
function rockPaperScissors(user, computer) {
  if (user === computer) return 'Draw'

  if (user === 'rock' && computer === 'scissors') return 'User wins'
  if (user === 'scissors' && computer === 'paper') return 'User wins'
  if (user === 'paper' && computer === 'rock') return 'User wins'

  return 'Computer wins'
}

console.log(rockPaperScissors('rock', 'scissors')) // User wins
console.log(rockPaperScissors('rock', 'paper')) // Computer wins
console.log(rockPaperScissors('rock', 'rock')) // Draw
```

---

## 10. Loops

### When to Use Which Loop

| Situation                        | Use                    |
| -------------------------------- | ---------------------- |
| Know start, end, and step        | `for`                  |
| Know only the stopping condition | `while`                |
| Must run at least once           | `do...while`           |
| Loop over array items            | `for...of`             |
| Loop over object keys            | `for...in`             |
| Functional array iteration       | `.forEach()`, `.map()` |

---

### `for` Loop

```js
// Basic structure
for (initialization; condition; update) {
  // code block
}

// Count 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i)
}

// Count backwards
for (let i = 10; i >= 1; i--) {
  console.log(i)
}

// Even numbers 1-20
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) console.log(i)
}

// Multiplication table of 5
for (let i = 1; i <= 10; i++) {
  console.log(`5 × ${i} = ${5 * i}`)
}
```

---

### `while` Loop

Use when you don't know how many iterations in advance.

```js
// Basic
let i = 1
while (i <= 5) {
  console.log(i)
  i++
}

// Real use case: keep asking until valid input
let password = ''
while (password !== 'secret123') {
  password = prompt('Enter password:')
}
console.log('Access granted!')

// Sum until number becomes 0 (digit counting)
let num = 12345
let count = 0
while (num > 0) {
  num = Math.floor(num / 10) // removes last digit
  count++
}
console.log('Digits:', count) // 5
```

---

### `do...while` Loop

Runs **at least once**, then checks condition.

```js
let i = 12 // already greater than condition

do {
  console.log(i) // prints 12 even though condition is false
  i++
} while (i < 5) // false — but still ran once

console.log('After loop:', i) // 13
```

---

### `break` and `continue`

```js
// break — stop the loop entirely
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log('First multiple of 7:', i) // 7
    break
  }
}

// continue — skip current iteration, continue loop
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) continue // skip multiples of 3
  console.log(i) // 1,2,4,5,7,8,10,11,13,14,16,17,19,20
}

// Print first 5 odd numbers
let count = 0
for (let i = 1; i <= 100; i++) {
  if (i % 2 !== 0) {
    console.log(i)
    count++
    if (count === 5) break
  }
}
```

---

### `for...of` — Array Iteration

```js
let fruits = ['apple', 'banana', 'mango']
for (let fruit of fruits) {
  console.log(fruit)
}

// With index using entries()
for (let [index, fruit] of fruits.entries()) {
  console.log(`${index}: ${fruit}`)
}
```

---

### `for...in` — Object Key Iteration

```js
let user = { name: 'Harsh', age: 26, city: 'Bhopal' }

for (let key in user) {
  console.log(`${key}: ${user[key]}`)
}
// name: Harsh
// age: 26
// city: Bhopal
```

---

## 11. Functions

### Why Functions?

- **Reusability** — write once, use many times
- **Deferred execution** — code runs only when called
- **Organization** — break complex logic into named pieces

```js
// Without function — repetitive
console.log('Hello, Harsh!')
console.log('Hello, Rahul!')
console.log('Hello, Priya!')

// With function — reusable
function greet(name) {
  console.log(`Hello, ${name}!`)
}
greet('Harsh')
greet('Rahul')
greet('Priya')
```

---

### Function Declaration (Statement)

```js
function functionName(parameters) {
  // body
  return value // optional
}

function add(a, b) {
  return a + b
}
console.log(add(3, 4)) // 7
```

> ✅ Function declarations are **hoisted** — can be called before they appear in code.

---

### Function Expression

```js
const multiply = function (a, b) {
  return a * b
}
console.log(multiply(3, 4)) // 12
```

> ❌ Function expressions are **NOT hoisted** — must be defined before use.

---

### Arrow Function (Fat Arrow)

```js
// Full syntax
const divide = (a, b) => {
  return a / b
}

// Implicit return (single expression)
const square = (x) => x * x
const sum = (a, b) => a + b

console.log(square(5)) // 25
console.log(sum(3, 4)) // 7
```

---

### Parameters & Arguments

```js
// Parameters (in function definition)
function greet(name, age) {
  // name, age = parameters
  console.log(`${name} is ${age} years old`)
}

// Arguments (when calling function)
greet('Harsh', 26) // "Harsh", 26 = arguments
```

---

### Default Parameters

```js
function greet(name = 'Guest', message = 'Hello') {
  console.log(`${message}, ${name}!`)
}

greet() // Hello, Guest!
greet('Harsh') // Hello, Harsh!
greet('Harsh', 'Hi') // Hi, Harsh!
```

---

### Rest Parameters (`...`)

Collects all remaining arguments into an array.

```js
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0)
}

console.log(sum(1, 2, 3)) // 6
console.log(sum(1, 2, 3, 4, 5)) // 15

// Mix with normal params
function logDetails(first, second, ...rest) {
  console.log('First:', first)
  console.log('Second:', second)
  console.log('Rest:', rest)
}
logDetails(1, 2, 3, 4, 5)
// First: 1 | Second: 2 | Rest: [3, 4, 5]
```

---

### Return Values

```js
function calculateBMI(weight, height) {
  return (weight / (height * height)).toFixed(2)
}

let bmi = calculateBMI(69, 1.7)
console.log('BMI:', bmi) // 23.88

// Without return → function returns undefined
function doSomething() {
  let x = 5
  // no return statement
}
console.log(doSomething()) // undefined
```

---

### First-Class Functions

In JavaScript, functions are **first-class citizens** — they can be:

1. Stored in variables
2. Passed as arguments
3. Returned from other functions

```js
// 1. Stored in variable
const sayHi = function () {
  return 'Hi!'
}

// 2. Passed as argument
function execute(fn) {
  return fn()
}
console.log(execute(sayHi)) // "Hi!"

// 3. Returned from function
function multiplier(factor) {
  return function (number) {
    return number * factor
  }
}
const double = multiplier(2)
const triple = multiplier(3)
console.log(double(5)) // 10
console.log(triple(5)) // 15
```

---

### Higher Order Functions (HOF)

A function that **accepts a function as argument** OR **returns a function**.

```js
// Accepts a function — HOF
function applyOperation(a, b, operation) {
  return operation(a, b)
}

const add = (x, y) => x + y
const mul = (x, y) => x * y

console.log(applyOperation(5, 3, add)) // 8
console.log(applyOperation(5, 3, mul)) // 15
```

---

### Pure vs Impure Functions

**Pure function** — same input always gives same output, no side effects.

```js
// Pure ✅
function add(a, b) {
  return a + b // no external changes
}

// Impure ❌ — modifies external state
let total = 0
function addToTotal(n) {
  total += n // side effect — modifies outer variable
  return total
}
```

---

### Closures

A **closure** is created when a function **returns another function** that accesses variables from the outer (parent) function's scope.

```js
function makeCounter() {
  let count = 0 // private variable

  return function () {
    // inner function — closure
    count++
    return count
  }
}

const counter1 = makeCounter()
console.log(counter1()) // 1
console.log(counter1()) // 2
console.log(counter1()) // 3

const counter2 = makeCounter() // fresh counter
console.log(counter2()) // 1 — independent!

// Practical: Reusable discount calculator
function createDiscount(discountPercent) {
  return function (price) {
    return price - (price * discountPercent) / 100
  }
}

const apply10 = createDiscount(10)
const apply20 = createDiscount(20)

console.log(apply10(1000)) // 900
console.log(apply20(1000)) // 800
```

---

### Lexical Scoping

Inner functions can access variables from their **parent scope** (where they were defined), not where they are called.

```js
function outer() {
  let a = 'outer value'

  function middle() {
    let b = 'middle value'

    function inner() {
      let c = 'inner value'
      console.log(a) // ✅ can access outer's 'a'
      console.log(b) // ✅ can access middle's 'b'
      console.log(c) // ✅ own variable
    }
    inner()
    // console.log(c); // ❌ cannot access inner's 'c'
  }
  middle()
}
outer()
```

---

### IIFE — Immediately Invoked Function Expression

A function that **runs immediately** when defined.

```js
// Syntax
;(function () {
  let privateVar = 'secret'
  console.log('IIFE ran!', privateVar)
})()

// Arrow function IIFE
;(() => {
  console.log('Arrow IIFE!')
})()

// With parameters
;((name) => {
  console.log(`Hello, ${name}!`)
})('Harsh')
```

**Use case:** Create a private scope to avoid polluting the global namespace.

---

### Hoisting: Declaration vs Expression

```js
// Function Declaration — HOISTED ✅
sayHello() // works!
function sayHello() {
  console.log('Hello!')
}

// Function Expression — NOT HOISTED ❌
// sayBye(); // ReferenceError: Cannot access 'sayBye' before initialization
const sayBye = function () {
  console.log('Bye!')
}
sayBye() // works here
```

---

## 12. Arrays

### What is an Array?

An ordered collection of values stored in a single variable. Each value has an **index** starting from `0`.

```js
let marks = [10, 40, 52, 37, 92]
//  index:    0   1   2   3   4

console.log(marks[0]) // 10
console.log(marks[4]) // 92
console.log(marks[9]) // undefined
```

---

### Creating Arrays

```js
// Array literal (preferred)
let fruits = ['apple', 'banana', 'mango']

// Array constructor
let nums = new Array(1, 2, 3)

// Mixed types (allowed in JS)
let mixed = [42, 'hello', true, null, { name: 'Harsh' }, [1, 2]]
```

---

### Modifying Arrays

```js
let arr = [1, 2, 3, 4, 5]

arr[2] = 99 // modify index 2
console.log(arr) // [1, 2, 99, 4, 5]
```

---

### Array Methods — Adding & Removing

```js
let arr = [1, 2, 3, 4, 5]

// push — add to END
arr.push(6)
console.log(arr) // [1,2,3,4,5,6]

// pop — remove from END (returns removed element)
let removed = arr.pop()
console.log(removed) // 6
console.log(arr) // [1,2,3,4,5]

// unshift — add to BEGINNING
arr.unshift(0)
console.log(arr) // [0,1,2,3,4,5]

// shift — remove from BEGINNING (returns removed element)
let first = arr.shift()
console.log(first) // 0
console.log(arr) // [1,2,3,4,5]

// splice — remove/insert at specific index
// splice(startIndex, deleteCount, ...itemsToInsert)
arr.splice(2, 1) // remove 1 element at index 2
console.log(arr) // [1,2,4,5]

arr.splice(2, 0, 99, 100) // insert 99,100 at index 2
console.log(arr) // [1,2,99,100,4,5]

// slice — extract portion (non-destructive)
let sub = arr.slice(1, 4) // indices 1,2,3 (end is exclusive)
console.log(sub) // [2,99,100]
console.log(arr) // unchanged
```

---

### Array Methods — Searching

```js
let nums = [10, 20, 30, 40, 50]

// indexOf — first occurrence index (-1 if not found)
console.log(nums.indexOf(30)) // 2
console.log(nums.indexOf(99)) // -1

// includes — boolean check
console.log(nums.includes(40)) // true
console.log(nums.includes(99)) // false

// find — first element matching condition
let found = nums.find((n) => n > 25)
console.log(found) // 30

// findIndex — index of first match
let idx = nums.findIndex((n) => n > 25)
console.log(idx) // 2
```

---

### Array Methods — Transformation

#### `map` — transform each element, returns NEW array

```js
let numbers = [1, 2, 3, 4, 5]

let doubled = numbers.map((n) => n * 2)
console.log(doubled) // [2, 4, 6, 8, 10]
console.log(numbers) // [1, 2, 3, 4, 5] — unchanged!

// Square each number
let squared = numbers.map((n) => n ** 2)
console.log(squared) // [1, 4, 9, 16, 25]
```

#### `filter` — keep elements matching condition, returns NEW array

```js
let nums = [5, 12, 3, 20, 8, 15]

let overTen = nums.filter((n) => n > 10)
console.log(overTen) // [12, 20, 15]

let evens = nums.filter((n) => n % 2 === 0)
console.log(evens) // [12, 20, 8]
```

#### `reduce` — reduce array to single value

```js
let nums = [1, 2, 3, 4, 5]

// Sum all elements
let sum = nums.reduce((accumulator, current) => {
  return accumulator + current
}, 0) // 0 is initial value of accumulator

console.log(sum) // 15

// Max value
let max = nums.reduce((acc, cur) => (cur > acc ? cur : acc), nums[0])
console.log(max) // 5

// Count occurrences
let words = ['apple', 'banana', 'apple', 'cherry', 'banana', 'apple']
let count = words.reduce((acc, word) => {
  acc[word] = (acc[word] || 0) + 1
  return acc
}, {})
console.log(count) // { apple: 3, banana: 2, cherry: 1 }
```

#### `forEach` — iterate, NO return value

```js
let fruits = ['apple', 'banana', 'mango']
fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`)
})
```

---

### Array Methods — Other Useful

```js
let arr = [3, 1, 4, 1, 5, 9, 2, 6]

// sort strings (default)
let words = ['banana', 'apple', 'cherry']
words.sort()
console.log(words) // ["apple", "banana", "cherry"]

// sort numbers — MUST provide comparator
arr.sort((a, b) => a - b) // ascending
console.log(arr) // [1,1,2,3,4,5,6,9]

arr.sort((a, b) => b - a) // descending
console.log(arr) // [9,6,5,4,3,2,1,1]

// reverse
arr.reverse()

// some — true if ANY element passes
let hasEven = arr.some((n) => n % 2 === 0)
console.log(hasEven) // true

// every — true if ALL elements pass
let allPositive = arr.every((n) => n > 0)
console.log(allPositive) // true

// flat — flatten nested arrays
let nested = [1, [2, 3], [4, [5, 6]]]
console.log(nested.flat()) // [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(2)) // [1, 2, 3, 4, 5, 6]

// join — array to string
let letters = ['H', 'a', 'r', 's', 'h']
console.log(letters.join('')) // "Harsh"
console.log(letters.join('-')) // "H-a-r-s-h"
```

---

### Destructuring Arrays

```js
let [first, second, third] = [10, 20, 30]
console.log(first) // 10
console.log(second) // 20

// Skip elements
let [a, , c] = [1, 2, 3]
console.log(a, c) // 1 3

// Rest in destructuring
let [head, ...tail] = [1, 2, 3, 4, 5]
console.log(head) // 1
console.log(tail) // [2, 3, 4, 5]

// Default values
let [x = 0, y = 0] = [5]
console.log(x, y) // 5 0

// Swap variables
let p = 1,
  q = 2
;[p, q] = [q, p]
console.log(p, q) // 2 1
```

---

### Spread Operator with Arrays

```js
let arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]

// Copy array (shallow)
let copy = [...arr1]

// Merge arrays
let merged = [...arr1, ...arr2]
console.log(merged) // [1,2,3,4,5,6]

// Add elements
let withNew = [0, ...arr1, 4]
console.log(withNew) // [0,1,2,3,4]

// Pass array as function arguments
function sum(a, b, c) {
  return a + b + c
}
console.log(sum(...arr1)) // 6
```

---

## 13. Objects

### What is an Object?

A collection of **key-value pairs** representing a single entity.

**When to use:**

- Array → multiple items of same kind (all users, all products)
- Object → one item with multiple properties (one user, one product)

```js
// Object literal
const user = {
  name: 'Harsh',
  age: 26,
  email: 'harsh@test.com',
  isAdmin: true,
  address: {
    // nested object
    city: 'Bhopal',
    pinCode: 462001,
  },
  hobbies: ['coding', 'chess'], // array inside object
}
```

---

### Accessing Object Properties

```js
// Dot notation (most common)
console.log(user.name) // "Harsh"
console.log(user.age) // 26

// Bracket notation (for dynamic keys or special chars)
console.log(user['name']) // "Harsh"

let key = 'age'
console.log(user[key]) // 26 — dynamic access

// Nested access
console.log(user.address.city) // "Bhopal"
```

---

### Modifying Objects

```js
// Add new property
user.phone = '9876543210'

// Update existing property
user.age = 27

// Delete property
delete user.phone

console.log(user)
```

---

### Optional Chaining `?.`

Safely access deeply nested properties without errors.

```js
const user = {
  name: 'Harsh',
  address: {
    city: 'Bhopal',
  },
}

// Without optional chaining — can throw error
// console.log(user.profile.avatar); // ❌ TypeError

// With optional chaining — returns undefined safely
console.log(user?.profile?.avatar) // undefined (no error) ✅

// With methods
console.log(user?.getAddress?.()) // undefined (no error)
```

---

### Computed Property Names

```js
const role = 'admin'
const key = 'firstName'

const obj = {
  [role]: true, // key = "admin"
  [key]: 'Harsh', // key = "firstName"
}

console.log(obj.admin) // true
console.log(obj.firstName) // "Harsh"
```

---

### Object Destructuring

```js
const user = { name: 'Harsh', age: 26, city: 'Bhopal' }

// Basic destructuring
const { name, age } = user
console.log(name) // "Harsh"
console.log(age) // 26

// Rename while destructuring
const { name: firstName, age: userAge } = user
console.log(firstName) // "Harsh"

// Default values
const { country = 'India' } = user
console.log(country) // "India"

// Nested destructuring
const {
  address: { city, pinCode },
} = {
  address: { city: 'Bhopal', pinCode: 462001 },
}
console.log(city) // "Bhopal"
console.log(pinCode) // 462001

// Rest in object destructuring
const { name: n, ...rest } = user
console.log(n) // "Harsh"
console.log(rest) // { age: 26, city: "Bhopal" }
```

---

### Spread Operator with Objects

```js
const obj1 = { a: 1, b: 2 }
const obj2 = { c: 3, d: 4 }

// Copy
const copy = { ...obj1 }

// Merge
const merged = { ...obj1, ...obj2 }
console.log(merged) // { a:1, b:2, c:3, d:4 }

// Override properties
const updated = { ...obj1, b: 99 }
console.log(updated) // { a:1, b:99 }
```

---

### Object Methods

```js
const user = { name: 'Harsh', age: 26, city: 'Bhopal' }

// Object.keys() — array of keys
console.log(Object.keys(user))
// ["name", "age", "city"]

// Object.values() — array of values
console.log(Object.values(user))
// ["Harsh", 26, "Bhopal"]

// Object.entries() — array of [key, value] pairs
console.log(Object.entries(user))
// [["name","Harsh"], ["age",26], ["city","Bhopal"]]

// Object.assign() — copy/merge
const target = { x: 1 }
Object.assign(target, { y: 2, z: 3 })
console.log(target) // { x:1, y:2, z:3 }

// Object.freeze() — prevent all modifications
const config = Object.freeze({ apiKey: 'abc123' })
config.apiKey = 'hacked' // silently fails
console.log(config.apiKey) // "abc123"
```

---

### Looping Over Objects

```js
const user = { name: 'Harsh', age: 26, city: 'Bhopal' }

// for...in (iterates over keys)
for (let key in user) {
  console.log(`${key}: ${user[key]}`)
}

// Object.entries() + forEach
Object.entries(user).forEach(([key, value]) => {
  console.log(`${key} = ${value}`)
})
```

---

### Deep Clone vs Shallow Clone

```js
const original = {
  name: 'Harsh',
  scores: { math: 90, science: 85 }, // nested object
}

// Shallow clone — nested objects still share reference!
const shallow = { ...original }
shallow.scores.math = 100
console.log(original.scores.math) // 100 ← affected! ❌

// Deep clone using JSON (safe for simple objects)
const original2 = { name: 'Harsh', scores: { math: 90 } }
const deep = JSON.parse(JSON.stringify(original2))
deep.scores.math = 100
console.log(original2.scores.math) // 90 ← safe! ✅
```

> ⚠️ `JSON.parse(JSON.stringify())` doesn't work with `undefined`, functions, or `Symbol`.

---

## 14. Interview Questions & Answers

### Variables & Scope

**Q1. What is the difference between `var`, `let`, and `const`?**

|                 | `var`           | `let`     | `const`   |
| --------------- | --------------- | --------- | --------- |
| Scope           | Function        | Block     | Block     |
| Hoisting        | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Re-declare      | Yes             | No        | No        |
| Reassign        | Yes             | Yes       | No        |
| `window` attach | Yes             | No        | No        |

---

**Q2. What is the Temporal Dead Zone (TDZ)?**

The TDZ is the period between the start of a block and the initialization of a `let` or `const` variable. Accessing the variable in this zone throws a `ReferenceError`.

```js
console.log(x) // ❌ ReferenceError — TDZ
let x = 5
console.log(x) // ✅ 5
```

---

**Q3. What is hoisting in JavaScript?**

Hoisting is JS's behavior of moving variable and function **declarations** to the top of their scope before execution. Only declarations are hoisted, not initializations.

- `var` → hoisted with value `undefined`
- `let`/`const` → hoisted but remain in TDZ
- Function declarations → fully hoisted (can call before definition)
- Function expressions → NOT hoisted

---

**Q4. Why does `var` leak out of blocks?**

`var` is function-scoped, not block-scoped. It only respects function boundaries, so variables declared with `var` inside `if`, `for`, or `while` blocks are accessible outside.

```js
if (true) {
  var x = 10 // leaks!
  let y = 20 // block-scoped, safe
}
console.log(x) // 10 ✅ (leaked)
console.log(y) // ❌ ReferenceError
```

---

### Data Types

**Q5. What are the 7 primitive types in JavaScript?**

`string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`

---

**Q6. Why does `typeof null` return `"object"`?**

This is a historical bug in JavaScript from its original implementation (1995). The type tag for `null` was `000` which matched the tag for objects. It was never fixed to maintain backward compatibility.

---

**Q7. What is the difference between `null` and `undefined`?**

- `undefined` — variable declared but not assigned; JS sets it automatically
- `null` — deliberately assigned by developer to indicate "no value"

```js
let a // undefined (automatic)
let b = null // null (intentional)
typeof a // "undefined"
typeof b // "object" (bug)
a == b // true (loose)
a === b // false (strict)
```

---

**Q8. What is the difference between `==` and `===`?**

- `==` (loose equality) — compares values after type coercion
- `===` (strict equality) — compares values AND types; always prefer this

```js
0 == false // true  (coerced)
0 === false // false (different types)
'' == false // true  (coerced)
'' === false // false
```

---

**Q9. What are falsy values in JavaScript?**

`false`, `0`, `""` (empty string), `null`, `undefined`, `NaN`, and `document.all`.

Everything else is truthy, including `[]`, `{}`, `"0"`, `"false"`.

---

**Q10. What is type coercion? Give an example.**

Type coercion is JavaScript's automatic conversion of values from one type to another.

```js
'5' + 3 // "53" — number coerced to string (+ prefers string)
'5' - 3 // 2    — string coerced to number (- forces number)
true + 1 // 2    — boolean coerced to number
```

---

### Functions

**Q11. What is a closure?**

A closure is a function that retains access to variables from its outer (parent) function's scope even after the parent function has finished executing.

```js
function counter() {
  let count = 0
  return function () {
    return ++count
  }
}
const c = counter()
c() // 1
c() // 2
c() // 3 — count is preserved!
```

---

**Q12. What is a Higher Order Function (HOF)?**

A function that takes another function as a parameter, returns a function, or both.

Examples: `map`, `filter`, `reduce`, `forEach`, `setTimeout`.

---

**Q13. What is the difference between `function declaration` and `function expression`?**

```js
// Declaration — hoisted, can call before definition
function add(a, b) {
  return a + b
}

// Expression — not hoisted, must define before calling
const add = function (a, b) {
  return a + b
}

// Arrow function expression — same as expression, plus no 'this'
const add = (a, b) => a + b
```

---

**Q14. What is an IIFE and why use it?**

An Immediately Invoked Function Expression is a function that executes immediately after creation.

```js
;(function () {
  let private = 'secret'
  // code here
})()
```

Use cases: Create private scope, avoid global variable pollution, run setup code once.

---

**Q15. What is the difference between `rest` and `spread` operators (both use `...`)?**

- **Rest** — collects multiple values INTO an array (in function parameters)
- **Spread** — spreads an array/object OUT into individual elements

```js
// Rest — gathers
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0)
}

// Spread — spreads
const arr1 = [1, 2, 3]
const arr2 = [...arr1, 4, 5] // [1,2,3,4,5]
```

---

### Arrays

**Q16. What is the difference between `map`, `filter`, and `reduce`?**

| Method   | Purpose                          | Returns                   |
| -------- | -------------------------------- | ------------------------- |
| `map`    | Transform each element           | New array (same length)   |
| `filter` | Keep elements matching condition | New array (shorter/equal) |
| `reduce` | Reduce array to single value     | Single value (any type)   |

---

**Q17. What is the difference between `slice` and `splice`?**

- `slice(start, end)` — returns a **copy** of a portion; original unchanged
- `splice(start, count, ...items)` — **modifies** original array; removes/inserts

```js
let arr = [1, 2, 3, 4, 5]
arr.slice(1, 3) // [2, 3] — original unchanged
arr.splice(1, 2) // removes 2,3 — original is now [1, 4, 5]
```

---

**Q18. Difference between shallow copy and deep copy for arrays?**

```js
// Shallow — nested references are shared
let a = [[1], [2]]
let b = [...a]
b[0].push(9)
console.log(a[0]) // [1, 9] ← affected!

// Deep — fully independent
let c = JSON.parse(JSON.stringify(a))
c[0].push(9)
console.log(a[0]) // [1] ← unaffected
```

---

### Objects

**Q19. What is the difference between dot notation and bracket notation?**

```js
const obj = { 'first-name': 'Harsh', age: 26 }

// Dot — simple, static keys only
obj.age // 26

// Bracket — dynamic keys, or keys with special characters
obj['first-name'] // "Harsh"

let key = 'age'
obj[key] // 26 — dynamic
```

---

**Q20. What does `Object.freeze()` do?**

Prevents any modifications to an object — no adding, updating, or deleting properties.

```js
const config = Object.freeze({ theme: 'dark' })
config.theme = 'light' // silently fails
console.log(config.theme) // "dark"
```

---

**Q21. Explain `Object.keys()`, `Object.values()`, `Object.entries()`.**

```js
const obj = { a: 1, b: 2, c: 3 }

Object.keys(obj) // ["a", "b", "c"]
Object.values(obj) // [1, 2, 3]
Object.entries(obj) // [["a",1], ["b",2], ["c",3]]
```

---

**Q22. What is optional chaining (`?.`) and nullish coalescing (`??`)?**

```js
// Optional chaining — safe property access
const user = {}
console.log(user?.profile?.avatar) // undefined (no error)

// Nullish coalescing — default when null/undefined
const name = null ?? 'Guest' // "Guest"
const zero = 0 ?? 'default' // 0 (not falsy-based like ||)
```

---

## 15. Practice Tasks

### Level 1 — Variables & Data Types

**Task 1:** Create variables using all three (`var`, `let`, `const`) and observe TDZ behavior.

```js
// Try accessing before declaration
try {
  console.log(x) // TDZ error
  let x = 5
} catch (e) {
  console.log(e.message)
}
```

**Task 2:** Write a function that accepts any value and returns its type, truthy/falsy nature, and whether it's primitive or reference.

```js
function analyzeValue(val) {
  return {
    value: val,
    type: typeof val,
    isTruthy: !!val,
    isPrimitive: val !== Object(val),
  }
}

console.log(analyzeValue(0)) // { type:'number', isTruthy:false, isPrimitive:true }
console.log(analyzeValue('hello')) // { type:'string', isTruthy:true, isPrimitive:true }
console.log(analyzeValue([])) // { type:'object', isTruthy:true, isPrimitive:false }
```

---

### Level 2 — Operators & Control Flow

**Task 3:** Grade Calculator using early return pattern.

```js
function getGrade(score) {
  if (score < 0 || score > 100) return 'Invalid score'
  if (score < 33) return 'F — Fail'
  if (score < 45) return 'E'
  if (score < 60) return 'D'
  if (score < 75) return 'C'
  if (score < 90) return 'B'
  return 'A'
}

console.log(getGrade(92)) // A
console.log(getGrade(61)) // C
console.log(getGrade(25)) // F — Fail
```

**Task 4:** FizzBuzz — print 1-100, but:

- "Fizz" for multiples of 3
- "Buzz" for multiples of 5
- "FizzBuzz" for multiples of both

```js
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) console.log('FizzBuzz')
  else if (i % 3 === 0) console.log('Fizz')
  else if (i % 5 === 0) console.log('Buzz')
  else console.log(i)
}
```

---

### Level 3 — Loops

**Task 5:** Print the following star pattern:

```
*
* *
* * *
* * * *
* * * * *
```

```js
for (let i = 1; i <= 5; i++) {
  console.log('* '.repeat(i).trim())
}
```

**Task 6:** Find the sum of all even numbers between 1 and 100.

```js
let sum = 0
for (let i = 2; i <= 100; i += 2) {
  sum += i
}
console.log(sum) // 2550
```

**Task 7:** Count how many digits are in a given number.

```js
function countDigits(num) {
  num = Math.abs(num) // handle negatives
  if (num === 0) return 1
  let count = 0
  while (num > 0) {
    num = Math.floor(num / 10)
    count++
  }
  return count
}
console.log(countDigits(12345)) // 5
console.log(countDigits(0)) // 1
console.log(countDigits(-9876)) // 4
```

---

### Level 4 — Functions

**Task 8:** BMI Calculator

```js
function calculateBMI(weightKg, heightM) {
  if (heightM <= 0) return 'Invalid height'
  const bmi = weightKg / heightM ** 2
  let category
  if (bmi < 18.5) category = 'Underweight'
  else if (bmi < 25) category = 'Normal'
  else if (bmi < 30) category = 'Overweight'
  else category = 'Obese'
  return { bmi: bmi.toFixed(2), category }
}

console.log(calculateBMI(69, 1.7)) // { bmi: "23.88", category: "Normal" }
```

**Task 9:** Create a counter using closures that supports `increment`, `decrement`, and `reset`.

```js
function createCounter(initialValue = 0) {
  let count = initialValue
  return {
    increment: () => ++count,
    decrement: () => --count,
    reset: () => {
      count = initialValue
      return count
    },
    getCount: () => count,
  }
}

const counter = createCounter(10)
console.log(counter.increment()) // 11
console.log(counter.increment()) // 12
console.log(counter.decrement()) // 11
console.log(counter.reset()) // 10
```

**Task 10:** Create a reusable tax calculator using HOF.

```js
function createTaxCalculator(taxRate) {
  return function (price) {
    const tax = (price * taxRate) / 100
    return {
      price,
      tax: tax.toFixed(2),
      total: (price + tax).toFixed(2),
    }
  }
}

const gst18 = createTaxCalculator(18)
const gst5 = createTaxCalculator(5)

console.log(gst18(1000)) // { price:1000, tax:'180.00', total:'1180.00' }
console.log(gst5(500)) // { price:500, tax:'25.00', total:'525.00' }
```

---

### Level 5 — Arrays

**Task 11:** Given an array of student scores, find: average, highest, lowest, and how many passed (>=40).

```js
function analyzeScores(scores) {
  const total = scores.reduce((a, b) => a + b, 0)
  return {
    average: (total / scores.length).toFixed(2),
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
    passed: scores.filter((s) => s >= 40).length,
  }
}

console.log(analyzeScores([55, 82, 38, 91, 47, 23, 76]))
// { average:'58.86', highest:91, lowest:23, passed:5 }
```

**Task 12:** Remove duplicates from an array (multiple methods).

```js
let arr = [1, 2, 2, 3, 4, 4, 5]

// Method 1: Set
let unique1 = [...new Set(arr)]

// Method 2: filter
let unique2 = arr.filter((val, idx) => arr.indexOf(val) === idx)

// Method 3: reduce
let unique3 = arr.reduce((acc, val) => {
  if (!acc.includes(val)) acc.push(val)
  return acc
}, [])

console.log(unique1) // [1, 2, 3, 4, 5]
```

**Task 13:** Flatten a nested array.

```js
let nested = [1, [2, 3], [4, [5, [6]]]]
let flat1 = nested.flat(Infinity) // [1, 2, 3, 4, 5, 6]

// Manual with reduce
function flatDeep(arr) {
  return arr.reduce(
    (acc, val) => (Array.isArray(val) ? acc.concat(flatDeep(val)) : acc.concat(val)),
    [],
  )
}
```

---

### Level 6 — Objects

**Task 14:** Create a student management system using objects.

```js
function createStudent(name, age, subjects) {
  return {
    name,
    age,
    subjects,
    getAverage() {
      const scores = Object.values(this.subjects)
      return (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)
    },
    getTopSubject() {
      return Object.entries(this.subjects).sort(([, a], [, b]) => b - a)[0][0]
    },
  }
}

const student = createStudent('Harsh', 20, {
  Math: 92,
  Science: 88,
  English: 76,
})

console.log(student.getAverage()) // "85.33"
console.log(student.getTopSubject()) // "Math"
```

**Task 15:** Deep clone an object and verify independence.

```js
const original = {
  user: 'Harsh',
  prefs: { theme: 'dark', lang: 'en' },
}

const clone = JSON.parse(JSON.stringify(original))
clone.prefs.theme = 'light'

console.log(original.prefs.theme) // "dark" ← untouched ✅
console.log(clone.prefs.theme) // "light"
```

---

### Challenge Tasks

**Challenge 1:** Write a function that groups an array of objects by a property.

```js
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const group = item[key]
    groups[group] = groups[group] || []
    groups[group].push(item)
    return groups
  }, {})
}

const people = [
  { name: 'Harsh', city: 'Bhopal' },
  { name: 'Rahul', city: 'Delhi' },
  { name: 'Priya', city: 'Bhopal' },
]

console.log(groupBy(people, 'city'))
// { Bhopal: [{...}, {...}], Delhi: [{...}] }
```

**Challenge 2:** Implement your own `map`, `filter`, and `reduce`.

```js
Array.prototype.myMap = function (callback) {
  const result = []
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this))
  }
  return result
}

Array.prototype.myFilter = function (callback) {
  const result = []
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) result.push(this[i])
  }
  return result
}

Array.prototype.myReduce = function (callback, initial) {
  let acc = initial
  for (let i = 0; i < this.length; i++) {
    acc = callback(acc, this[i], i, this)
  }
  return acc
}

// Test
console.log([1, 2, 3, 4].myMap((x) => x * 2)) // [2,4,6,8]
console.log([1, 2, 3, 4].myFilter((x) => x % 2 === 0)) // [2,4]
console.log([1, 2, 3, 4].myReduce((a, b) => a + b, 0)) // 10
```

---

## Quick Reference Cheat Sheet

```js
// ── Variables ──────────────────────────
var x = 1 // function-scoped, hoisted, avoid
let y = 2 // block-scoped, TDZ, reassignable
const z = 3 // block-scoped, TDZ, not reassignable

// ── Types ──────────────────────────────
typeof 'hi' // "string"
typeof 42 // "number"
typeof true // "boolean"
typeof undefined // "undefined"
typeof null // "object" ← bug
typeof [] // "object"
typeof {} // "object"
typeof function () {} // "function"

// ── Falsy values ────────────────────────
// false, 0, "", null, undefined, NaN

// ── Truthy ─────────────────────────────
// Everything else including [], {}, "0"

// ── Array methods ──────────────────────
arr.push(x) // add to end
arr.pop() // remove from end
arr.shift() // remove from start
arr.unshift(x) // add to start
arr.slice(a, b) // copy portion (non-destructive)
arr.splice(a, b) // remove/insert (destructive)
arr.map(fn) // transform → new array
arr.filter(fn) // filter → new array
arr.reduce(fn, 0) // reduce → single value
arr.forEach(fn) // iterate (no return)
arr.find(fn) // first match
arr.some(fn) // any match → boolean
arr.every(fn) // all match → boolean

// ── Object methods ─────────────────────
Object.keys(obj) // array of keys
Object.values(obj) // array of values
Object.entries(obj) // array of [k,v] pairs
Object.assign(t, src) // merge objects
Object.freeze(obj) // prevent changes

// ── Spread & Rest ───────────────────────
const copy = [...arr] // array copy
const merge = [...a, ...b] // merge arrays
const clone = { ...obj } // object copy

function fn(...args) {} // rest — gather args

// ── Destructuring ───────────────────────
const [a, b] = [1, 2] // array
const { name, age } = user // object
const { name: n = 'Guest' } = user // rename + default
```

---

_End of JavaScript Part 1 — Sheryians Coding School_
_Next: JavaScript DOM Manipulation (Part 2)_
