# JavaScript Part 1 — Sections 7 · 8 · 9

**Course:** Sheryians Coding School | **Part:** 1 of 4
**Covers:** Data Types · Operators · Control Flow

[🏠 Master Index](JS_Part1_MASTER_INDEX.md) &nbsp;|&nbsp; [← File 2: Variables · Scope · Hoisting](JS_Part1_S4-6_Variables_Scope_Hoisting.md) &nbsp;|&nbsp; [Next → File 4: Loops · Functions](JS_Part1_S10-11_Loops_Functions.md)

---

## 📚 Table of Contents

| #     | Section                                  | Subsections                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **7** | [Data Types](#section-7--data-types)     | [7.1 Type Categories](#71-type-categories) · [7.2 String](#72-string) · [7.3 Number](#73-number) · [7.4 Boolean](#74-boolean) · [7.5 null](#75-null) · [7.6 undefined](#76-undefined) · [7.7 Symbol](#77-symbol) · [7.8 BigInt](#78-bigint) · [7.9 Primitive vs Reference — Copy Behavior](#79-primitive-vs-reference--copy-behavior) · [7.10 typeof Operator](#710-typeof-operator) · [7.11 Truthy & Falsy](#711-truthy--falsy) · [7.12 Type Coercion](#712-type-coercion) |
| **8** | [Operators](#section-8--operators)       | [8.1 Arithmetic Operators](#81-arithmetic-operators) · [8.2 Assignment Operators](#82-assignment-operators) · [8.3 Comparison Operators](#83-comparison-operators) · [8.4 Logical Operators & Short-Circuit](#84-logical-operators--short-circuit-evaluation) · [8.5 Increment & Decrement](#85-increment--decrement-operators) · [8.6 Ternary Operator](#86-ternary-operator) · [8.7 typeof vs instanceof](#87-typeof-vs-instanceof)                                       |
| **9** | [Control Flow](#section-9--control-flow) | [9.1 if / else if / else](#91-if--else-if--else) · [9.2 Early Return Pattern](#92-early-return-pattern-guard-clauses) · [9.3 switch / case](#93-switch--case)                                                                                                                                                                                                                                                                                                               |

---

## Section 7 — Data Types

### 7.1 Type Categories

> **📝 Note:** Every value in JavaScript has a type. Types determine what operations are valid and how values behave. JavaScript has **8 data types** — 7 primitives (stored by value) and 1 reference category (stored by address). This split is critically important for understanding copying and comparison behavior.

```
JavaScript Data Types
│
├── PRIMITIVE (7) — stored directly, copied by VALUE, immutable
│   ├── string       "hello", 'world', `template`
│   ├── number       42, 3.14, NaN, Infinity
│   ├── boolean      true / false
│   ├── null         null          (intentional empty)
│   ├── undefined    undefined     (automatic empty)
│   ├── symbol       Symbol("id")  (unique identifier)
│   └── bigint       9007199254740999n
│
└── REFERENCE — stored in heap, variable holds ADDRESS
    ├── object    { key: value }
    ├── array     [1, 2, 3]       (typeof → "object")
    └── function  function() {}   (typeof → "function")
```

### 7.2 String

> **📝 Note:** Strings represent text data. JavaScript has three quoting options. Single and double quotes are identical. Template literals (backtick) are the most powerful — they support multi-line strings and string interpolation with `${}`.

> **💡 Description:** Template literals are the modern standard for string creation. They let you embed any JavaScript expression directly inside a string with `${}` — variables, arithmetic, ternaries, function calls — anything. This eliminates messy string concatenation with `+`.

```js
let single   = 'single quotes';
let double   = "double quotes";
let template = \`template literal — the modern standard\`;

let name = "Mohammad Abdul";
let age  = 26;

// String interpolation — embed anything with ${}
console.log(\`Hello, \${name}! You are \${age} years old.\`);
console.log(\`Next year you will be \${age + 1}.\`);
console.log(\`Status: \${age >= 18 ? "Adult" : "Minor"}\`);

// Multi-line string — no \n needed with template literals
let poem = \`
  Line one here,
  Line two here,
  Line three.
\`;

// Key string methods
"  hello  ".trim()              // "hello" — remove whitespace
"hello".toUpperCase()           // "HELLO"
"HELLO".toLowerCase()           // "hello"
"hello world".includes("world") // true
"hello".slice(1, 3)             // "el" — extract substring
"a,b,c".split(",")              // ["a", "b", "c"] — string to array
"ha".repeat(3)                  // "hahaha"
"hello".length                  // 5

console.log(typeof name);       // "string"
```

### 7.3 Number

> **📝 Note:** JavaScript uses only **ONE number type** for both integers and decimals — 64-bit IEEE 754 floating point. Key quirks to know: `0.1 + 0.2 !== 0.3` (floating-point precision), `typeof NaN === "number"` (ironic), and `NaN !== NaN` (NaN never equals itself — use `Number.isNaN()` to check).

```js
let integer = 42
let decimal = 3.14
let negative = -100
let large = 1.5e6 // scientific notation = 1,500,000

// Special number values
console.log(Infinity) // result of: 1 / 0
console.log(-Infinity) // result of: -1 / 0
console.log(NaN) // Not a Number — result of invalid math

// ── NaN quirks ─────────────────────────────────────────────
console.log('abc' * 2) // NaN — invalid operation
console.log(NaN === NaN) // false — NaN is never equal to itself!
console.log(Number.isNaN(NaN)) // true ✅ correct way to check for NaN
console.log(isNaN('hello')) // true — but coerces first (unreliable, avoid)

// ── Floating point precision ────────────────────────────────
console.log(0.1 + 0.2) // 0.30000000000000004 (NOT 0.3!)
console.log(0.1 + 0.2 === 0.3) // false ← surprising!
console.log((0.1 + 0.2).toFixed(2)) // "0.30" — fix for display purposes

// Math methods
Math.round(4.6) // 5
Math.floor(4.9) // 4 — round down always
Math.ceil(4.1) // 5 — round up always
Math.abs(-5) // 5 — absolute value
Math.max(1, 5, 3) // 5
Math.min(1, 5, 3) // 1
Math.pow(2, 10) // 1024 — exponentiation
Math.sqrt(16) // 4 — square root
Math.random() // 0 to <1 — random decimal
```

### 7.4 Boolean

> **💡 Description:** Booleans are the language of decisions in programming. Every `if` condition, `while` loop, and filter callback ultimately reduces to a boolean. They are produced by comparison operators (`>`, `<`, `===`), logical operators (`&&`, `||`, `!`), and many built-in methods (`.includes()`, `.some()`, `.every()`).

```js
let isLoggedIn = true
let isAdmin = false

// Booleans from comparisons
console.log(5 > 3) // true
console.log(10 === '10') // false — strict comparison
console.log(age >= 18) // depends on age variable

// Explicit boolean conversion
console.log(Boolean(1)) // true
console.log(Boolean(0)) // false
console.log(Boolean('hello')) // true
console.log(Boolean('')) // false
console.log(Boolean(null)) // false
console.log(Boolean(undefined)) // false
console.log(Boolean([])) // true  ← empty array is TRUTHY!
console.log(Boolean({})) // true  ← empty object is TRUTHY!

console.log(typeof true) // "boolean"
```

### 7.5 null

> **📝 Note:** `null` is **intentional emptiness** — you set it deliberately to mean "no value right now, but this variable is designed to hold one later." The famous bug: `typeof null === "object"` — this is a historical mistake from 1995 that was never fixed to preserve backward compatibility. Always check null with `=== null`, never with `typeof`.

```js
// ── When to use null ─────────────────────────────────────────
// 1. Initialize a variable that will hold a real value later
let currentUser = null // no one logged in yet
let searchResult = null // no search performed yet
let selectedItem = null // nothing selected yet

// 2. Give it a real value when ready
currentUser = { id: 1, name: 'Mohammad Abdul' }

// 3. Explicitly clear it
currentUser = null // user logged out

// ── Famous typeof bug ─────────────────────────────────────────
console.log(typeof null) // "object" ← historical bug! null is NOT an object
console.log(null === null) // true ✅ correct way to check for null
console.log(null == undefined) // true (loose — both "empty")
console.log(null === undefined) // false (strict — different types)
```

### 7.6 undefined

> **💡 Description:** `undefined` is **automatic emptiness** — JavaScript's default when a variable has no value. Unlike `null` which you set deliberately, `undefined` is set by the JavaScript engine. Rarely set `undefined` yourself — use `null` for intentional emptiness.

```js
// ── 5 places undefined appears automatically ─────────────────
// 1. Declared variable, no value
let x
console.log(x) // undefined

// 2. Missing function argument
function greet(name) {
  console.log(name)
}
greet() // undefined — name not passed

// 3. Function with no return statement
function doSomething() {
  let z = 5
}
console.log(doSomething()) // undefined

// 4. Non-existent object property
const obj = { name: 'Mohammad Abdul' }
console.log(obj.age) // undefined — property doesn't exist

// 5. Non-existent array index
const arr = [1, 2, 3]
console.log(arr[10]) // undefined — no element at index 10

console.log(typeof undefined) // "undefined"
```

### 7.7 Symbol

> **📝 Note:** Symbol was introduced in ES6 to create **guaranteed-unique identifiers**. Every `Symbol()` call produces a completely unique value — even if the description is identical. Symbols are primarily used as object property keys to prevent accidental name collisions with other code or libraries.

```js
const id1 = Symbol('id')
const id2 = Symbol('id')
console.log(id1 === id2) // false — always unique, even with same description!

// ── Real use case: safe property keys ────────────────────────
const MY_ID = Symbol('userId')
const libraryObject = {
  userId: 'library-internal-id', // library's own property
}

// Add our property safely — guaranteed no collision
libraryObject[MY_ID] = 'our-safe-unique-id'
console.log(libraryObject.userId) // "library-internal-id" — untouched ✅
console.log(libraryObject[MY_ID]) // "our-safe-unique-id" ✅

// Symbols are hidden from normal iteration
console.log(Object.keys(libraryObject)) // ["userId"] — Symbol hidden!

console.log(typeof Symbol()) // "symbol"
```

### 7.8 BigInt

> **📝 Note:** Regular JavaScript numbers lose precision for integers beyond `Number.MAX_SAFE_INTEGER` (2^53 - 1 = 9,007,199,254,740,991). BigInt was introduced in ES2020 to handle arbitrarily large integers with perfect precision. Create with `n` suffix. You cannot mix BigInt with regular Number in arithmetic.

```js
// Regular number precision problem
console.log(Number.MAX_SAFE_INTEGER) // 9007199254740991
console.log(9007199254740991 + 2) // 9007199254740992 ❌ (wrong! Should be ...993)

// BigInt — perfect precision for any integer size
const big = 9007199254740991n // append 'n'
console.log(big + 2n) // 9007199254740993n ✅

// Cannot mix types
// console.log(big + 1);   // ❌ TypeError: Cannot mix BigInt and other types
console.log(Number(big) + 1) // works but may lose precision

console.log(typeof 42n) // "bigint"
```

### 7.9 Primitive vs Reference — Copy Behavior

> **📝 Note:** This is the **most important concept** in JavaScript data types and a top interview question. Primitives are copied by **value** — each variable gets its own independent copy. References are copied by **address** — variables share the same underlying data in memory. This difference causes many subtle bugs.

> **💡 Description:** Memory analogy: Primitives are like writing a number on a sticky note and handing a copy to a friend. You each have your own number — changes are independent. References are like two people holding the same shared Google Doc link — changes by one person are instantly visible to the other.

```js
// ══ PRIMITIVES — copy by VALUE — completely independent ════════
let a = 10
let b = a // b gets its OWN copy of the value 10
b = 20 // changing b does NOT affect a
console.log(a) // 10 ✅ — a is unchanged
console.log(b) // 20

// ══ REFERENCES — copy by ADDRESS — shared memory ═══════════════
let arr1 = [1, 2, 3]
let arr2 = arr1 // arr2 gets the ADDRESS of the same array

arr2.push(4) // modifies the shared array
console.log(arr1) // [1, 2, 3, 4] ← ALSO changed! ❌ (trap!)
console.log(arr2) // [1, 2, 3, 4]

let obj1 = { name: 'Mohammad Abdul' }
let obj2 = obj1 // same object in memory
obj2.name = 'Hamid'
console.log(obj1.name) // "Hamid" ← changed! ❌

// ══ CORRECT WAYS TO COPY ══════════════════════════════════════
// Shallow copy (for non-nested data)
let arr3 = [...arr1] // spread → new independent array
let obj3 = { ...obj1 } // spread → new independent object

// Deep copy (for nested objects/arrays)
let deepCopy = JSON.parse(JSON.stringify(obj1))
let deepCopy2 = structuredClone(obj1) // modern browsers
```

### 7.10 `typeof` Operator

> **💡 Description:** `typeof` always returns a **string**. Two famous quirks: `typeof null === "object"` (historical bug — null is NOT an object) and `typeof [] === "object"` (arrays are objects in JS). For reliable type checking, use `Array.isArray()` for arrays and `=== null` for null.

```js
console.log(typeof 42) // "number"
console.log(typeof 3.14) // "number"
console.log(typeof NaN) // "number"  ← NaN is still type number!
console.log(typeof 'hello') // "string"
console.log(typeof true) // "boolean"
console.log(typeof undefined) // "undefined"
console.log(typeof null) // "object"   ← historical bug!
console.log(typeof {}) // "object"
console.log(typeof []) // "object"   ← arrays look like objects!
console.log(typeof function () {}) // "function"
console.log(typeof Symbol()) // "symbol"
console.log(typeof 42n) // "bigint"

// ── Safe type checking alternatives ──────────────────────────
Array.isArray([1, 2, 3]) // true  ✅ best for arrays
null === null // true  ✅ best for null
Number.isNaN(NaN) // true  ✅ best for NaN
Number.isInteger(42) // true  ✅ for integer check
typeof x === 'undefined' // true  ✅ for undefined check
```

### 7.11 Truthy & Falsy

> **📝 Note:** Every JavaScript value has an inherent boolean character — truthy or falsy — used whenever a value appears in a boolean context (like an `if` condition). Only **7 values are falsy** — everything else is truthy, including empty arrays `[]` and empty objects `{}`. This is a very frequent source of bugs and interview questions.

```js
// ── THE ONLY 7 FALSY VALUES ───────────────────────────────────
// false  |  0  |  -0  |  0n  |  ""  |  null  |  undefined  |  NaN

// ── EVERYTHING ELSE IS TRUTHY ─────────────────────────────────
// Common truthy surprises:
console.log(Boolean([])) // true  ← empty array — TRUTHY!
console.log(Boolean({})) // true  ← empty object — TRUTHY!
console.log(Boolean('0')) // true  ← string "0" — TRUTHY (non-empty)!
console.log(Boolean('false')) // true  ← string "false" — TRUTHY!
console.log(Boolean(-1)) // true  ← negative number — TRUTHY!

// ── Practical application ──────────────────────────────────────
let user = null
if (user) {
  console.log('User exists') // won't run — null is falsy
} else {
  console.log('No user') // runs
}

let arr = []
if (arr) {
  console.log('Array variable exists') // RUNS — [] is truthy!
}
if (arr.length) {
  console.log('Has items') // won't run — length 0 is falsy
}

// !! double-NOT — quick truthy/falsy check
console.log(!!0) // false
console.log(!!'') // false
console.log(!!null) // false
console.log(!!42) // true
console.log(!![]) // true
console.log(!!{}) // true
```

### 7.12 Type Coercion

> **📝 Note:** Type coercion is JavaScript's automatic conversion of one type to another during operations. The `+` operator is the most confusing — it prefers string concatenation when any operand is a string. All other math operators (`-`, `*`, `/`) force number conversion. Always use `===` to avoid coercion surprises in comparisons.

```js
// ── + operator (prefers string concatenation) ─────────────────
"5" + 3         // "53"   — 3 becomes "3" (string wins)
3 + 2 + "5"     // "55"   — 3+2=5 first, then 5+"5"="55" (left to right)
"5" + 3 + 2     // "532"  — "5"+3="53", then "53"+2="532"

// ── Other operators (force number conversion) ─────────────────
"5" - 3         // 2      — "5" → 5
"5" * 2         // 10
"abc" - 1       // NaN    — "abc" can't convert to number
true + 1        // 2      — true → 1
false + 1       // 1      — false → 0
null + 1        // 1      — null → 0

// ── == coercion dangers (why you should always use ===) ───────
0 == false           // true  — both become 0
"" == false          // true  — both become 0
"5" == 5             // true  — string coerced to number
null == undefined    // true  — special rule
null == 0            // false — null only equals undefined loosely
[] == false          // true  — both become 0

// ── === no coercion — always predictable ──────────────────────
"5" === 5            // false ✅
0 === false          // false ✅
null === undefined   // false ✅

// ── Explicit conversion (preferred over implicit) ─────────────
Number("42")         // 42
Number("abc")        // NaN
String(42)           // "42"
Boolean(0)           // false
parseInt("42px")     // 42 — stops at non-numeric character
parseFloat("3.14em") // 3.14
```

---

## Section 8 — Operators

### 8.1 Arithmetic Operators

> **💡 Description:** The modulus `%` operator is especially important in algorithms — it returns the REMAINDER after division. Used for: checking even/odd (`n % 2`), divisibility (`n % 5 === 0`), cyclic patterns (array wrapping), and digit isolation. The `**` exponentiation operator was added in ES2016.

```js
let a = 10,
  b = 3

console.log(a + b) // 13  — addition
console.log(a - b) // 7   — subtraction
console.log(a * b) // 30  — multiplication
console.log(a / b) // 3.333... — division (always exact decimal)
console.log(a % b) // 1   — modulus: 10 ÷ 3 = 3 remainder 1
console.log(a ** b) // 1000 — exponentiation: 10³

// ── Modulus use cases ─────────────────────────────────────────
// Even/odd check
n % 2 === 0 // true → even number
n % 2 !== 0 // true → odd number

// Divisibility check
n % 5 === 0 // true → n is a multiple of 5
n % 7 === 0 // true → n is a multiple of 7

// Cyclic array index (wrap around to beginning)
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
days[i % days.length] // i=7 → index 0, i=8 → index 1, etc.
```

### 8.2 Assignment Operators

> **📝 Note:** Assignment operators are shorthand — `x += 5` means `x = x + 5`. All arithmetic operators have a corresponding assignment shorthand. ES2021 added logical assignment operators (`??=`, `||=`, `&&=`) for common patterns.

```js
let x = 10
x += 5 // x = x + 5  → 15
x -= 3 // x = x - 3  → 12
x *= 2 // x = x * 2  → 24
x /= 4 // x = x / 4  → 6
x %= 4 // x = x % 4  → 2
x **= 3 // x = x ** 3 → 8

// ── ES2021 logical assignment ─────────────────────────────────
let a = null
a ??= 'default' // assigns only if a is null or undefined → "default"

let b = 0
b ||= 10 // assigns only if b is falsy → b becomes 10

let c = 5
c &&= 20 // assigns only if c is truthy → c becomes 20
```

### 8.3 Comparison Operators

> **📝 Note:** **Always use `===` (strict equality)** in production code. `==` (loose equality) performs type coercion first, producing many counterintuitive results. The only case where `==` is intentionally useful is `value == null` which catches both `null` AND `undefined` in one check.

```js
// ── Strict equality (always use these) ───────────────────────
5 === 5 // true  — same value, same type
5 === '5' // false — different types, no coercion
null === null // true
undefined === undefined // true
NaN === NaN // false ← NaN is never equal to itself!

// ── Loose equality (avoid — coercion happens) ─────────────────
5 == '5' // true  — string coerced to number
0 == false // true  — false coerced to 0
'' == false // true  — both become 0
null == undefined // true  — special case
null == 0 // false — null only equals undefined loosely

// ── Relational operators ──────────────────────────────────────
5 > 3 // true
5 < 3 // false
5 >= 5 // true
5 <= 4 // false
'a' < 'b' // true — lexicographic (alphabetical) comparison

// ── Useful null check with == ─────────────────────────────────
value == null // true if value is null OR undefined (rare valid use of ==)
// Equivalent to: value === null || value === undefined
```

### 8.4 Logical Operators & Short-Circuit Evaluation

> **📝 Note:** Logical operators return **actual values** (not just `true`/`false`) — this is called short-circuit evaluation. `&&` returns the first falsy value or the last value. `||` returns the first truthy value or the last value. `??` (nullish coalescing) is like `||` but triggers ONLY for `null`/`undefined` — not for `0` or `""`.

```js
// ── AND (&&) — returns first FALSY or last value ──────────────
0 && 'hello' // 0       — stops at 0 (falsy)
'hi' && 'bye' // "bye"   — both truthy, returns last
null && fn() // null    — fn() is NEVER called (short-circuit)

// ── OR (||) — returns first TRUTHY or last value ──────────────
0 || 'hello' // "hello" — 0 falsy, tries next
'hi' || 'bye' // "hi"    — truthy, stops here
null || undefined // undefined — both falsy, returns last

// ── Nullish Coalescing (??) ───────────────────────────────────
// Returns right side ONLY when left is null or undefined
null ?? 'default' // "default"
undefined ?? 'default' // "default"
0 ?? 'default' // 0   ← 0 is preserved! (differs from ||)
'' ?? 'default' // ""  ← "" is preserved! (differs from ||)
false ?? 'default' // false

// ── Practical patterns ────────────────────────────────────────
// Default value (use ?? to preserve 0 and "")
function setCount(count) {
  return count ?? 0 // only default if null/undefined
}
setCount(0) // 0 ✅ (0 is valid count)
setCount(null) // 0 (default applied)

// Default with || (caution — treats 0 as falsy)
function setCountOld(count) {
  return count || 0 // 0 treated as falsy — may be wrong
}
setCountOld(0) // 0 (happens to work) but setCountOld(false) → 0 too

// Guard clause with &&
user?.isAdmin && showAdminPanel() // only calls fn if isAdmin is truthy
```

### 8.5 Increment & Decrement Operators

> **📝 Note:** The position of `++`/`--` changes when the increment happens relative to the value being returned. Pre-increment (`++x`) increments FIRST, then returns the new value. Post-increment (`x++`) returns the current value FIRST, then increments. This distinction only matters when the expression result is used immediately.

```js
let a = 5

// Post-increment — use THEN increment
console.log(a++) // 5  ← uses current value (5), then a becomes 6
console.log(a) // 6  ← a has been incremented

// Pre-increment — increment THEN use
console.log(++a) // 7  ← a becomes 7 first, then 7 is returned
console.log(a) // 7

// Post-decrement
let b = 10
console.log(b--) // 10 ← uses 10, then b becomes 9
console.log(b) // 9

// Pre-decrement
console.log(--b) // 8  ← b becomes 8, then 8 is returned

// ── Classic interview question ────────────────────────────────
let x = 5
let y = x++ + ++x
// Step 1: x++ → use 5, x becomes 6
// Step 2: ++x → x becomes 7, use 7
// y = 5 + 7 = 12
console.log(y) // 12
console.log(x) // 7
```

### 8.6 Ternary Operator

> **💡 Description:** The ternary is the only JavaScript operator with **three** operands: condition, value-if-true, value-if-false. It is an EXPRESSION (returns a value) unlike `if` which is a statement. Perfect for conditional assignments, template literals, and JSX in React. Avoid nesting more than 2 levels deep.

```js
// Syntax: condition ? valueIfTrue : valueIfFalse
let age = 20;
let status = age >= 18 ? "Adult" : "Minor";  // "Adult"

// In template literal
let score = 75;
console.log(\`Result: \${score >= 40 ? "Pass" : "Fail"}\`);

// As function return
const getDiscount = isMember => isMember ? 20 : 5;

// Chained ternary (keep to max 2-3 levels)
let marks = 82;
let grade = marks >= 90 ? "A"
           : marks >= 75 ? "B"
           : marks >= 60 ? "C"
           : marks >= 40 ? "D"
           : "F";
console.log(grade); // "B"
```

### 8.7 `typeof` vs `instanceof`

> **📝 Note:** `typeof` is best for primitives. `instanceof` checks if an object was created by a specific constructor. Neither is perfect for all cases — use the specialist methods (`Array.isArray()`, `=== null`, `Number.isNaN()`) for reliable checks.

```js
// typeof — returns string, best for primitives
typeof 42             // "number"
typeof "hello"        // "string"
typeof true           // "boolean"
typeof null           // "object"   ← bug
typeof []             // "object"   ← not helpful
typeof function(){}   // "function"

// instanceof — checks constructor chain
[] instanceof Array          // true ✅
{} instanceof Object         // true ✅
[] instanceof Object         // true (arrays are objects)
"hi" instanceof String       // false (primitives aren't instances)

// ── Best specialist checks ────────────────────────────────────
Array.isArray([])            // true ✅ — correct array check
null === null                // true ✅ — correct null check
Number.isNaN(NaN)            // true ✅ — correct NaN check
Number.isInteger(42)         // true ✅ — correct integer check
```

---

## Section 9 — Control Flow

### 9.1 if / else if / else

> **📝 Note:** Conditions are evaluated **top to bottom**. The FIRST condition that evaluates to truthy wins — its block runs and ALL others are skipped. Only ONE branch ever executes per `if-else if-else` chain. The order of your conditions matters — put more specific checks before broader ones.

```js
let temperature = 28

if (temperature >= 40) {
  console.log('Extremely hot')
} else if (temperature >= 30) {
  console.log('Hot')
} else if (temperature >= 20) {
  console.log('Warm') // ← this runs (28 >= 20, and nothing higher matched)
} else if (temperature >= 10) {
  console.log('Cool')
} else {
  console.log('Cold')
}

// ── Truthy/Falsy in conditions ────────────────────────────────
let username = ''
if (username) {
  console.log('Hello,', username) // won't run — "" is falsy
} else {
  console.log('Please enter your name') // runs
}

let user = null
if (user) {
  console.log('User found:', user.name) // won't run — null is falsy
}

let arr = []
if (arr) {
  console.log('Array exists!') // RUNS — [] is truthy (trap!)
}
if (arr.length) {
  console.log('Array has items') // won't run — length 0 is falsy
}
```

### 9.2 Early Return Pattern (Guard Clauses)

> **📝 Note:** The early return pattern — also called "guard clauses" — is a professional coding technique that dramatically improves code readability. Instead of deeply nesting conditions (the "pyramid of doom"), you return early for edge cases and exceptions. The happy-path code stays flat and clean at the end.

> **💡 Description:** Deeply nested if-else creates code that keeps indenting further right, making it hard to read and maintain. Early returns invert this: handle all the "error" or "exception" cases first, return immediately from each, and let the main logic flow straight through without nesting.

```js
// ❌ Without early return — nested "pyramid of doom"
function processOrder(item, qty, verified, balance) {
  if (item) {
    if (qty > 0) {
      if (verified) {
        if (balance >= qty * 100) {
          return 'Order placed!' // buried 4 levels deep
        } else {
          return 'Insufficient balance'
        }
      } else {
        return 'Account not verified'
      }
    } else {
      return 'Invalid quantity'
    }
  } else {
    return 'No item selected'
  }
}

// ✅ With early return — flat and readable
function processOrder(item, qty, verified, balance) {
  if (!item) return 'No item selected'
  if (qty <= 0) return 'Invalid quantity'
  if (!verified) return 'Account not verified'
  if (balance < qty * 100) return 'Insufficient balance'
  return 'Order placed!' // happy path — clean and obvious
}

// ── Grade calculator using early return ───────────────────────
function getGrade(score) {
  if (typeof score !== 'number') return 'Error: not a number'
  if (score < 0 || score > 100) return 'Error: score out of range'
  if (score >= 90) return 'A'
  if (score >= 75) return 'B'
  if (score >= 60) return 'C'
  if (score >= 40) return 'D'
  return 'F' // default — all other conditions exhausted
}

console.log(getGrade(92)) // "A"
console.log(getGrade(38)) // "F"
console.log(getGrade(-5)) // "Error: score out of range"
```

### 9.3 switch / case

> **📝 Note:** `switch` compares a single value against multiple possible values using **strict equality (`===`)**. The `break` statement is CRITICAL — without it, execution "falls through" to the next case and runs its code too, even if it doesn't match. `default` is like the `else` — runs when no case matches.

> **💡 Description:** Intentional fall-through (multiple cases sharing one code block) is a valid and useful pattern — like grouping "Saturday" and "Sunday" to both say "Weekend!". Accidental fall-through (forgetting `break`) is one of the most common bugs in JavaScript.

```js
let day = 'Saturday'

switch (day) {
  case 'Monday':
  case 'Tuesday':
  case 'Wednesday':
  case 'Thursday':
  case 'Friday':
    console.log('Weekday — time to work!')
    break // ← REQUIRED — stops fall-through
  case 'Saturday':
  case 'Sunday':
    console.log('Weekend!') // ← runs for Saturday
    break
  default:
    console.log('Invalid day name')
}

// ── Without break — accidental fall-through bug ───────────────
let num = 2
switch (num) {
  case 1:
    console.log('One') // skipped — no match
  case 2:
    console.log('Two') // runs — matches
  case 3:
    console.log('Three') // ALSO runs — no break after case 2!
  default:
    console.log('Default') // ALSO runs!
}
// Output: "Two", "Three", "Default" — probably not what you wanted!

// ── switch with return (no break needed in functions) ─────────
function getDayType(day) {
  switch (day) {
    case 'Saturday':
    case 'Sunday':
      return 'Weekend'
    case 'Monday':
    case 'Friday':
      return 'Edge of week'
    default:
      return 'Midweek'
  }
}
```

---

_[🏠 Back to Master Index](JS_Part1_MASTER_INDEX.md) | [← File 2: Variables · Scope · Hoisting](JS_Part1_S4-6_Variables_Scope_Hoisting.md) | [Next → File 4: Loops · Functions](JS_Part1_S10-11_Loops_Functions.md)_
