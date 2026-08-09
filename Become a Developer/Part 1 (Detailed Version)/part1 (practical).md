# JavaScript — Complete Course Notes (Part 1)

### Comprehensive Theory + Practical + Interview Q&A

> Based on Sheryians Coding School — JavaScript Learn Everything Series

---

## Table of Contents

1. [History of JavaScript](#1-history-of-javascript)
2. [Setup & Prerequisites](#2-setup--prerequisites)
3. [Keywords vs Words](#3-keywords-vs-words)
4. [Variables & Declarations](#4-variables--declarations)
5. [Scope](#5-scope)
6. [Hoisting & Temporal Dead Zone](#6-hoisting--temporal-dead-zone)
7. [Data Types](#7-data-types)
8. [Operators](#8-operators)
9. [Control Flow](#9-control-flow)
10. [Loops](#10-loops)
11. [Functions](#11-functions)
12. [Arrays](#12-arrays)
13. [Objects](#13-objects)
14. [Interview Questions & Answers](#14-interview-questions--answers)
15. [Practice Tasks with Answers](#15-practice-tasks-with-answers)

---

## 1. History of JavaScript

> **📝 Note:** JavaScript was built in just **10 days** by Brendan Eich at Netscape in 1995. This rushed creation explains many of its quirks and inconsistencies that were later fixed in ES6+. Understanding the history helps you understand WHY the language behaves the way it does.

JavaScript was originally called **Mocha**, then **LiveScript**, finally **JavaScript** — a marketing choice to ride Java's popularity. The two languages have nothing in common beyond the name.

> **💡 Description:** JavaScript is dynamically typed and interpreted (runs in a browser engine). Java is statically typed and compiled. They are as different as a car and a carpet.

### ECMAScript — The Standard

> **📝 Note:** Because different browsers (Netscape, IE, Opera) implemented JavaScript differently, a standards body called **ECMA International** was given ownership to create a universal specification: **ECMAScript**. JavaScript is the implementation; ECMAScript is the spec.

| Version      | Year     | Key Changes                                                                           |
| ------------ | -------- | ------------------------------------------------------------------------------------- |
| ES5          | 2009     | Strict mode, JSON — the `var` era                                                     |
| **ES6/2015** | 2015     | `let`, `const`, arrow functions, classes, modules, promises — **biggest ever update** |
| ES7–ES2024   | 2016–now | Yearly incremental improvements                                                       |

> **💡 Description:** "Modern JavaScript" = ES6+. Tutorials using only `var` are teaching outdated ES5 patterns. Always check if tutorial content is modern.

---

## 2. Setup & Prerequisites

> **📝 Note:** Two tools are all you need to start: **VS Code** (editor) and **Live Server** extension (auto-refresh browser on save). Open DevTools with F12 and use the Console tab to see your output.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>JS Practice</title>
    <!-- Never put script here — HTML hasn't loaded yet -->
  </head>
  <body>
    <!-- Always put script at bottom of body -->
    <script src="script.js"></script>
  </body>
</html>
```

> **💡 Description:** The browser reads HTML top to bottom. A `<script>` in `<head>` runs before the page content exists. Placing it at the end of `<body>` ensures HTML is ready. Alternative: `<script src="script.js" defer>` in `<head>`.

```js
// console.log is your main tool — use it constantly while learning
console.log('Hello') // string
console.log(42) // number
console.log([1, 2, 3]) // array
console.log({ name: 'Mohammad Abdul' }) // object
```

---

## 3. Keywords vs Words

> **📝 Note:** JavaScript has a vocabulary. Some words belong to the language (keywords/reserved words). Others are names you invent (identifiers). Using a keyword as a variable name causes immediate SyntaxError.

```js
// KEYWORDS — built-in language meaning
let  const  var  if  else  for  while  do
switch  case  break  continue  return  function
class  new  this  typeof  instanceof  in  of
import  export  default  try  catch  finally
throw  async  await  true  false  null  undefined

// ❌ Cannot use keywords as variable names
// let let = 5;      SyntaxError
// let function = 1; SyntaxError

// ✅ Identifiers — names you create
let score = 100;
let isLoggedIn = true;
let userName = "Mohammad Abdul";
```

### Identifier Naming Rules & Conventions

> **💡 Description:** Rules are enforced by JavaScript (breaking = error). Conventions are community standards (breaking = bad readability). Follow both.

```js
// ✅ Valid identifiers
let name = 'Mohammad Abdul' // lowercase
let firstName = 'Mohammad Abdul' // camelCase — JS standard for variables/functions
let _private = 'data' // underscore prefix (convention: private)
let $el = document.querySelector // $ prefix (convention: jQuery-style)
let item1 = 'apple' // number at end OK

// Conventions
const MAX_SIZE = 100 // UPPER_SNAKE_CASE for true constants
class UserProfile {} // PascalCase for classes

// ❌ Invalid — causes SyntaxError
// let 1name = "x";   cannot start with digit
// let my-var = "x";  hyphens not allowed
// let my var = "x";  spaces not allowed
```

---

## 4. Variables & Declarations

> **📝 Note:** Variables are the most fundamental concept in programming. Every program ever written uses them. A variable is a named slot in memory that holds a value you can retrieve and change by name.

> **💡 Description:** Think of a variable as a labelled box. The label = variable name. The contents = value. `const` seals the label permanently (can't relabel the box). `let` lets you relabel. The box itself (for objects/arrays) can always have its contents changed.

### `var` — Old Way — AVOID

> **📝 Note:** `var` has three design flaws that cause bugs: (1) function-scoped not block-scoped — leaks from if/for/while blocks, (2) can be re-declared silently — dangerous overwrite, (3) attaches to global `window` — pollutes namespace. Never use in modern code.

```js
// FLAW 1: Leaks out of blocks
if (true) {
  var leaked = 'I escaped!'
}
console.log(leaked) // "I escaped!" — should be error, isn't

// FLAW 2: Silent re-declaration
var user = 'Mohammad Abdul'
var user = 'Hamid' // no error — data silently overwritten!

// FLAW 3: Attaches to window
var g = 'polluter'
console.log(window.g) // "polluter"

// FLAW 4: Hoisted with undefined — confusing
console.log(x) // undefined (not error — very confusing!)
var x = 5
```

### `let` — Use for Values That Change

> **📝 Note:** `let` fixes all `var` problems. Block-scoped (respects all `{}`), no re-declaration in same scope, TDZ instead of silent `undefined`, does NOT attach to `window`.

```js
// Block-scoped
if (true) {
  let inside = 'I stay here'
  console.log(inside) // ✅
}
// console.log(inside); // ❌ ReferenceError

// No re-declaration
let score = 0
// let score = 1; // ❌ SyntaxError

// Reassignment is fine
score = 10
score += 5
console.log(score) // 15

// Famous var loop bug — fixed with let
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100) // prints 3,3,3 (var bug!)
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 100) // prints 0,1,2 ✅
}
```

### `const` — Default Choice

> **📝 Note:** Use `const` by default. Switch to `let` only when you need reassignment. `const` only prevents reassigning the variable reference — for objects/arrays, the contents can still change. `const` locks the label, not the box contents.

```js
// Primitives — truly fixed
const PI = 3.14159
// PI = 3; // ❌ TypeError

// Objects — reference fixed, contents can change
const user = { name: 'Mohammad Abdul' }
user.name = 'Hamid' // ✅ modifying property
user.age = 26 // ✅ adding property
// user = {};          // ❌ TypeError — can't reassign variable

// Arrays — same rule
const colors = ['red']
colors.push('blue') // ✅
// colors = [];       // ❌ TypeError

// True immutability — use Object.freeze()
const CONFIG = Object.freeze({ key: 'abc' })
CONFIG.key = 'hacked' // silently ignored
console.log(CONFIG.key) // "abc" ✅
```

### Declaration vs Initialization vs Reassignment

> **💡 Description:** Three distinct concepts that appear constantly in documentation and interviews. Declaration = creating the variable. Initialization = first value. Reassignment = changing value later.

```js
let a // DECLARATION only → value is undefined
a = 10 // INITIALIZATION → first value assigned
a = 20 // REASSIGNMENT → value changed

let b = 5 // DECLARATION + INITIALIZATION (most common)

const c = 99 // MUST be initialized at declaration
// const d;    // ❌ SyntaxError — const needs initialization
```

---

## 5. Scope

> **📝 Note:** Scope defines where a variable is accessible. Variables don't exist everywhere — they live in the scope they were declared in. Understanding scope prevents naming conflicts, accidental overwrites, and "variable not defined" errors.

> **💡 Description:** Scope is like rooms in a building. Global scope is the hallway — visible from everywhere. Block/function scope is a specific room — only visible inside. You can see the hallway from any room, but you can't see inside another room from a different room.

### Global Scope

```js
// Declared outside any block or function → accessible everywhere
let appVersion = '2.0'
const MAX_USERS = 1000

function show() {
  console.log(appVersion) // ✅ accessible
}
if (true) {
  console.log(MAX_USERS) // ✅ accessible
}
// ⚠️ var also attaches to window (pollutes global)
// let/const do NOT attach to window — safer
```

### Block Scope

> **📝 Note:** A "block" is any `{}`. `if`, `for`, `while`, and standalone `{}` all create blocks. `let` and `const` are contained within the block they're declared in. `var` ignores blocks (except function blocks).

```js
{
  let blockVar = 'only inside'
  var leaksOut = 'I escape!' // var ignores block
}
// console.log(blockVar); // ❌ ReferenceError
console.log(leaksOut) // ✅ "I escape!" — var leaked

for (let i = 0; i < 3; i++) {
  /* i only exists here */
}
// console.log(i); // ❌ ReferenceError
```

### Function Scope

```js
function fn() {
  const PI = 3.14 // function-scoped — private to fn
  let area = 10
  return area
}
// console.log(PI);   // ❌ ReferenceError
// console.log(area); // ❌ ReferenceError
```

### Scope Chain

> **📝 Note:** Variable lookup starts from the current scope and moves outward (inner → outer → global). Inner scopes see outer variables. Outer scopes CANNOT see inner variables.

```js
let global = 'global'
function outer() {
  let outerV = 'outer'
  function inner() {
    let innerV = 'inner'
    console.log(innerV) // ✅ own scope
    console.log(outerV) // ✅ parent scope
    console.log(global) // ✅ global scope
  }
  inner()
  // console.log(innerV); // ❌ can't look into child
}

// Scope summary
// var   → function-scoped (ignores blocks, respects functions)
// let   → block-scoped (respects ALL {})
// const → block-scoped (respects ALL {})
```

---

## 6. Hoisting & Temporal Dead Zone

> **📝 Note:** Before executing code, JavaScript's engine does a "scanning pass" — registering all declarations in memory. This pre-registration is hoisting. ONLY declarations are hoisted, not values. This is one of the most asked interview topics.

### `var` Hoisting — Initialized to `undefined`

```js
// What you write:
console.log(a) // undefined (not an error!)
var a = 5
console.log(a) // 5

// ── NOTE ─────────────────────────────────────────────
// JS processes it as if:
// var a;           ← declaration hoisted to top, value = undefined
// console.log(a);  ← undefined (exists but no value yet)
// a = 5;           ← assignment stays in place
// console.log(a);  ← 5
// ─────────────────────────────────────────────────────
// This silent undefined is WHY var is dangerous.
// You think you're before the variable, but JS says "undefined" — confusing!
```

### `let`/`const` Hoisting — Temporal Dead Zone (TDZ)

> **📝 Note:** `let` and `const` ARE hoisted but NOT initialized. They exist in memory in the TDZ — a state where they're registered but inaccessible. Accessing them in TDZ throws `ReferenceError`. This is better behavior: it catches "use before declare" bugs immediately.

```js
// Accessing let before initialization
console.log(b) // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 10 // TDZ ends here
console.log(b) // ✅ 10

// Proof TDZ is different from "undeclared":
let x = 'global'
{
  // If let wasn't hoisted, this would print "global" (from outer scope)
  // But it throws ReferenceError — proves inner x IS registered (in TDZ)
  // console.log(x); // ❌ ReferenceError — inner x is in TDZ
  let x = 'local'
  console.log(x) // "local"
}
```

### Function Hoisting

```js
// Function DECLARATION — fully hoisted (name + body)
sayHi() // ✅ "Hi!" — works before declaration!
function sayHi() {
  console.log('Hi!')
}

// Function EXPRESSION — NOT fully hoisted (variable in TDZ)
// sayBye(); // ❌ ReferenceError
const sayBye = () => console.log('Bye!')
sayBye() // ✅ only works after definition
```

### Hoisting Summary Table

> **📝 Note:** Memorize this — it's asked in almost every JavaScript interview.

| Type                   | Hoisted?           | Value in TDZ | Accessible Before Init? |
| ---------------------- | ------------------ | ------------ | ----------------------- |
| `var`                  | ✅                 | `undefined`  | ✅ (gets `undefined`)   |
| `let`                  | ✅                 | TDZ          | ❌ ReferenceError       |
| `const`                | ✅                 | TDZ          | ❌ ReferenceError       |
| `function` declaration | ✅                 | Full body    | ✅ works                |
| `function` expression  | Partial (var only) | TDZ          | ❌ ReferenceError       |

---

## 7. Data Types

> **📝 Note:** Every value in JavaScript has a type. Types determine what operations are valid. JavaScript has 8 data types split into two categories: Primitives (stored by value, 7 types) and References (stored by reference/address, effectively 1 type — object — which includes arrays and functions).

```
Primitive (7) — stored by VALUE — independent copies
├── string       "hello", 'world', `template`
├── number       42, 3.14, NaN, Infinity
├── boolean      true / false
├── null         null (intentional empty)
├── undefined    undefined (automatic empty)
├── symbol       Symbol("id") — unique identifier
└── bigint       9007199254740999n — large integers

Reference — stored by REFERENCE — shared memory
├── object       { key: value }
├── array        [1, 2, 3]   (typeof → "object")
└── function     function(){} (typeof → "function")
```

### String

> **💡 Description:** Three quoting options exist. Single and double quotes are identical. Template literals (backtick) are most powerful — they support embedding variables/expressions with `${}` and multi-line strings without escape characters.

```js
let name = 'Mohammad Abdul'
let age = 26

// ── NOTE ──────────────────────────────────────────
// Template literal advantages:
// 1. Embed any expression: ${expression}
// 2. Multi-line without \\n
// 3. Cleaner than string concatenation with +
// ─────────────────────────────────────────────────

console.log(`Name: ${name}, Age: ${age}`) // interpolation
console.log(`Next year: ${age + 1}`) // expression
console.log(`Is adult: ${age >= 18 ? 'yes' : 'no'}`) // ternary inside

// Key string methods
'  hello  '.trim() // "hello"
'hello'.toUpperCase() // "HELLO"
'hello world'.includes('world') // true
'hello'.slice(1, 3) // "el"
'a,b,c'.split(',') // ["a","b","c"]
'ha'.repeat(3) // "hahaha"
'hello'.length // 5
console.log(typeof name) // "string"
```

### Number

> **📝 Note:** JavaScript uses only ONE number type for both integers and decimals (64-bit IEEE 754 floating point). Key quirks: `0.1 + 0.2 !== 0.3` (floating point precision), `typeof NaN === "number"` (ironic), `NaN !== NaN` (NaN never equals itself).

```js
let n = 42,
  d = 3.14,
  neg = -5

// Special values
Infinity - // 1 / 0
  Infinity // -1 / 0
NaN // "abc" * 2 — invalid math result

// ── NOTE ──────────────────────────────────────────
// NaN quirks:
//   typeof NaN === "number"  — ironic but true
//   NaN !== NaN              — NaN ≠ itself (unique!)
//   Use Number.isNaN() to safely check for NaN
// Floating point quirk:
//   0.1 + 0.2 = 0.30000000000000004 (not exactly 0.3!)
//   Fix for display: (0.1 + 0.2).toFixed(2) → "0.30"
// ─────────────────────────────────────────────────

console.log(Number.isNaN(NaN)) // true ✅
console.log(NaN === NaN) // false ← gotcha!

// Math methods
Math.round(4.6) // 5
Math.floor(4.9) // 4
Math.ceil(4.1) // 5
Math.abs(-5) // 5
Math.max(1, 5, 3) // 5
Math.min(1, 5, 3) // 1
Math.pow(2, 10) // 1024
Math.sqrt(16) // 4
Math.random() // 0 to <1 random decimal
```

### Boolean

```js
let isLoggedIn = true
let isAdmin = false

// ── NOTE ──────────────────────────────────────────
// Booleans are most commonly produced by:
// - Comparison operators: >, <, ===, !==, >=, <=
// - Logical operators: &&, ||, !
// - Methods: .includes(), .some(), .every(), Array.isArray()
// They are the "yes/no" answers in every decision in your code.
// ─────────────────────────────────────────────────

console.log(5 > 3) // true
console.log(5 === '5') // false (strict — different types)
console.log(Boolean(0)) // false
console.log(Boolean([])) // true  ← empty array is TRUTHY
```

### null

> **📝 Note:** `null` is INTENTIONAL emptiness — you set it deliberately to mean "no value right now." `typeof null === "object"` is a famous historical bug from 1995 that was never fixed. Always check null with `=== null`, never with `typeof`.

```js
// ── NOTE ──────────────────────────────────────────
// When to use null:
// 1. Initialize a variable that will hold a real value later
// 2. Explicitly clear/remove a variable's value
// 3. Signal "no result" from a database lookup or search
// ─────────────────────────────────────────────────

let currentUser = null // no one logged in yet
currentUser = { id: 1, name: 'Mohammad Abdul' } // user logged in
currentUser = null // user logged out

console.log(typeof null) // "object" ← historical bug — null is NOT an object!
console.log(null === null) // true ✅ correct way to check
```

### undefined

> **💡 Description:** `undefined` is automatic emptiness — JavaScript's default for "no value was assigned." Unlike `null` which you set deliberately, `undefined` is set by the engine. You rarely set `undefined` yourself; use `null` for intentional emptiness.

```js
// ── NOTE ──────────────────────────────────────────
// undefined appears automatically in:
// 1. Declared variables without values:  let x;  → undefined
// 2. Missing function arguments:         fn()    → param is undefined
// 3. Functions with no return:           → returns undefined
// 4. Non-existent object properties:     obj.x   → undefined
// 5. Non-existent array indices:         arr[99] → undefined
// ─────────────────────────────────────────────────

let x // undefined
const obj = { name: 'Mohammad Abdul' }
console.log(obj.age) // undefined — property doesn't exist
console.log(typeof undefined) // "undefined"

// null vs undefined
console.log(null == undefined) // true  (loose — both "empty")
console.log(null === undefined) // false (strict — different types)
```

### Symbol

> **📝 Note:** Every `Symbol()` call creates a completely unique value — even with the same description. Symbols are used as object property keys to guarantee no collisions with any other property — even properties added by third-party libraries.

```js
const id1 = Symbol('id')
const id2 = Symbol('id')
console.log(id1 === id2) // false — always unique!

// ── NOTE ──────────────────────────────────────────
// Symbols as object keys:
// - Never clash with string keys — truly unique
// - Hidden from Object.keys(), for...in, JSON.stringify()
// - Only accessible if you hold the Symbol reference
// Use case: add metadata to objects safely without collision risk
// ─────────────────────────────────────────────────

const MY_ID = Symbol('userId')
const lib = { userId: 'lib-internal' }
lib[MY_ID] = 'my-safe-id' // won't overwrite lib.userId!
console.log(lib.userId) // "lib-internal" ✅
console.log(lib[MY_ID]) // "my-safe-id"   ✅
```

### BigInt

> **📝 Note:** Regular numbers lose precision beyond `Number.MAX_SAFE_INTEGER` (2^53 - 1). BigInt handles arbitrarily large integers with perfect precision. Create with `n` suffix or `BigInt()`. Cannot mix BigInt with regular Number in arithmetic.

```js
// Precision problem with regular number
console.log(9007199254740991 + 2) // 9007199254740992 ❌ (wrong!)

// BigInt solution
console.log(9007199254740991n + 2n) // 9007199254740993n ✅

// ── NOTE ──────────────────────────────────────────
// Cannot mix BigInt and Number: 42n + 1 → TypeError
// Always use 'n' suffix or BigInt() constructor
// typeof 42n → "bigint"
// ─────────────────────────────────────────────────
```

### Primitive vs Reference — Copy Behavior

> **📝 Note:** This is the most important concept in JavaScript data types and a top interview topic. Primitives are copied by VALUE (each variable has its own independent copy). References are copied by REFERENCE (variables share the same underlying data in memory).

```js
// ══ PRIMITIVE — copy by VALUE ══════════════════════
let a = 10
let b = a // b gets own copy of 10
b = 20
console.log(a) // 10 — a unchanged ✅

// ══ REFERENCE — copy by REFERENCE ══════════════════
// ── NOTE ──────────────────────────────────────────
// Both variables point to the SAME object/array in memory.
// Changing one changes the other because they share data.
// This is the #1 source of subtle bugs for beginners.
// ─────────────────────────────────────────────────

let arr1 = [1, 2, 3]
let arr2 = arr1 // arr2 points to SAME array
arr2.push(4)
console.log(arr1) // [1,2,3,4] ← ALSO changed! ❌

// ══ CORRECT WAYS TO COPY ════════════════════════════
// Shallow copy (for non-nested data)
let arr3 = [...arr1] // spread operator
let obj2 = { ...obj1 } // spread for objects

// Deep copy (for nested data)
let deep = JSON.parse(JSON.stringify(original)) // JSON method
let deep2 = structuredClone(original) // modern browsers
```

### typeof Operator

> **💡 Description:** `typeof` always returns a string. Two famous quirks to remember: `typeof null === "object"` (historical bug) and `typeof [] === "object"` (arrays are objects — use `Array.isArray()` instead).

```js
typeof 42 // "number"
typeof 'hello' // "string"
typeof true // "boolean"
typeof undefined // "undefined"
typeof null // "object"    ← BUG — null is NOT an object
typeof {} // "object"
typeof [] // "object"    ← use Array.isArray() for arrays
typeof function () {} // "function"
typeof Symbol() // "symbol"
typeof 42n // "bigint"
typeof NaN // "number"    ← NaN is type number (ironic)

// Safe alternatives
Array.isArray([]) // true  ✅ for arrays
null === null // true  ✅ for null
Number.isNaN(NaN) // true  ✅ for NaN
Number.isInteger(42) // true  ✅ for integers
```

### Truthy & Falsy

> **📝 Note:** Every JavaScript value has an inherent boolean character. Only **7 values are falsy** — everything else is truthy, including `[]` and `{}`. Knowing these by heart prevents common conditional bugs.

```js
// ── THE ONLY 7 FALSY VALUES ───────────────────────
false  0  -0  0n  ""  null  undefined  NaN

// ── EVERYTHING ELSE IS TRUTHY ─────────────────────
// Common truthy surprises:
Boolean([])       // true  ← empty array is TRUTHY!
Boolean({})       // true  ← empty object is TRUTHY!
Boolean("0")      // true  ← non-empty string is truthy
Boolean("false")  // true  ← non-empty string is truthy
Boolean(-1)       // true  ← negative numbers are truthy

// Practical use of truthy/falsy
let user = null;
if (user) { /* won't run */ } else { console.log("No user"); }

let arr = [];
if (arr) { console.log("Array exists!"); }    // runs — [] is truthy
if (arr.length) { console.log("Has items"); } // won't run — length 0 is falsy

// !! double-NOT to check truthy/falsy quickly
!!0        // false
!!""       // false
!!null     // false
!!42       // true
!![]       // true
```

### Type Coercion

> **📝 Note:** Type coercion is JavaScript's automatic conversion of types during operations. The `+` operator prefers string concatenation when any operand is a string. All other math operators force number conversion. Always use `===` instead of `==` to avoid coercion surprises.

```js
// ── DESCRIPTION ──────────────────────────────────
// + with string → string concatenation
// -, *, /, % → always converts to number
// == coerces types before comparing → unpredictable
// === never coerces → always predictable (use this!)
// ─────────────────────────────────────────────────

'5' + 3 // "53"   (+ prefers string)
3 + 2 + '5' // "55"   (3+2=5 first, then 5+"5"="55")
'5' - 3 // 2      (- forces number)
'abc' - 1 // NaN    ("abc" can't convert)
true + 1 // 2      (true → 1)
false + 1 // 1      (false → 0)
null + 1 // 1      (null → 0)

// == coercion dangers
0 == false // true   — both become 0
'5' == 5 // true   — string coerced
null == undefined // true — special case
null == 0 // false  — null only equals undefined loosely

// Explicit conversion (safe and clear)
Number('42') // 42
String(42) // "42"
Boolean(0) // false
parseInt('42px') // 42
parseFloat('3.14em') // 3.14
```

---

## 8. Operators

> **📝 Note:** Operators are the verbs of JavaScript — they perform actions on values. Knowing operator behavior in depth — especially `==` vs `===`, `||` vs `??`, and pre vs post increment — is essential for both writing correct code and passing interviews.

### Arithmetic Operators

> **💡 Description:** The modulus `%` operator returns the REMAINDER after division. It's used constantly in algorithms for: checking even/odd (`n%2`), divisibility checks (`n%5===0`), cyclic/wrapping patterns, and isolating digits.

```js
let a = 10,
  b = 3
console.log(a + b) // 13
console.log(a - b) // 7
console.log(a * b) // 30
console.log(a / b) // 3.3333...
console.log(a % b) // 1  ← remainder: 10 ÷ 3 = 3 remainder 1
console.log(a ** b) // 1000 ← 10³ (exponentiation, ES2016)

// ── MODULUS USE CASES ─────────────────────────────
// Even/odd check
n % 2 === 0 // true if even
n % 2 !== 0 // true if odd

// Divisibility
n % 5 === 0 // true if n is multiple of 5

// Cyclic index (wrap around array)
const colors = ['red', 'green', 'blue']
colors[i % colors.length] // cycles: 0,1,2,0,1,2,...
```

### Assignment Operators

> **📝 Note:** Assignment operators are shorthand — `x += 5` means `x = x + 5`. All arithmetic operators have assignment versions. ES2021 added logical assignment: `??=`, `||=`, `&&=`.

```js
let x = 10
x += 5 // 15  (x = x + 5)
x -= 3 // 12
x *= 2 // 24
x /= 4 // 6
x %= 4 // 2   (x = x % 4)
x **= 3 // 8   (x = x ** 3)

// ES2021 logical assignment
let a = null
a ??= 'default' // assigns if null/undefined → "default"
let b = 0
b ||= 10 // assigns if falsy — b becomes 10
b &&= 20 // assigns if truthy — b becomes 20
```

### Comparison Operators

> **📝 Note:** ALWAYS use `===` in production code. `==` performs type coercion producing counterintuitive results. There is almost no case where `==` is safer or clearer than `===`.

```js
// ── STRICT (always use these) ─────────────────────
5 === 5 // true  (same value, same type)
5 === '5' // false (different types)
null === null // true
undefined === undefined // true
NaN === NaN // false ← NaN is never equal to itself!

// ── LOOSE (avoid — type coercion happens) ─────────
5 == '5' // true  — string → number
0 == false // true  — both become 0
null == undefined // true — special case
'' == false // true  — both become 0

// Relational
5 > 3 // true
5 < 3 // false
5 >= 5 // true
'a' < 'b' // true (lexicographic/alphabetical)
```

### Logical Operators & Short-Circuit Evaluation

> **📝 Note:** Logical operators return ACTUAL VALUES, not just `true`/`false`. `&&` returns the first falsy value or the last value. `||` returns the first truthy value or the last value. `??` (nullish coalescing) is like `||` but only triggers for `null`/`undefined` — not for `0` or `""`.

```js
// ── AND (&&) → first falsy, or last if all truthy ──
0 && 'hi' // 0       (0 is falsy — stop here)
'hi' && 'bye' // "bye"   (both truthy — return last)
null && 'x' // null

// ── OR (||) → first truthy, or last if all falsy ───
0 || 'hi' // "hi"    (0 falsy — try next)
'hi' || 'bye' // "hi"    (truthy — stop here)
null || 0 // 0       (both falsy — return last)

// ── NULLISH COALESCING (??) ─────────────────────────
// Returns right side ONLY for null/undefined (not 0, "", false)
null ?? 'default' // "default"
undefined ?? 'default' // "default"
0 ?? 'default' // 0   ← 0 is preserved! (different from ||)
'' ?? 'default' // ""  ← "" is preserved!

// ── PRACTICAL PATTERNS ────────────────────────────
// Default value (use ?? to preserve 0 and "")
function setScore(score) {
  return score ?? 0 // only default if score is null/undefined
}

// Guard with &&
let user = { isAdmin: true }
user.isAdmin && console.log('Admin!') // runs only if isAdmin is truthy

// Optional execution with &&
user && doSomethingWithUser(user) // only calls fn if user exists
```

### Increment & Decrement

> **📝 Note:** The position of `++`/`--` matters when the result is used in an expression. Pre (`++x`) → increment first, return new value. Post (`x++`) → return current value, then increment.

```js
let a = 5
console.log(a++) // 5 ← uses current value, THEN increments (a→6)
console.log(a) // 6

console.log(++a) // 7 ← increments FIRST (a→7), then uses
console.log(a) // 7

// ── INTERVIEW TRICK ───────────────────────────────
let x = 5
let y = x++ + ++x
// x++ → use 5, x becomes 6
// ++x → x becomes 7, use 7
// y = 5 + 7 = 12
console.log(y) // 12
console.log(x) // 7
```

### Ternary Operator

> **💡 Description:** The only JavaScript operator with 3 operands: `condition ? valueIfTrue : valueIfFalse`. It is an EXPRESSION (returns a value) unlike `if` which is a STATEMENT. Perfect for conditional assignments and JSX in React.

```js
// Syntax: condition ? ifTrue : ifFalse
let age = 20
let status = age >= 18 ? 'Adult' : 'Minor' // "Adult"

// In template literal
console.log(`Score: ${75 >= 40 ? 'Pass' : 'Fail'}`)

// Chained (max 2-3 levels)
let marks = 82
let grade = marks >= 90 ? 'A' : marks >= 75 ? 'B' : marks >= 60 ? 'C' : 'F'
console.log(grade) // "B"
```

---

## 9. Control Flow

> **📝 Note:** Control flow is what makes programs intelligent. Without it, code executes straight from top to bottom doing the same thing every run. Control flow allows your program to make decisions and respond differently based on data.

### if / else if / else

> **💡 Description:** Conditions are evaluated top to bottom. The FIRST truthy condition wins — its block runs and all others are skipped. Only ONE branch executes per chain. If no condition matches and there's no `else`, nothing runs.

```js
let temp = 28
if (temp >= 40) {
  console.log('Extremely hot')
} else if (temp >= 30) {
  console.log('Hot')
} else if (temp >= 20) {
  console.log('Warm') // ← this runs (28 >= 20, and no higher matched)
} else {
  console.log('Cold')
}

// Truthy/falsy in conditions
let name = ''
if (name) {
  console.log('Hello,', name) // won't run — "" is falsy
} else {
  console.log('Enter your name') // runs
}
```

### Early Return Pattern (Guard Clauses)

> **📝 Note:** Instead of deeply nested if-else (pyramid of doom), check for edge cases first and `return` immediately. The main logic at the bottom stays clean and flat. This is a professional coding style used by experienced developers.

```js
// ❌ Nested (hard to read — pyramid of doom)
function processPayment(amount, balance, verified) {
  if (amount > 0) {
    if (balance >= amount) {
      if (verified) {
        return 'Payment of ' + amount + ' successful'
      } else {
        return 'Account not verified'
      }
    } else {
      return 'Insufficient balance'
    }
  } else {
    return 'Invalid amount'
  }
}

// ✅ Early return (flat, readable, professional)
function processPayment(amount, balance, verified) {
  if (amount <= 0) return 'Invalid amount'
  if (balance < amount) return 'Insufficient balance'
  if (!verified) return 'Account not verified'
  return 'Payment of ' + amount + ' successful' // happy path
}
```

### switch / case

> **📝 Note:** `switch` uses strict equality (`===`) internally. `break` is REQUIRED after each case to prevent fall-through. Intentional fall-through (multiple cases sharing one block) is valid. `default` runs when no case matches.

```js
let day = 'Saturday'
switch (day) {
  case 'Monday':
  case 'Tuesday':
  case 'Wednesday':
  case 'Thursday':
  case 'Friday':
    console.log('Workday')
    break
  case 'Saturday':
  case 'Sunday':
    console.log('Weekend!') // ← runs
    break
  default:
    console.log('Invalid day')
}

// ⚠️ Without break — accidental fall-through
switch (2) {
  case 1:
    console.log('One')
  case 2:
    console.log('Two') // runs
  case 3:
    console.log('Three') // ALSO runs (no break!)
}
// Output: Two, Three — probably not intended!
```

---

## 10. Loops

> **📝 Note:** Loops automate repetition — one of the most powerful tools in programming. Choosing the right loop type matters. The core question: do you know HOW MANY times to repeat (→ `for`) or do you only know WHEN TO STOP (→ `while`)?

### `for` Loop

> **💡 Description:** Packs initialization, condition check, and update into one line. Perfect when you know the exact start, end, and step. All three parts are optional (but omitting condition creates infinite loop).

```js
// Basic count up
for (let i = 1; i <= 5; i++) {
  console.log(i) // 1,2,3,4,5
}

// Count down
for (let i = 10; i >= 1; i--) {
  console.log(i)
}

// Skip values (step by 2)
for (let i = 0; i <= 20; i += 2) {
  console.log(i)
} // 0,2,4,...20

// Sum 1 to 100
let sum = 0
for (let i = 1; i <= 100; i++) sum += i
console.log(sum) // 5050

// Nested for (row x column pattern)
for (let i = 1; i <= 3; i++) {
  let row = ''
  for (let j = 1; j <= 3; j++) {
    row += `(${i},${j}) `
  }
  console.log(row)
}
```

### `while` Loop

> **📝 Note:** Use `while` when you don't know the number of iterations — only the stopping condition. CRITICAL: always ensure something inside the loop will eventually make the condition false. Forgetting this creates an infinite loop.

```js
// Basic
let i = 1
while (i <= 5) {
  console.log(i)
  i++ // ← CRITICAL: must change condition eventually
}

// Count digits in a number
function countDigits(n) {
  if (n === 0) return 1
  n = Math.abs(n)
  let count = 0
  while (n > 0) {
    n = Math.floor(n / 10) // remove last digit
    count++
  }
  return count
}
console.log(countDigits(12345)) // 5
console.log(countDigits(0)) // 1
```

### `do...while` Loop

> **💡 Description:** Body executes FIRST, then condition is checked. Guarantees at least one execution. Classic use case: show a menu or form at least once, then repeat if needed.

```js
let count = 1
do {
  console.log(count) // always runs at least once
  count++
} while (count <= 5)

// Even if condition starts false, runs once
let n = 100
do {
  console.log(n) // prints 100 — runs once even though 100 < 5 is false
  n++
} while (n < 5)
```

### `break` and `continue`

> **📝 Note:** `break` exits the loop entirely. `continue` skips the current iteration and jumps to the next one. Both prevent unnecessary processing and make loops more efficient.

```js
// break — stop when first target found
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log('First multiple of 7:', i) // 7
    break // exit loop
  }
}

// continue — skip multiples of 3
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0) continue // skip to next iteration
  process.stdout.write(i + ' ')
}
// 1 2 4 5 7 8 10 11 13 14

// First 5 primes using break + continue
function isPrime(n) {
  if (n < 2) return false
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false
  }
  return true
}
let found = 0
for (let i = 2; found < 5; i++) {
  if (!isPrime(i)) continue
  console.log(i)
  found++
}
// 2, 3, 5, 7, 11
```

### `for...of` and `for...in`

> **📝 Note:** `for...of` iterates over VALUES of iterables (arrays, strings, Sets, Maps). `for...in` iterates over KEYS of objects. NEVER use `for...in` on arrays — it may include inherited properties and doesn't guarantee numeric order.

```js
// for...of — VALUES of array
let fruits = ['apple', 'banana', 'mango']
for (let fruit of fruits) {
  console.log(fruit) // apple, banana, mango
}

// for...of with index using .entries()
for (let [idx, fruit] of fruits.entries()) {
  console.log(`${idx}: ${fruit}`) // 0: apple, 1: banana, 2: mango
}

// for...of — characters of string
for (let char of 'Hello') {
  console.log(char) // H, e, l, l, o
}

// for...in — KEYS of plain object
let user = { name: 'Mohammad Abdul', age: 26, city: 'Bhopal' }
for (let key in user) {
  console.log(`${key}: ${user[key]}`)
}
// name: Mohammad Abdul, age: 26, city: Bhopal
```

---

## 11. Functions

> **📝 Note:** Functions are the most important building block in JavaScript. They enable reuse, abstraction, encapsulation, and every advanced pattern — closures, callbacks, promises, async/await. Time spent mastering functions is the best investment in JavaScript learning.

> **💡 Description:** A function is a named, reusable block of code. Think of it as a recipe: you write it once, then "cook" (call) it whenever needed, with whatever "ingredients" (arguments) are appropriate. The recipe (function definition) and the act of cooking (calling) are separate.

### Function Declaration

> **📝 Note:** Fully hoisted — can be called before the declaration appears in code. The safest form for utility functions used throughout a file.

```js
// ── NOTE ──────────────────────────────────────────
// Function declarations are FULLY hoisted.
// Both the name and body are moved to top of scope.
// This means you can call it BEFORE its definition.
// ─────────────────────────────────────────────────

// Call before declaration (hoisting)
console.log(add(3, 4)) // 7 ✅ works!

function add(a, b) {
  return a + b
}

// With default parameters
function greet(name = 'Guest', greeting = 'Hello') {
  return `${greeting}, ${name}!`
}
greet() // "Hello, Guest!"
greet('Mohammad Abdul') // "Hello, Mohammad Abdul!"
greet('Mohammad Abdul', 'Hi') // "Hi, Mohammad Abdul!"
```

### Function Expression

> **📝 Note:** A function stored in a variable. NOT hoisted (follows `let`/`const` rules). Must be defined before use. Can be anonymous (no name after `function`) or named (name only visible inside for recursion).

```js
// Anonymous
const multiply = function (a, b) {
  return a * b
}
console.log(multiply(3, 4)) // 12

// Named (name usable inside for recursion)
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1)
}
console.log(factorial(5)) // 120

// ❌ Cannot call before definition
// console.log(square(5)); // ReferenceError
const square = function (x) {
  return x * x
}
console.log(square(5)) // 25 ✅
```

### Arrow Functions

> **📝 Note:** Modern, concise syntax. Key differences from regular functions: no own `this` (uses enclosing scope's `this`), no `arguments` object, cannot be used as constructor. Best for: callbacks, array method callbacks, short utility functions. Avoid for: object methods.

```js
// ── SYNTAX FORMS ─────────────────────────────────
const add = (a, b) => a + b // implicit return
const square = (x) => x * x // single param — parens optional
const greet = () => 'Hello!' // no params
const mkUser = (n, a) => ({ name: n, age: a }) // returning object literal

// Arrow functions in array methods (most common use)
const nums = [1, 2, 3, 4, 5]
nums.map((n) => n * 2) // [2,4,6,8,10]
nums.filter((n) => n % 2 === 0) // [2,4]
nums.reduce((a, b) => a + b, 0) // 15

// ── NOTE: this binding ────────────────────────────
// Arrow: no own 'this' — uses outer this
// Regular: has its own 'this' — use for object methods
const obj = {
  name: 'Mohammad Abdul',
  arrowMethod: () => `Hi ${this.name}`, // ❌ this.name = undefined
  regularMethod() {
    return `Hi ${this.name}`
  }, // ✅ this.name = "Mohammad Abdul"
}
```

### Parameters: Default, Rest, Spread

```js
// DEFAULT PARAMETERS
function createCard(title = 'Untitled', color = 'blue', size = 'md') {
  return { title, color, size }
}
createCard() // {title:"Untitled",color:"blue",size:"md"}
createCard('Hello', 'red') // {title:"Hello",color:"red",size:"md"}

// REST PARAMETERS (...) — collect remaining args into a real Array
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0)
}
sum(1, 2, 3) // 6
sum(1, 2, 3, 4, 5) // 15

// Mix: normal params + rest (rest MUST be last)
function logAll(prefix, ...messages) {
  messages.forEach((m) => console.log(`[${prefix}] ${m}`))
}
logAll('INFO', 'Server started', 'Port 3000') // [INFO] Server started, [INFO] Port 3000

// SPREAD in function calls
Math.max(...[3, 1, 4, 1, 5, 9]) // 9
const add3 = (a, b, c) => a + b + c
add3(...[1, 2, 3]) // 6
```

### Closures

> **📝 Note:** A closure is a function that retains access to variables from its outer scope AFTER the outer function has finished executing. The inner function holds a live reference (not a copy) to outer variables. This enables private state, factory functions, and stateful callbacks.

> **💡 Description:** Backpack analogy: when an inner function is created, it "packs" all accessible outer variables into its backpack. Even after the outer function finishes, the inner function still has its backpack and can use/modify those variables on every call.

```js
// Basic closure
function makeCounter() {
  let count = 0 // private variable

  return function () {
    // inner function forms closure
    count++
    return count
  }
}

const counter = makeCounter() // outer fn done, but count persists!
console.log(counter()) // 1
console.log(counter()) // 2
console.log(counter()) // 3

// Each call to makeCounter creates independent closure
const c1 = makeCounter() // own count = 0
const c2 = makeCounter() // own count = 0
c1()
c1() // c1.count = 2
c2() // c2.count = 1 — independent! ✅

// ── REAL-WORLD EXAMPLE: private bank account ─────
function createAccount(initial) {
  let balance = initial // private — not accessible outside

  return {
    deposit(n) {
      balance += n
      return balance
    },
    withdraw(n) {
      balance = Math.max(0, balance - n)
      return balance
    },
    getBalance() {
      return balance
    },
  }
}

const acc = createAccount(1000)
acc.deposit(500) // 1500
acc.withdraw(200) // 1300
// acc.balance → undefined (truly private!) ✅

// ── CLOSURE FACTORY ─────────────────────────────
function createDiscount(pct) {
  return (price) => +(price * (1 - pct / 100)).toFixed(2)
}
const apply10 = createDiscount(10)
const apply20 = createDiscount(20)
console.log(apply10(1000)) // 900
console.log(apply20(1000)) // 800
```

### Higher Order Functions

> **📝 Note:** A Higher Order Function (HOF) is any function that accepts a function as an argument AND/OR returns a function. Built-in HOFs: `map`, `filter`, `reduce`, `forEach`, `sort`, `setTimeout`, `setInterval`, `addEventListener`. Writing your own HOFs is a key skill.

```js
// HOF that TAKES a function (callback pattern)
function applyToAll(arr, fn) {
  return arr.map(fn)
}
applyToAll([1, 2, 3], (n) => n * 2) // [2,4,6]
applyToAll([1, 2, 3], (n) => n ** 2) // [1,4,9]

// HOF that RETURNS a function (factory pattern)
function createMultiplier(factor) {
  return (n) => n * factor // closure over factor
}
const double = createMultiplier(2)
const triple = createMultiplier(3)
double(5) // 10
triple(5) // 15

// HOF that does BOTH (decorator pattern)
function withLogging(fn) {
  return function (...args) {
    console.log(`Calling ${fn.name} with:`, args)
    const result = fn(...args)
    console.log(`Result:`, result)
    return result
  }
}
const loggedAdd = withLogging((a, b) => a + b)
loggedAdd(3, 4)
// "Calling  with: [3, 4]"
// "Result: 7"
```

### Pure Functions

> **📝 Note:** A pure function always produces the same output for the same input and has no side effects (doesn't modify external state, no I/O). Pure functions are predictable, testable, and safe to call anywhere. Impure functions have side effects — they modify external state or perform I/O.

```js
// PURE ✅ — same input → same output, no external changes
const add = (a, b) => a + b
const getFullName = (first, last) => `${first} ${last}`
const addUser = (users, user) => [...users, user] // returns NEW array

// IMPURE ❌ — modifies external state (side effect)
let total = 0
function addToTotal(n) {
  total += n // side effect — changes external variable
  return total // output depends on external state
}

function logMessage(msg) {
  console.log(msg) // side effect — I/O operation
}

// ── NOTE ──────────────────────────────────────────
// Pure functions:
// - Easy to test (no mocking needed)
// - Safe to run multiple times (idempotent)
// - Safe to run in parallel (no race conditions)
// - Can be memoized/cached
// ─────────────────────────────────────────────────
```

### IIFE

> **💡 Description:** An IIFE (Immediately Invoked Function Expression) runs the moment it's created. Creates a private scope — variables inside are invisible outside. Used before ES6 modules to create isolated code; still useful for initialization code and the module pattern.

```js
// Syntax: (function() { ... })()  or  (() => { ... })()
;(function () {
  let private = 'invisible outside'
  console.log('IIFE ran!')
})()
// private is NOT accessible here

// With parameters
;((name, year) => {
  console.log(`Hello ${name}, welcome to ${year}!`)
})('Mohammad Abdul', 2024)

// Module pattern — private state
const counter = (function () {
  let count = 0 // private
  return {
    inc: () => ++count,
    dec: () => --count,
    get: () => count,
    reset: () => {
      count = 0
    },
  }
})()

counter.inc() // 1
counter.inc() // 2
// count is inaccessible directly ✅
```

---

## 12. Arrays

> **📝 Note:** Arrays are the most-used data structure in JavaScript. They are ordered, dynamic (grow/shrink automatically), can hold mixed types, and come with dozens of powerful built-in methods. Mastering array methods — especially the functional trio `map`/`filter`/`reduce` — is essential for modern JavaScript development.

### Creating & Accessing

> **💡 Description:** Arrays use zero-based indexing (first element = index 0). Accessing a non-existent index returns `undefined` without error. Arrays are reference types — assigning copies the reference, not the data.

```js
let fruits = ['apple', 'banana', 'mango']
//  index:     0         1          2

console.log(fruits[0]) // "apple" (first)
console.log(fruits[fruits.length - 1]) // "mango" (last — always works)
console.log(fruits[99]) // undefined (no error)
console.log(fruits.length) // 3

// Modify
fruits[1] = 'grape'
console.log(fruits) // ["apple", "grape", "mango"]

// Mixed types (allowed)
let mixed = [42, 'hello', true, null, { id: 1 }, [1, 2]]
```

### Add & Remove Methods

> **📝 Note:** `push`/`pop` operate at the END — O(1) performance. `unshift`/`shift` operate at the BEGINNING — O(n) (must re-index all elements). For performance-critical code with large arrays, prefer push/pop.

```js
let arr = [2, 3, 4]
arr.push(5) // add to end   → [2,3,4,5]  returns new length
arr.pop() // remove end   → [2,3,4]    returns removed: 5
arr.unshift(1) // add to start → [1,2,3,4]  returns new length
arr.shift() // remove start → [2,3,4]    returns removed: 1

// splice — DESTRUCTIVE — modify original
// splice(startIndex, deleteCount, ...itemsToInsert)
let a = [1, 2, 3, 4, 5]
let removed = a.splice(1, 2) // remove 2 at index 1 → returns [2,3]
console.log(a) // [1,4,5] — original MODIFIED

a.splice(1, 0, 2, 3) // insert 2,3 at index 1, remove 0
console.log(a) // [1,2,3,4,5] — restored

// slice — NON-DESTRUCTIVE — returns copy
// slice(startIndex, endIndex) — endIndex NOT included
let b = [1, 2, 3, 4, 5]
console.log(b.slice(1, 4)) // [2,3,4] — b unchanged!
console.log(b.slice(-2)) // [4,5]   — last 2 elements
console.log(b.slice(1, -1)) // [2,3,4] — skip first and last
```

### Searching Methods

```js
let nums = [10, 20, 30, 20, 50]

nums.indexOf(20) // 1 (first occurrence, -1 if not found)
nums.lastIndexOf(20) // 3 (last occurrence)
nums.includes(30) // true
nums.includes(99) // false

nums.find((n) => n > 25) // 30 (first element matching)
nums.findIndex((n) => n > 25) // 2 (index of first match)

nums.some((n) => n > 40) // true (any match?)
nums.every((n) => n > 5) // true (all match?)
nums.every((n) => n > 20) // false (10 and 20 fail)
```

### map, filter, reduce — The Power Trio

> **📝 Note:** These three methods are the foundation of functional array processing. All three leave the original array UNCHANGED. All three accept a callback. Understanding when to use which one — and chaining them — is a key interview skill.

```js
// ── NOTE ──────────────────────────────────────────
// map    → transform each element → new array, SAME length
// filter → keep matching elements → new array, SHORTER length
// reduce → combine all elements   → SINGLE value (any type)
//
// All three: non-mutating, return new value, accept callback(element, index, array)
// ─────────────────────────────────────────────────

const nums = [1, 2, 3, 4, 5]

// MAP — transform
const doubled = nums.map((n) => n * 2) // [2,4,6,8,10]
const squared = nums.map((n) => n ** 2) // [1,4,9,16,25]
console.log(nums) // [1,2,3,4,5] — UNCHANGED

// FILTER — keep matching
const evens = nums.filter((n) => n % 2 === 0) // [2,4]
const big = nums.filter((n) => n > 3) // [4,5]

// REDUCE — combine to one value
const sum = nums.reduce((acc, n) => acc + n, 0) // 15
const max = nums.reduce((a, b) => (a > b ? a : b)) // 5
const product = nums.reduce((a, b) => a * b, 1) // 120

// Count occurrences (reduce → object)
const words = ['a', 'b', 'a', 'c', 'b', 'a']
const freq = words.reduce((acc, w) => {
  acc[w] = (acc[w] || 0) + 1
  return acc
}, {}) // { a:3, b:2, c:1 }

// ── CHAINING ─────────────────────────────────────
const result = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  .filter((n) => n % 2 === 0) // [2,4,6,8,10]
  .map((n) => n ** 2) // [4,16,36,64,100]
  .reduce((a, b) => a + b, 0) // 220
```

### forEach, sort, flat, join

```js
// forEach — iterate (NO return value, side effects only)
;['a', 'b', 'c'].forEach((v, i) => console.log(i, v))
// NOTE: forEach always returns undefined — don't try to use its return value

// sort — MUTATES original array
;['banana', 'apple', 'cherry'].sort() // alphabetical ✅
;[10, 2, 100].sort() // [10,100,2] ❌ (alphabetical!)
;[10, 2, 100].sort((a, b) => a - b) // [2,10,100] ✅ ascending
;[10, 2, 100].sort((a, b) => b - a) // [100,10,2] ✅ descending
// sort objects by property:
users.sort((a, b) => a.age - b.age) // by age ascending

// flat — flatten nested arrays
;[1, [2, [3, [4]]]].flat() // [1,2,[3,[4]]] — 1 level
;[1, [2, [3, [4]]]].flat(2) // [1,2,3,[4]]   — 2 levels
;[1, [2, [3, [4]]]].flat(Infinity) // [1,2,3,4]     — all levels

// join — array to string
;['H', 'a', 'r', 's', 'h'].join('') // "Mohammad Abdul"
;[1, 2, 3].join(', ') // "1, 2, 3"
;[1, 2, 3].join('-') // "1-2-3"
```

### Destructuring & Spread

```js
// Array destructuring — by POSITION
const [first, second, ...rest] = [10, 20, 30, 40, 50]
console.log(first) // 10
console.log(second) // 20
console.log(rest) // [30, 40, 50]

const [a, , c] = [1, 2, 3] // skip index 1
const [x = 0, y = 0, z = 0] = [5] // defaults: x=5, y=0, z=0

// Elegant variable swap
let p = 1,
  q = 2
;[p, q] = [q, p] // p=2, q=1

// Spread
const arr1 = [1, 2, 3],
  arr2 = [4, 5, 6]
const copy = [...arr1] // shallow copy — independent
const merged = [...arr1, ...arr2] // [1,2,3,4,5,6]
const extra = [0, ...arr1, 4] // [0,1,2,3,4]
Math.max(...arr1) // 3 — spread as args
```

---

## 13. Objects

> **📝 Note:** Objects are the foundation of JavaScript. Almost everything in the language is an object or behaves like one. Objects model real-world entities by grouping related data (properties) and functionality (methods). Understanding objects — including copying, iteration, destructuring, and optional chaining — is essential.

### Creating Objects & Property Access

> **💡 Description:** Properties have string keys and any-type values. Dot notation is standard. Bracket notation is required for dynamic keys (stored in variables), keys with special characters, or keys that aren't valid identifiers.

```js
const user = {
  name: 'Mohammad Abdul',
  age: 26,
  isAdmin: true,
  address: { city: 'Bhopal', country: 'India' }, // nested object
  hobbies: ['coding', 'chess'], // array value
  greet() {
    return `Hi, I'm ${this.name}`
  }, // method
}

// Shorthand: when key name === variable name
let name = 'Mohammad Abdul',
  age = 26
const person = { name, age } // { name: "Mohammad Abdul", age: 26 }

// Dot notation
console.log(user.name) // "Mohammad Abdul"
console.log(user.address.city) // "Bhopal" (nested)
console.log(user.greet()) // "Hi, I'm Mohammad Abdul"

// Bracket notation — dynamic access
let prop = 'name'
console.log(user[prop]) // "Mohammad Abdul" — dynamic key
console.log(user['first-name']) // keys with special chars

// Add, update, delete
user.phone = '9876543210' // add
user.age = 27 // update
delete user.phone // remove

// Check existence
'name' in user // true (own + inherited)
user.hasOwnProperty('name') // true (own only)
```

### Optional Chaining & Nullish Coalescing

> **📝 Note:** `?.` returns `undefined` instead of throwing `TypeError` when accessing properties on `null`/`undefined`. `??` uses the right side ONLY for `null`/`undefined` — unlike `||` which triggers for ALL falsy values (including `0` and `""`).

```js
// ── OPTIONAL CHAINING (?.) ────────────────────────
const data = null
// data.user.name  // ❌ TypeError: Cannot read 'user' of null

data?.user?.name // undefined ✅ — no error

// With methods
user?.greet?.() // calls greet if it exists
user?.missing?.() // undefined — missing not called

// ── NULLISH COALESCING (??) ───────────────────────
// ── NOTE ──────────────────────────────────────────
// || triggers for ALL falsy: false, 0, "", null, undefined, NaN
// ?? triggers ONLY for: null, undefined
// Use ?? when 0 or "" are valid values you want to preserve!
// ─────────────────────────────────────────────────

const count = 0
count || 10 // 10 ❌ — 0 treated as falsy (may not want this)
count ?? 10 // 0  ✅ — 0 is preserved

// Combine ?. and ??
const city = user?.address?.city ?? 'Unknown city'
const phone = user?.contact?.phone ?? 'No phone'
```

### Object Methods

```js
const user = { name: 'Mohammad Abdul', age: 26, city: 'Bhopal' }

// Static Object methods
Object.keys(user) // ["name","age","city"]  — array of keys
Object.values(user) // ["Mohammad Abdul",26,"Bhopal"]  — array of values
Object.entries(user) // [["name","Mohammad Abdul"],["age",26],["city","Bhopal"]]

// Iterate with Object.entries
Object.entries(user).forEach(([key, value]) => {
  console.log(`${key}: ${value}`)
})

// Object.assign — merge into target (mutates target)
const merged = Object.assign({}, defaults, userPrefs) // non-destructive

// Object.freeze — prevent all changes (SHALLOW only)
const CONFIG = Object.freeze({ debug: false, api: 'v1' })
CONFIG.debug = true // silently fails — debug still false
// NOTE: nested objects INSIDE a frozen object are still mutable
```

### Destructuring & Spread

```js
const user = { name: 'Mohammad Abdul', age: 26, city: 'Bhopal', country: 'India' }

// Basic — extract by KEY name
const { name, age } = user

// Rename: { originalKey: newName }
const { name: firstName } = user
console.log(firstName) // "Mohammad Abdul"

// Default values
const { phone = 'N/A' } = user
console.log(phone) // "N/A" — not in user, uses default

// Rest — grab remaining
const { city, ...others } = user
console.log(others) // { name:"Mohammad Abdul", age:26, country:"India" }

// Function parameter destructuring (extremely common in React)
function displayUser({ name, age, city = 'Unknown' }) {
  return `${name}, ${age}, ${city}`
}
displayUser(user) // "Mohammad Abdul, 26, Bhopal"

// Object spread — copy and merge
const copy = { ...user } // shallow copy
const merged = { ...defaults, ...user } // user overrides defaults
const updated = { ...user, age: 27 } // create updated version
```

### Shallow vs Deep Clone

> **📝 Note:** Spread creates SHALLOW copies — top-level properties are independent, but nested objects/arrays still share references. For fully independent copies of nested data, use JSON or `structuredClone`.

```js
const orig = { name: 'Mohammad Abdul', prefs: { theme: 'dark' } }

// Shallow — nested still shared
const shallow = { ...orig }
shallow.name = 'Hamid' // ✅ top-level independent
shallow.prefs.theme = 'light' // ❌ changes original too!
console.log(orig.prefs.theme) // "light" — affected!

// Deep — fully independent
const deep = JSON.parse(JSON.stringify(orig))
// ⚠️ JSON limitations: drops functions, undefined, Symbol, special Date handling
deep.prefs.theme = 'blue'
console.log(orig.prefs.theme) // "dark" ✅ — safe!

// Modern deep clone (handles more types)
const deep2 = structuredClone(orig)
deep2.prefs.theme = 'red'
console.log(orig.prefs.theme) // "dark" ✅
```

---

## 14. Interview Questions & Answers

> **📝 Note:** These are the most commonly asked JavaScript questions at junior to senior-level interviews. For each question, understand the WHY behind the answer — interviewers want depth of understanding, not just memorized answers.

---

**Q1. What is the difference between `var`, `let`, and `const`?**

| Feature         | `var`             | `let`         | `const`        |
| --------------- | ----------------- | ------------- | -------------- |
| Scope           | Function          | Block         | Block          |
| Hoisting        | Yes → `undefined` | Yes → TDZ     | Yes → TDZ      |
| Re-declare      | ✅                | ❌            | ❌             |
| Reassign        | ✅                | ✅            | ❌ (reference) |
| `window` attach | ✅                | ❌            | ❌             |
| Use when        | Never             | Value changes | Default        |

```js
var x = 1
var x = 2 // ✅ re-declare allowed
let y = 1 // let y = 2;  // ❌ SyntaxError
const z = 1 // z = 2;    // ❌ TypeError
```

---

**Q2. What is hoisting? How does it work for `var`, `let`, and function declarations?**

Hoisting is JavaScript's pre-execution phase where all declarations are registered in memory before any code runs.

- **`var`** → hoisted, initialized to `undefined`. Accessible before declaration (gets `undefined`).
- **`let`/`const`** → hoisted but in TDZ. Accessing before declaration → `ReferenceError`.
- **`function` declaration** → fully hoisted (name + body). Callable before it appears.
- **`function` expression** → variable hoisted (TDZ if `let`/`const`). Not callable before.

```js
console.log(a) // undefined — var hoisted with undefined
var a = 5

// console.log(b); // ReferenceError — let in TDZ
let b = 10

sayHi() // ✅ works — fully hoisted
function sayHi() {
  console.log('Hi!')
}
```

---

**Q3. What is the Temporal Dead Zone (TDZ)?**

The TDZ is the period between the start of a block scope and the point where a `let`/`const` variable is initialized. During TDZ, the variable is registered in memory but cannot be accessed — attempting to throws `ReferenceError`. It is intentional — forces you to declare before use.

Proof TDZ is real (not just "undeclared"):

```js
let x = 'outer'
{
  // console.log(x); // ❌ ReferenceError — NOT "outer"!
  // Inner x IS hoisted (in TDZ) — that's why it doesn't look up outer x
  let x = 'inner'
  console.log(x) // "inner"
}
```

---

**Q4. What are all 7 primitive types in JavaScript? What are their `typeof` results?**

| Type      | typeof          | Example           |
| --------- | --------------- | ----------------- |
| string    | "string"        | "hello"           |
| number    | "number"        | 42, NaN, Infinity |
| boolean   | "boolean"       | true, false       |
| null      | "object" ← bug! | null              |
| undefined | "undefined"     | undefined         |
| symbol    | "symbol"        | Symbol("id")      |
| bigint    | "bigint"        | 42n               |

---

**Q5. What is the difference between `null` and `undefined`?**

|          | `null`                     | `undefined`                   |
| -------- | -------------------------- | ----------------------------- |
| Set by   | Developer (intentional)    | JavaScript engine (automatic) |
| Meaning  | "I chose no value"         | "Never assigned a value"      |
| `typeof` | "object" (historical bug!) | "undefined"                   |

```js
let a // undefined — JavaScript set it
let b = null // null — developer set it deliberately
a == b // true (loose — both "empty")
a === b // false (strict — different types)
typeof b // "object" ← the null bug
```

---

**Q6. What is type coercion? Why is `==` dangerous?**

Type coercion is JavaScript's automatic conversion of one type to another during operations.

```js
// Dangerous == coercions
0 == false           // true
"" == false          // true
null == undefined    // true
"5" == 5             // true
[] == false          // true
[] == ![]            // true (both become 0!)

// Always use === (no coercion)
"5" === 5            // false ✅
0 === false          // false ✅
```

---

**Q7. What are the 7 falsy values? What are common truthy surprises?**

**Falsy (7):** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`

**Truthy surprises:**

```js
Boolean([]) // true  ← empty array!
Boolean({}) // true  ← empty object!
Boolean('0') // true  ← non-empty string!
Boolean('false') // true  ← non-empty string!
Boolean(-1) // true  ← negative numbers are truthy!
```

---

**Q8. What is `===` vs `==`? When should you use each?**

- `==` (loose): coerces types first — many edge cases, avoid in production
- `===` (strict): no coercion — always predictable, always use this

Only exception where `==` is useful: `value == null` catches BOTH `null` AND `undefined` in one check.

```js
value == null // true if value is null OR undefined (useful shorthand)
// Equivalent to: value === null || value === undefined
```

---

**Q9. What is a closure? Give a real-world example.**

A closure is a function that retains access to its outer scope's variables after the outer function has finished executing. The inner function keeps a live reference to those variables.

```js
// Real-world: private bank account
function createAccount(initial) {
  let balance = initial // private — closure variable

  return {
    deposit(n) {
      balance += n
      return balance
    },
    withdraw(n) {
      return balance >= n ? ((balance -= n), balance) : 'Insufficient'
    },
    getBalance() {
      return balance
    },
  }
}

const acc = createAccount(1000)
acc.deposit(500) // 1500
// acc.balance → undefined  // truly private!
```

---

**Q10. What is a Higher Order Function? Name 5 built-in examples.**

A function that takes a function as parameter AND/OR returns a function.

Built-in: `Array.map`, `Array.filter`, `Array.reduce`, `Array.forEach`, `Array.sort`, `setTimeout`, `setInterval`, `addEventListener`, `Promise.then`.

```js
// Custom HOF — takes function
function repeat(n, fn) {
  for (let i = 0; i < n; i++) fn(i)
}
repeat(3, (i) => console.log(`Step ${i}`))
```

---

**Q11. Arrow function vs Regular function — key differences?**

| Feature     | Regular           | Arrow           |
| ----------- | ----------------- | --------------- |
| `this`      | Own (dynamic)     | Outer (lexical) |
| `arguments` | ✅                | ❌              |
| Constructor | ✅                | ❌              |
| Hoisted     | Yes (declaration) | No              |

```js
const obj = {
  name: 'Mohammad Abdul',
  regular() {
    return this.name
  }, // ✅ "Mohammad Abdul"
  arrow: () => this.name, // ❌ undefined
}
```

---

**Q12. `map` vs `filter` vs `reduce` — differences?**

|         | map                    | filter             | reduce       |
| ------- | ---------------------- | ------------------ | ------------ |
| Purpose | Transform each         | Keep matching      | Combine all  |
| Returns | New array, same length | New array, shorter | Single value |

```js
;[1, 2, 3, 4, 5]
  .map((n) => n * 2) // [2,4,6,8,10]
  [(1, 2, 3, 4, 5)].filter((n) => n % 2 === 0) // [2,4]
  [(1, 2, 3, 4, 5)].reduce((a, b) => a + b, 0) // 15
```

---

**Q13. `slice` vs `splice` — which modifies original?**

- **`slice(start, end)`** → NON-DESTRUCTIVE, returns copy, `end` is exclusive
- **`splice(start, count, ...items)`** → DESTRUCTIVE, modifies original, returns removed

```js
let arr = [1, 2, 3, 4, 5]
arr.slice(1, 3) // [2,3] — arr unchanged
arr.splice(1, 2) // returns [2,3] — arr is now [1,4,5]
```

---

**Q14. Why does default `.sort()` give wrong results for numbers?**

Default sort converts to STRINGS and sorts lexicographically. "100" < "2" because "1" < "2". Fix: provide numeric comparator.

```js
;[10, 2, 100]
  .sort() // [10, 100, 2] ❌
  [(10, 2, 100)].sort((a, b) => a - b) // [2, 10, 100] ✅
```

---

**Q15. What is shallow copy vs deep copy?**

- **Shallow**: top-level independent, nested objects/arrays still shared
- **Deep**: fully independent at every level

```js
const orig = { a: 1, nested: { b: 2 } }

const shallow = { ...orig }
shallow.nested.b = 99
console.log(orig.nested.b) // 99 ← affected!

const deep = JSON.parse(JSON.stringify(orig))
deep.nested.b = 99
console.log(orig.nested.b) // 2 ← safe ✅
```

---

**Q16. What is `?.` (optional chaining)?**

Safe property access on potentially null/undefined values. Returns `undefined` instead of throwing `TypeError`.

```js
const user = null
user?.name // undefined (no error) ✅
user.name // ❌ TypeError

// With methods
user?.greet?.() // undefined (no error) ✅
```

---

**Q17. `||` vs `??` for default values?**

- `||` → right side for ANY falsy value (0, "", false, null, undefined)
- `??` → right side ONLY for null/undefined

```js
const count = 0
count || 10 // 10 ❌ — 0 is valid!
count ?? 10 // 0  ✅ — 0 is preserved
```

---

**Q18. What does `Object.freeze()` do? Is it deep?**

Prevents adding, deleting, or modifying top-level properties. SHALLOW — nested objects not frozen.

```js
const obj = Object.freeze({ x: 1, inner: { y: 2 } })
obj.x = 99 // fails — x still 1
obj.inner.y = 99 // WORKS — inner not frozen!
```

---

**Q19. What is the output? (Object reference question)**

```js
let a = { x: 1 }
let b = a
b.x = 2
console.log(a.x) // ?
```

**Answer: `2`** — Objects are reference types. `b = a` copies the reference (memory address), not the object. Both point to the same data. `b.x = 2` modifies the shared object.

---

**Q20. How do you safely check for `NaN`?**

```js
// ❌ Wrong approaches
NaN === NaN // false — NaN ≠ itself!
typeof NaN // "number" — not helpful

// ✅ Correct
Number.isNaN(NaN) // true
Number.isNaN('hello') // false (doesn't coerce)
// ⚠️ Avoid global isNaN() — it coerces first
isNaN('hello') // true — "hello" coerced to NaN (misleading)
```

---

**Q21. What is scope chain? How does variable lookup work?**

JavaScript searches for a variable starting from the innermost scope and moving outward until found or `ReferenceError`.

```js
let x = 'global'
function outer() {
  let x = 'outer'
  function inner() {
    // 'x' found in outer scope (not global)
    console.log(x) // "outer" — lexical scope
  }
  inner()
}
outer()
```

---

**Q22. What is primitive vs reference type difference?**

- **Primitive**: stored by VALUE — copying creates independent copy, comparison checks actual value
- **Reference**: stored by ADDRESS — copying shares same data, comparison checks memory address

```js
let a = 5
let b = a
b = 10
console.log(a) // 5 — independent ✅

let arr1 = [1, 2, 3]
let arr2 = arr1
arr2.push(4)
console.log(arr1) // [1,2,3,4] — shared! ❌
;[1, 2, 3] === [1, 2, 3] // false — different objects in memory
```

---

**Q23. What is IIFE and why use it?**

Immediately Invoked Function Expression — runs immediately on creation, creating a private scope.

```js
const module = (function () {
  let private = 'secret' // not accessible outside
  return { getPrivate: () => private }
})()
module.getPrivate() // "secret"
// private → ReferenceError
```

Uses: prevent global pollution, initialization code, module pattern before ES6.

---

**Q24. What is the difference between `rest` and `spread`?**

Same syntax (`...`) but opposite purposes:

- **Rest**: COLLECTS multiple values INTO an array (in function parameters)
- **Spread**: EXPANDS an array/object OUT into individual elements

```js
// Rest — gathers
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0)
}
sum(1, 2, 3, 4) // nums = [1,2,3,4]

// Spread — expands
const arr = [1, 2, 3]
Math.max(...arr) // Math.max(1,2,3) → 3
const copy = [...arr] // [1,2,3] — new array
```

---

**Q25. What is lexical scoping?**

A function's scope is determined by WHERE IT IS DEFINED (written), not where it is called. Inner functions can access variables from all their enclosing scopes at definition time.

```js
let x = 'global'
function outer() {
  let x = 'outer'
  return () => x // arrow closes over outer's x
}
const fn = outer()
fn() // "outer" — even though called in global scope, uses where defined
```

---

## 15. Practice Tasks with Answers

> **📝 Note:** Try each task yourself before reading the solution. Writing code independently builds the programming intuition that reading alone cannot provide. Work in your browser console or a JS playground like CodePen or JSFiddle.

---

### Level 1 — Fundamentals

**Task 1: Value Analyzer**

```js
function analyzeValue(val) {
  return {
    value: val,
    type: typeof val,
    isTruthy: !!val,
    isPrimitive: val !== Object(val), // Object(primitive) creates wrapper
    isNullOrUndefined: val == null, // true for both null and undefined
  }
}

console.log(analyzeValue(0))
// {type:"number", isTruthy:false, isPrimitive:true}
console.log(analyzeValue('hello'))
// {type:"string", isTruthy:true, isPrimitive:true}
console.log(analyzeValue([]))
// {type:"object", isTruthy:true, isPrimitive:false}
console.log(analyzeValue(null))
// {type:"object", isTruthy:false, isPrimitive:true} ← null is primitive
```

---

**Task 2: Temperature Converter**

```js
const celsiusToFahrenheit = (c) => +((c * 9) / 5 + 32).toFixed(2)
const fahrenheitToCelsius = (f) => +(((f - 32) * 5) / 9).toFixed(2)

console.log(celsiusToFahrenheit(0)) // 32
console.log(celsiusToFahrenheit(100)) // 212
console.log(fahrenheitToCelsius(98.6)) // 37 (body temperature)
console.log(fahrenheitToCelsius(32)) // 0
```

---

**Task 3: Swap Without Third Variable**

```js
let a = 'hello',
  b = 'world'

// Method 1: Destructuring (cleanest, modern)
;[a, b] = [b, a]
console.log(a, b) // "world" "hello"

// Method 2: Arithmetic (numbers only)
let x = 5,
  y = 3
x = x + y
y = x - y
x = x - y
console.log(x, y) // 3 5
```

---

### Level 2 — Control Flow

**Task 4: FizzBuzz**

```js
// Clean readable solution
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) console.log('FizzBuzz')
  else if (i % 3 === 0) console.log('Fizz')
  else if (i % 5 === 0) console.log('Buzz')
  else console.log(i)
}
```

---

**Task 5: Grade Calculator with Full Validation**

```js
function gradeReport(name, score) {
  if (typeof name !== 'string' || !name.trim()) return 'Error: valid name required'
  if (typeof score !== 'number' || Number.isNaN(score)) return 'Error: score must be a number'
  if (score < 0 || score > 100) return 'Error: score must be 0-100'

  const gradeMap = [
    [90, 'A', 'Excellent!'],
    [75, 'B', 'Good job!'],
    [60, 'C', 'Average'],
    [40, 'D', 'Needs improvement'],
    [0, 'F', 'Failed'],
  ]

  const [, grade, remark] = gradeMap.find(([min]) => score >= min)
  return `${name}: ${score}/100 → Grade ${grade} (${remark})`
}

console.log(gradeReport('Mohammad Abdul', 92)) // "Mohammad Abdul: 92/100 → Grade A (Excellent!)"
console.log(gradeReport('Priya', 38)) // "Priya: 38/100 → Grade F (Failed)"
console.log(gradeReport('', 80)) // "Error: valid name required"
```

---

### Level 3 — Loops

**Task 6: Star Patterns**

```js
// Right triangle
for (let i = 1; i <= 5; i++) console.log('*'.repeat(i))

// Descending
for (let i = 5; i >= 1; i--) console.log('*'.repeat(i))

// Pyramid
for (let i = 1; i <= 5; i++) {
  console.log(' '.repeat(5 - i) + '*'.repeat(2 * i - 1))
}
```

---

**Task 7: Fibonacci Sequence (3 approaches)**

```js
// Recursive with memoization (fast)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n]
  if (n <= 1) return n
  return (memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo))
}

// Iterative (most efficient, O(n) time, O(1) space)
function fibIter(n) {
  if (n <= 1) return n
  let [prev, curr] = [0, 1]
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr]
  return curr
}

// Get sequence
function fibSequence(n) {
  return Array.from({ length: n }, (_, i) => fibIter(i))
}

console.log(fibIter(10)) // 55
console.log(fibSequence(8)) // [0,1,1,2,3,5,8,13]
```

---

**Task 8: Sum of Digits & Armstrong Number**

```js
function sumOfDigits(n) {
  return String(Math.abs(n))
    .split('')
    .reduce((sum, d) => sum + Number(d), 0)
}

function isArmstrong(n) {
  const digits = String(n).split('')
  const power = digits.length
  const sum = digits.reduce((s, d) => s + Math.pow(Number(d), power), 0)
  return sum === n
}

console.log(sumOfDigits(1234)) // 10
console.log(isArmstrong(153)) // true (1³+5³+3³=153)
console.log(isArmstrong(370)) // true
console.log(isArmstrong(100)) // false
```

---

### Level 4 — Functions

**Task 9: BMI Calculator**

```js
function calculateBMI(weight, height) {
  if (typeof weight !== 'number' || typeof height !== 'number') {
    return { error: 'Inputs must be numbers' }
  }
  if (weight <= 0 || height <= 0) {
    return { error: 'Values must be positive' }
  }

  const bmi = weight / height ** 2
  const categories = [
    [18.5, 'Underweight', 'Increase caloric intake'],
    [25, 'Normal weight', 'Maintain current lifestyle'],
    [30, 'Overweight', 'Increase physical activity'],
    [Infinity, 'Obese', 'Consult a healthcare provider'],
  ]

  const [, category, advice] = categories.find(([limit]) => bmi < limit)
  return { bmi: +bmi.toFixed(2), category, advice }
}

console.log(calculateBMI(69, 1.7))
// { bmi: 23.88, category: "Normal weight", advice: "Maintain..." }
```

---

**Task 10: Memoize Function (using closure)**

```js
function memoize(fn) {
  const cache = new Map() // closure variable — persists across calls

  return function (...args) {
    const key = JSON.stringify(args)
    if (cache.has(key)) {
      console.log('Cache hit!')
      return cache.get(key)
    }
    const result = fn.apply(this, args)
    cache.set(key, result)
    return result
  }
}

const expensivePow = memoize((base, exp) => base ** exp)
expensivePow(2, 10) // computed → 1024
expensivePow(2, 10) // Cache hit! → 1024 (instant)
expensivePow(3, 5) // computed → 243
```

---

**Task 11: Tax Calculator Factory (Closure)**

```js
function createTaxCalculator(taxPct) {
  return function (price) {
    const tax = (price * taxPct) / 100
    return {
      original: price,
      taxRate: `${taxPct}%`,
      taxAmount: +tax.toFixed(2),
      total: +(price + tax).toFixed(2),
    }
  }
}

const gst5 = createTaxCalculator(5)
const gst18 = createTaxCalculator(18)

console.log(gst18(1000))
// { original:1000, taxRate:"18%", taxAmount:180, total:1180 }
console.log(gst5(500))
// { original:500, taxRate:"5%", taxAmount:25, total:525 }
```

---

### Level 5 — Arrays

**Task 12: Comprehensive Score Analyzer**

```js
function analyzeScores(students) {
  if (!Array.isArray(students) || !students.length) return 'No data'

  const scores = students.map((s) => s.score)
  const total = scores.reduce((a, b) => a + b, 0)
  const maxScore = Math.max(...scores)
  const minScore = Math.min(...scores)

  return {
    count: students.length,
    average: +(total / students.length).toFixed(2),
    highest: { score: maxScore, student: students.find((s) => s.score === maxScore).name },
    lowest: { score: minScore, student: students.find((s) => s.score === minScore).name },
    passed: students.filter((s) => s.score >= 40).length,
    failed: students.filter((s) => s.score < 40).length,
    grades: students.reduce((acc, s) => {
      const g =
        s.score >= 90 ? 'A' : s.score >= 75 ? 'B' : s.score >= 60 ? 'C' : s.score >= 40 ? 'D' : 'F'
      acc[g] = (acc[g] || 0) + 1
      return acc
    }, {}),
  }
}

const data = [
  { name: 'Mohammad Abdul', score: 92 },
  { name: 'Priya', score: 38 },
  { name: 'Rahul', score: 76 },
  { name: 'Dev', score: 55 },
]
console.log(analyzeScores(data))
```

---

**Task 13: Remove Duplicates**

```js
const arr = [1, 2, 2, 3, 4, 4, 5, 1, 3]

// Method 1: Set (cleanest)
const u1 = [...new Set(arr)] // [1,2,3,4,5]

// Method 2: filter
const u2 = arr.filter((v, i) => arr.indexOf(v) === i)

// Method 3: reduce
const u3 = arr.reduce((acc, v) => (acc.includes(v) ? acc : [...acc, v]), [])
```

---

**Task 14: Custom map, filter, reduce**

```js
function myMap(arr, fn) {
  const res = []
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) res.push(fn(arr[i], i, arr))
  }
  return res
}

function myFilter(arr, fn) {
  const res = []
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && fn(arr[i], i, arr)) res.push(arr[i])
  }
  return res
}

function myReduce(arr, fn, init) {
  let acc = init !== undefined ? init : arr[0]
  const start = init !== undefined ? 0 : 1
  for (let i = start; i < arr.length; i++) {
    if (i in arr) acc = fn(acc, arr[i], i, arr)
  }
  return acc
}

console.log(myMap([1, 2, 3], (x) => x * 2)) // [2,4,6]
console.log(myFilter([1, 2, 3, 4], (x) => x % 2 === 0)) // [2,4]
console.log(myReduce([1, 2, 3, 4, 5], (a, b) => a + b)) // 15
```

---

**Task 15: Flatten Nested Array**

```js
// Built-in (modern)
;[1, [2, [3, [4]]]].flat(Infinity) // [1,2,3,4]

// Custom recursive
function flatten(arr, depth = Infinity) {
  return arr.reduce((acc, val) => {
    if (Array.isArray(val) && depth > 0) {
      return acc.concat(flatten(val, depth - 1))
    }
    return acc.concat(val)
  }, [])
}

console.log(flatten([1, [2, [3, [4]]]])) // [1,2,3,4]
console.log(flatten([1, [2, [3, [4]]]], 1)) // [1,2,[3,[4]]]
```

---

### Level 6 — Objects

**Task 16: Deep Object Equality**

```js
function deepEqual(a, b) {
  if (a === b) return true
  if (a === null || b === null) return false
  if (typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a) !== Array.isArray(b)) return false

  const keysA = Object.keys(a)
  const keysB = Object.keys(b)
  if (keysA.length !== keysB.length) return false

  return keysA.every((key) => deepEqual(a[key], b[key]))
}

console.log(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })) // true
console.log(deepEqual([1, [2, 3]], [1, [2, 3]])) // true
console.log(deepEqual({ a: 1 }, { a: 2 })) // false
```

---

**Task 17: Group By Property**

```js
function groupBy(array, key) {
  return array.reduce((groups, item) => {
    const k = typeof key === 'function' ? key(item) : item[key]
    ;(groups[k] = groups[k] || []).push(item)
    return groups
  }, {})
}

const people = [
  { name: 'Mohammad Abdul', city: 'Bhopal' },
  { name: 'Rahul', city: 'Delhi' },
  { name: 'Priya', city: 'Bhopal' },
]

console.log(groupBy(people, 'city'))
// { Bhopal:[{Mohammad Abdul},{Priya}], Delhi:[{Rahul}] }

// Group by function
console.log(groupBy([1, 2, 3, 4, 5, 6], (n) => (n % 2 === 0 ? 'even' : 'odd')))
// { odd:[1,3,5], even:[2,4,6] }
```

---

**Task 18: Student Management System**

```js
function StudentManager() {
  const students = [] // private via closure

  return {
    addStudent(name, id) {
      if (students.find((s) => s.id === id)) return 'ID already exists'
      students.push({ id, name, grades: {} })
      return `Added student: ${name}`
    },

    addGrade(id, subject, grade) {
      const student = students.find((s) => s.id === id)
      if (!student) return 'Student not found'
      if (grade < 0 || grade > 100) return 'Grade must be 0-100'
      student.grades[subject] = grade
      return `Grade ${grade} added for ${student.name} in ${subject}`
    },

    getReport(id) {
      const student = students.find((s) => s.id === id)
      if (!student) return 'Student not found'
      const grades = Object.values(student.grades)
      const avg = grades.length
        ? +(grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2)
        : 0
      return {
        name: student.name,
        id: student.id,
        grades: { ...student.grades },
        average: avg,
        status: avg >= 40 ? 'Pass' : 'Fail',
      }
    },

    getTopStudents(n = 3) {
      return students
        .map((s) => {
          const g = Object.values(s.grades)
          return { name: s.name, avg: g.length ? g.reduce((a, b) => a + b, 0) / g.length : 0 }
        })
        .sort((a, b) => b.avg - a.avg)
        .slice(0, n)
    },
  }
}

const mgr = StudentManager()
mgr.addStudent('Mohammad Abdul', 1)
mgr.addStudent('Priya', 2)
mgr.addGrade(1, 'Math', 92)
mgr.addGrade(1, 'Science', 85)
mgr.addGrade(2, 'Math', 78)
console.log(mgr.getReport(1))
// { name:"Mohammad Abdul", id:1, grades:{Math:92,Science:85}, average:88.5, status:"Pass" }
console.log(mgr.getTopStudents())
```

---

## Quick Reference Cheat Sheet

```js
// ═══ VARIABLES ═════════════════════════════════════
var  → function-scoped, hoisted(undefined), AVOID
let  → block-scoped, TDZ, reassignable
const → block-scoped, TDZ, not reassignable (USE BY DEFAULT)

// ═══ TYPE CHECKS ════════════════════════════════════
typeof val           // "number"|"string"|"boolean"|"undefined"|"object"|"function"|"symbol"|"bigint"
Array.isArray(val)   // true for arrays (typeof returns "object")
val === null         // true only for null
Number.isNaN(val)    // true only for NaN
val == null          // true for null AND undefined

// ═══ FALSY VALUES (7 ONLY) ══════════════════════════
false  0  -0  0n  ""  null  undefined  NaN
// Everything else truthy — including [] {} "0" -1

// ═══ OPERATORS ══════════════════════════════════════
===   // strict equality (always use)
!==   // strict inequality (always use)
??    // nullish coalescing — right side if null/undefined only
?.    // optional chaining — safe property access
?:    // ternary — conditional expression

// ═══ ARRAY METHODS ══════════════════════════════════
// MUTATING (change original):
push pop shift unshift splice sort reverse fill

// NON-MUTATING (return new):
slice map filter reduce flat flatMap
find findIndex some every includes join concat indexOf

// ═══ OBJECT METHODS ═════════════════════════════════
Object.keys(obj)          // → string[]
Object.values(obj)        // → any[]
Object.entries(obj)       // → [string, any][]
Object.assign({}, a, b)   // shallow merge
Object.freeze(obj)        // prevent modification (shallow)
structuredClone(obj)      // deep clone (modern)
JSON.parse(JSON.stringify(obj)) // deep clone (no functions/undefined/Symbol)

// ═══ FUNCTION PATTERNS ══════════════════════════════
// Closure: inner fn + access to outer scope variables → private state
// HOF: takes fn as arg OR returns fn
// Pure fn: same input → same output, no side effects
// IIFE: (() => { ... })() — private scope, runs immediately
// Rest: (...args) → collects remaining into array
// Spread: (...arr) → expands array into individual elements

// ═══ DESTRUCTURING ══════════════════════════════════
const [a, b, ...rest] = array
const { x, y: renamed = default, ...others } = obj
function fn({ name, age = 0 }) {} // param destructuring

// ═══ SCOPE / HOISTING ═══════════════════════════════
// var: function-scoped, hoisted→undefined, leaks from blocks
// let/const: block-scoped, hoisted→TDZ, safe
// function declaration: fully hoisted, callable before
// function expression/arrow: NOT hoisted, TDZ applies

// ═══ COPY PATTERNS ══════════════════════════════════
[...arr]                          // array shallow copy
{ ...obj }                        // object shallow copy
JSON.parse(JSON.stringify(val))   // deep copy (simple objects)
structuredClone(val)              // deep copy (modern, handles more types)
```

---

_End of JavaScript Part 1 — Sheryians Coding School_
_Next: JavaScript DOM Manipulation, Events & Browser APIs (Part 2)_
