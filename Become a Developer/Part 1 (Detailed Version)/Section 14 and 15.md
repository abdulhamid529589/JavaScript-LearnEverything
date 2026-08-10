# JavaScript Part 1 — Sections 14 · 15

**Course:** Sheryians Coding School | **Part:** 1 of 4
**Covers:** Interview Questions & Answers · Practice Tasks · Quick Reference Cheat Sheet

[🏠 Master Index](JS_Part1_MASTER_INDEX.md) &nbsp;|&nbsp; [← File 5: Arrays · Objects](JS_Part1_S12-13_Arrays_Objects.md)

---

## 📚 Table of Contents

| #      | Section                                                                    | Subsections                                                                                                                                                                                                                                                           |
| ------ | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **14** | [Interview Questions & Answers](#section-14--interview-questions--answers) | [Variables & Scope](#variables-scope--hoisting) · [Data Types](#data-types) · [Functions](#functions) · [Arrays](#arrays) · [Objects](#objects)                                                                                                                       |
| **15** | [Practice Tasks with Answers](#section-15--practice-tasks-with-answers)    | [Level 1 — Fundamentals](#level-1--fundamentals) · [Level 2 — Control Flow](#level-2--control-flow) · [Level 3 — Loops](#level-3--loops) · [Level 4 — Functions](#level-4--functions) · [Level 5 — Arrays](#level-5--arrays) · [Level 6 — Objects](#level-6--objects) |
| **–**  | [Quick Reference Cheat Sheet](#quick-reference-cheat-sheet)                | [Variables](#variables) · [Types](#type-checks) · [Operators](#operators) · [Arrays](#array-methods) · [Objects](#object-methods) · [Functions](#function-patterns) · [Copy Patterns](#copy-patterns)                                                                 |

---

## Section 14 — Interview Questions & Answers

> **📝 Note:** These 25 questions cover the most commonly asked JavaScript topics at junior to mid-level interviews. Study each answer deeply — interviewers want to know WHY, not just WHAT. Practice explaining every answer out loud.

---

### Variables, Scope & Hoisting

---

**Q1. What is the difference between `var`, `let`, and `const`?**

> **💡 Answer:**

| Feature         | `var`             | `let`          | `const`          |
| --------------- | ----------------- | -------------- | ---------------- |
| Scope           | Function          | Block          | Block            |
| Hoisting        | Yes → `undefined` | Yes → TDZ      | Yes → TDZ        |
| Re-declare      | ✅ allowed        | ❌ SyntaxError | ❌ SyntaxError   |
| Reassign        | ✅ allowed        | ✅ allowed     | ❌ TypeError     |
| `window` attach | ✅ yes            | ❌ no          | ❌ no            |
| Use when        | Never (legacy)    | Value changes  | Default — always |

```js
var x = 1
var x = 2 // ✅ re-declare allowed — dangerous
let y = 1 // let y = 2;  // ❌ SyntaxError: already declared
const z = 1 // z = 2;    // ❌ TypeError: assignment to constant
```

---

**Q2. What is hoisting? How does it work for `var`, `let`, and function declarations?**

> **💡 Answer:** Hoisting is JavaScript's pre-execution phase where all declarations are registered in memory before any code runs. Behavior differs by type:

- **`var`** → hoisted AND initialized to `undefined`. Accessible before declaration line (returns `undefined`).
- **`let`/`const`** → hoisted but placed in TDZ. Accessing before declaration throws `ReferenceError`.
- **`function` declaration** → fully hoisted (name + body). Callable before it appears.
- **`function` expression** → variable hoisted (TDZ), but not callable before.

```js
console.log(a) // undefined — var hoisted with undefined
var a = 5

// console.log(b); // ❌ ReferenceError — let is in TDZ
let b = 10

sayHi() // ✅ "Hi!" — function declaration fully hoisted
function sayHi() {
  console.log('Hi!')
}

// sayBye(); // ❌ ReferenceError — function expression not hoisted
const sayBye = () => console.log('Bye!')
```

---

**Q3. What is the Temporal Dead Zone (TDZ)?**

> **💡 Answer:** The TDZ is the period between the start of a block scope and the point where a `let`/`const` variable is initialized. During TDZ, the variable IS registered in memory (hoisted) but CANNOT be accessed — any attempt throws `ReferenceError`.

Proof the variable IS hoisted (not just absent):

```js
let x = 'outer'
{
  // console.log(x); // ❌ ReferenceError — NOT "outer"!
  // If let wasn't hoisted, JS would find the outer 'x'.
  // But it throws error — proves inner 'x' IS registered (in TDZ)
  let x = 'inner'
  console.log(x) // "inner"
}
```

---

**Q4. What are all 7 primitive types in JavaScript? What are their `typeof` results?**

> **💡 Answer:**

| Type      | `typeof` result       | Example                 |
| --------- | --------------------- | ----------------------- |
| string    | `"string"`            | `"hello"`               |
| number    | `"number"`            | `42`, `NaN`, `Infinity` |
| boolean   | `"boolean"`           | `true`, `false`         |
| null      | `"object"` ← **bug!** | `null`                  |
| undefined | `"undefined"`         | `undefined`             |
| symbol    | `"symbol"`            | `Symbol("id")`          |
| bigint    | `"bigint"`            | `42n`                   |

---

**Q5. What is the difference between `null` and `undefined`?**

> **💡 Answer:**

|          | `null`                        | `undefined`                  |
| -------- | ----------------------------- | ---------------------------- |
| Set by   | Developer — intentional       | JS engine — automatic        |
| Meaning  | "I deliberately set no value" | "No value was ever assigned" |
| `typeof` | `"object"` (historical bug!)  | `"undefined"`                |

```js
let a // undefined — automatic
let b = null // null — developer chose this deliberately

a == b // true  (loose — both "empty")
a === b // false (strict — different types)
typeof b // "object" ← famous bug — null is NOT an object
```

---

**Q6. What is type coercion? Why is `==` dangerous?**

> **💡 Answer:** Type coercion is JavaScript's automatic conversion of one type to another during operations.

```js
// Dangerous == coercions
0 == false        // true  — both become 0
"" == false       // true  — both become 0
"5" == 5          // true  — string → number
null == undefined // true  — special case
[] == false       // true  — both become 0
[] == ![]         // true! — both become 0 (mind-bending)

// Always use === — no surprises
"5" === 5         // false ✅
0 === false       // false ✅
```

---

**Q7. What are the 7 falsy values? What are common truthy surprises?**

> **💡 Answer:** **Falsy (exactly 7):** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`

Common truthy surprises that trip people up:

```js
Boolean([]) // true  ← empty array is TRUTHY!
Boolean({}) // true  ← empty object is TRUTHY!
Boolean('0') // true  ← non-empty string is truthy
Boolean('false') // true  ← non-empty string is truthy
Boolean(-1) // true  ← all non-zero numbers are truthy
```

---

**Q8. What is `===` vs `==`? When is `==` ever useful?**

> **💡 Answer:**

- `===` (strict): no coercion, checks value AND type. Always use this.
- `==` (loose): coerces types first. Many edge cases. Avoid in production.

One valid use of `==`: `value == null` catches BOTH `null` AND `undefined`:

```js
value == null // true if value is null OR undefined
// Equivalent to: value === null || value === undefined
// Useful as a quick null/undefined guard in legacy code
```

---

**Q9. What is a closure? Give a real-world example.**

> **💡 Answer:** A closure is a function that retains access to variables from its outer lexical scope even after the outer function has finished executing. The inner function holds a **live reference** (not a copy) to those outer variables.

```js
// Real-world: private bank account balance
function createAccount(initial) {
  let balance = initial // private — cannot be accessed directly

  return {
    deposit(n) {
      balance += n
      return balance
    },
    withdraw(n) {
      if (n > balance) return 'Insufficient funds'
      balance -= n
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
console.log(acc.balance) // undefined — balance is truly private ✅
```

---

**Q10. What is a Higher Order Function? Name 5 built-in examples.**

> **💡 Answer:** A function that takes another function as argument AND/OR returns a function.

**Built-in HOFs:** `Array.map`, `Array.filter`, `Array.reduce`, `Array.forEach`, `Array.sort`, `setTimeout`, `setInterval`, `addEventListener`, `Promise.then`

```js
// Custom HOF — takes a function
function applyTwice(fn, x) {
  return fn(fn(x))
}
applyTwice((x) => x * 2, 3) // 3 → 6 → 12

// Custom HOF — returns a function
function greetWith(greeting) {
  return (name) => `${greeting}, ${name}!`
}
const sayHello = greetWith('Hello')
sayHello('Harsh') // "Hello, Harsh!"
```

---

**Q11. Arrow function vs Regular function — what are the key differences?**

> **💡 Answer:**

| Feature     | Regular Function                     | Arrow Function                       |
| ----------- | ------------------------------------ | ------------------------------------ |
| `this`      | Own (dynamic — depends on call site) | Outer (lexical — from where defined) |
| `arguments` | ✅ has it                            | ❌ no                                |
| Constructor | ✅ can use `new`                     | ❌ cannot                            |
| Hoisted     | ✅ (declaration)                     | ❌                                   |
| Best for    | Object methods, constructors         | Callbacks, array methods             |

```js
const obj = {
  name: 'Harsh',
  // ❌ Arrow: this → outer scope (global/undefined), NOT obj
  bad: () => `Hi ${this?.name}`,
  // ✅ Regular: this → the calling object (obj)
  good() {
    return `Hi ${this.name}`
  },
}
obj.bad() // "Hi undefined"
obj.good() // "Hi Harsh"
```

---

**Q12. What is the difference between `map`, `filter`, and `reduce`?**

> **💡 Answer:**

| Method   | Purpose                          | Returns                          |
| -------- | -------------------------------- | -------------------------------- |
| `map`    | Transform each element           | New array — **same length**      |
| `filter` | Keep elements matching condition | New array — **shorter or equal** |
| `reduce` | Combine all to one result        | **Single value** — any type      |

```js
const nums = [1, 2, 3, 4, 5]
nums.map((n) => n * 2) // [2, 4, 6, 8, 10]
nums.filter((n) => n % 2 === 0) // [2, 4]
nums.reduce((acc, n) => acc + n, 0) // 15

// Chained pipeline
nums
  .filter((n) => n > 2) // [3, 4, 5]
  .map((n) => n ** 2) // [9, 16, 25]
  .reduce((a, b) => a + b, 0) // 50
```

---

**Q13. What is the difference between `slice` and `splice`? Which one mutates?**

> **💡 Answer:**

- **`slice(start, end)`** → NON-DESTRUCTIVE — returns a copy, original unchanged. `end` is exclusive.
- **`splice(start, count, ...items)`** → DESTRUCTIVE — modifies original, returns removed elements.

```js
let arr = [1, 2, 3, 4, 5]

// slice — safe, original unchanged
arr.slice(1, 3) // returns [2, 3] — arr still [1,2,3,4,5]

// splice — destructive, modifies original
arr.splice(1, 2) // returns [2, 3] — arr is now [1, 4, 5]
```

Memory trick: **Spl**ice = **Spl**it the original.

---

**Q14. Why does default `.sort()` give wrong results for numbers? How do you fix it?**

> **💡 Answer:** `.sort()` by default converts elements to **strings** and sorts **lexicographically** (alphabetically). So `100` comes before `2` because `"1"` < `"2"`. Fix: always provide a numeric comparator function.

```js
;[10, 2, 100, 21]
  .sort() // [10, 100, 2, 21] ❌ alphabetical
  [(10, 2, 100, 21)].sort((a, b) => a - b) // [2, 10, 21, 100] ✅ ascending
  [(10, 2, 100, 21)].sort((a, b) => b - a) // [100, 21, 10, 2] ✅ descending
```

---

**Q15. What is shallow copy vs deep copy? How do you create each?**

> **💡 Answer:**

- **Shallow copy**: top-level properties are independent, but nested objects/arrays still share references.
- **Deep copy**: completely independent at every level — changes to copy never affect the original.

```js
const orig = { a: 1, nested: { b: 2 } }

// Shallow — nested still shared
const shallow = { ...orig }
shallow.nested.b = 99
console.log(orig.nested.b) // 99 ← AFFECTED!

// Deep — JSON method (simple objects only)
const deep = JSON.parse(JSON.stringify(orig))
deep.nested.b = 99
console.log(orig.nested.b) // 2 ← SAFE ✅

// Deep — modern (handles Dates, Maps, Sets too)
const deep2 = structuredClone(orig)
```

---

**Q16. What is optional chaining (`?.`)? When should you use it?**

> **💡 Answer:** `?.` safely accesses nested properties on potentially `null`/`undefined` values. Returns `undefined` instead of throwing `TypeError`. Use it whenever accessing properties on data that might not exist (API responses, optional config, user input).

```js
const user = null
user.profile.name // ❌ TypeError: Cannot read 'profile' of null
user?.profile?.name // undefined ✅ — no error

// Works with methods too
user?.greet?.() // undefined ✅

// Combine with ?? for defaults
user?.address?.city ?? 'Unknown city' // "Unknown city"
```

---

**Q17. What is the difference between `||` and `??` for default values?**

> **💡 Answer:**

- `||` uses right side for ANY falsy value — `false`, `0`, `""`, `null`, `undefined`, `NaN`
- `??` uses right side ONLY for `null` or `undefined`

Use `??` whenever `0`, `""`, or `false` are valid values that should NOT trigger the default.

```js
const score = 0
score || 'no score' // "no score" ❌ — 0 is valid but treated as falsy!
score ?? 'no score' // 0 ✅ — 0 is preserved

const label = ''
label || 'Untitled' // "Untitled" ❌ — empty string might be intentional
label ?? 'Untitled' // "" ✅ — preserved
```

---

**Q18. What does `Object.freeze()` do? Is it deep?**

> **💡 Answer:** `Object.freeze()` prevents adding, deleting, or modifying the top-level properties of an object. It is **shallow** — nested objects inside are NOT frozen.

```js
const obj = Object.freeze({ x: 1, inner: { y: 2 } })
obj.x = 99 // silently fails — x stays 1
obj.z = 'new' // silently fails — not added
obj.inner.y = 99 // WORKS — inner object is not frozen!

console.log(obj.x) // 1 ✅
console.log(obj.inner.y) // 99 — nested is mutable
```

---

**Q19. What is the output of this code? Explain.**

```js
let a = { x: 1 }
let b = a
b.x = 2
console.log(a.x)
```

> **💡 Answer:** `2`. Objects are reference types — `b = a` copies the memory **address**, not the object itself. Both `a` and `b` point to the same object in memory. Modifying `b.x` modifies the shared object, so `a.x` also reflects the change.

---

**Q20. What is `NaN`? How do you reliably check for it?**

> **💡 Answer:** `NaN` (Not a Number) is the result of invalid math operations. Key quirks:

- `typeof NaN === "number"` — ironically, NaN has type "number"
- `NaN !== NaN` — NaN is the only value in JS not equal to itself!
- `Number.isNaN()` is the reliable check (doesn't coerce first)

```js
console.log('abc' - 1) // NaN — invalid operation
console.log(NaN === NaN) // false ← NaN ≠ itself!
console.log(isNaN('hello')) // true — but coerces first (unreliable)
console.log(Number.isNaN(NaN)) // true ✅ correct
console.log(Number.isNaN('hello')) // false ✅ — "hello" is not NaN, it's a string
```

---

**Q21. What is the scope chain? How does variable lookup work?**

> **💡 Answer:** When JavaScript encounters a variable name, it searches in this order:

1. Current (innermost) scope
2. Parent scope
3. Grandparent scope
4. … all the way up to global scope
5. If not found anywhere → `ReferenceError`

```js
let x = 'global'
function outer() {
  let x = 'outer'
  function inner() {
    // Scope chain lookup: inner → outer → global
    // Finds 'x' in outer scope first
    console.log(x) // "outer" — lexical scope
  }
  inner()
}
outer()
```

---

**Q22. What is the difference between primitive and reference types?**

> **💡 Answer:**

- **Primitive**: stored by value. Copying creates an independent copy. Comparison checks actual value.
- **Reference**: stored by address. Copying shares the same data. Comparison checks memory address, not contents.

```js
// Primitive — independent
let a = 5
let b = a
b = 10
console.log(a) // 5 — unchanged ✅

// Reference — shared
let arr1 = [1, 2, 3]
let arr2 = arr1
arr2.push(4)
console.log(arr1) // [1,2,3,4] — also changed! ❌

// Two arrays with same content are NOT equal (different addresses)
;[1, 2, 3] === [1, 2, 3] // false — different objects in memory
```

---

**Q23. What is an IIFE? What problem does it solve?**

> **💡 Answer:** An Immediately Invoked Function Expression — a function that runs immediately upon creation, creating a private scope that doesn't pollute the global namespace.

```js
;(function () {
  let config = { debug: true } // private — not globally accessible
  // init code runs once here
})()
// config → ReferenceError — private ✅

// Modern: use ES6 modules instead (import/export)
```

---

**Q24. What is the difference between `rest` and `spread` (both use `...`)?**

> **💡 Answer:** Same syntax, opposite directions:

- **Rest** → COLLECTS multiple values INTO an array (in function parameters)
- **Spread** → EXPANDS an array/object OUT into individual items

```js
// Rest — gathers remaining args into array
function sum(first, ...rest) {
  return first + rest.reduce((a, b) => a + b, 0)
}
sum(1, 2, 3, 4) // first=1, rest=[2,3,4] → 10

// Spread — expands array into individual args/items
const nums = [3, 1, 4, 1, 5]
Math.max(...nums) // Math.max(3,1,4,1,5) → 5
const copy = [...nums] // new array [3,1,4,1,5]
const more = [0, ...nums] // [0,3,1,4,1,5]
```

---

**Q25. What is lexical scoping?**

> **💡 Answer:** Lexical (static) scoping means a function's scope is determined by WHERE IT IS WRITTEN in the source code — not where it is called. Inner functions can access variables from all enclosing scopes at their point of definition, regardless of where they are later called.

```js
let x = 'global'
function outer() {
  let x = 'outer'
  return () => x // arrow fn closes over outer's x at definition time
}
const fn = outer()
fn() // "outer" — even though called in global scope, uses where DEFINED
```

This is what makes closures possible in JavaScript.

---

## Section 15 — Practice Tasks with Answers

> **📝 Note:** Attempt every task yourself before reading the solution. Writing code from scratch is exactly what interviews test. Work through each task in your browser console or a playground like CodeSandbox.

---

### Level 1 — Fundamentals

**Task 1: Value Analyzer**
Write a function that accepts any value and returns its type, truthy/falsy nature, and whether it's primitive or reference.

```js
function analyzeValue(val) {
  return {
    value: val,
    type: typeof val,
    isTruthy: !!val,
    isPrimitive: val !== Object(val), // Object(primitive) creates wrapper object
    isNullOrUndefined: val == null, // true for both null and undefined
  }
}

console.log(analyzeValue(0))
// { value:0, type:"number", isTruthy:false, isPrimitive:true, isNullOrUndefined:false }
console.log(analyzeValue([]))
// { value:[], type:"object", isTruthy:true, isPrimitive:false, isNullOrUndefined:false }
console.log(analyzeValue(null))
// { value:null, type:"object", isTruthy:false, isPrimitive:true, isNullOrUndefined:true }
```

---

**Task 2: Temperature Converter**
Write two functions: celsius to fahrenheit and fahrenheit to celsius.

```js
const celsiusToFahrenheit = (c) => +((c * 9) / 5 + 32).toFixed(2)
const fahrenheitToCelsius = (f) => +(((f - 32) * 5) / 9).toFixed(2)

console.log(celsiusToFahrenheit(0)) // 32
console.log(celsiusToFahrenheit(100)) // 212
console.log(fahrenheitToCelsius(98.6)) // 37   (body temperature)
console.log(fahrenheitToCelsius(32)) // 0
```

---

**Task 3: Swap Without Third Variable**
Swap two variables without using a temporary variable.

```js
let a = 'hello',
  b = 'world'

// Method 1: Destructuring (cleanest — works for any type)
;[a, b] = [b, a]
console.log(a, b) // "world" "hello"

// Method 2: Arithmetic (numbers only)
let x = 5,
  y = 3
x = x + y // 8
y = x - y // 5 (original x)
x = x - y // 3 (original y)
console.log(x, y) // 3 5
```

---

### Level 2 — Control Flow

**Task 4: FizzBuzz**
Print 1-100. Multiples of 3 → "Fizz", of 5 → "Buzz", of both → "FizzBuzz".

```js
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
  if (typeof name !== 'string' || !name.trim()) {
    return 'Error: valid name required'
  }
  if (typeof score !== 'number' || Number.isNaN(score)) {
    return 'Error: score must be a number'
  }
  if (score < 0 || score > 100) {
    return 'Error: score must be between 0 and 100'
  }

  const grades = [
    [90, 'A', 'Excellent!'],
    [75, 'B', 'Good job!'],
    [60, 'C', 'Average'],
    [40, 'D', 'Needs improvement'],
    [0, 'F', 'Failed'],
  ]
  const [, grade, remark] = grades.find(([min]) => score >= min)

  return `${name}: ${score}/100 → Grade ${grade} (${remark})`
}

console.log(gradeReport('Harsh', 92)) // "Harsh: 92/100 → Grade A (Excellent!)"
console.log(gradeReport('Priya', 38)) // "Priya: 38/100 → Grade F (Failed)"
console.log(gradeReport('', 80)) // "Error: valid name required"
console.log(gradeReport('Dev', 105)) // "Error: score must be between 0 and 100"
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

**Task 7: Fibonacci Sequence (3 Approaches)**

```js
// Iterative — most efficient O(n) time O(1) space
function fibIter(n) {
  if (n <= 1) return n
  let [prev, curr] = [0, 1]
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr]
  return curr
}

// Recursive with memoization — O(n) time and space
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n]
  if (n <= 1) return n
  return (memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo))
}

// Generate sequence
const fibSequence = (n) => Array.from({ length: n }, (_, i) => fibIter(i))

console.log(fibIter(10)) // 55
console.log(fibSequence(8)) // [0, 1, 1, 2, 3, 5, 8, 13]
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
console.log(isArmstrong(153)) // true  (1³+5³+3³ = 153)
console.log(isArmstrong(370)) // true  (3³+7³+0³ = 370)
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
// { bmi: 23.88, category: "Normal weight", advice: "Maintain current lifestyle" }
console.log(calculateBMI(95, 1.7))
// { bmi: 32.87, category: "Obese", advice: "Consult a healthcare provider" }
```

---

**Task 10: Memoize Function (Closure + Cache)**

```js
function memoize(fn) {
  const cache = new Map() // lives in closure

  return function (...args) {
    const key = JSON.stringify(args)
    if (cache.has(key)) {
      console.log('Cache hit for:', args)
      return cache.get(key)
    }
    const result = fn.apply(this, args)
    cache.set(key, result)
    return result
  }
}

const slowSquare = memoize((n) => {
  console.log('Computing...')
  return n * n
})

slowSquare(5) // "Computing..." → 25
slowSquare(5) // "Cache hit for: [5]" → 25 (instant)
slowSquare(3) // "Computing..." → 9
```

---

**Task 11: Tax Calculator Factory (Closure Pattern)**

```js
function createTaxCalculator(taxPct) {
  // taxPct lives in closure — remembered across all calls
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
const gst12 = createTaxCalculator(12)
const gst18 = createTaxCalculator(18)

console.log(gst18(1000))
// { original: 1000, taxRate: "18%", taxAmount: 180, total: 1180 }
console.log(gst5(500))
// { original: 500, taxRate: "5%", taxAmount: 25, total: 525 }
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
  { name: 'Harsh', score: 92 },
  { name: 'Priya', score: 38 },
  { name: 'Rahul', score: 76 },
  { name: 'Dev', score: 55 },
]
console.log(analyzeScores(data))
// { count:4, average:65.25, highest:{score:92,student:"Harsh"},
//   lowest:{score:38,student:"Priya"}, passed:3, failed:1, grades:{A:1,B:1,C:1,F:1} }
```

---

**Task 13: Remove Duplicates (3 Methods)**

```js
const arr = [1, 2, 2, 3, 4, 4, 5, 1, 3]

// Method 1: Set (cleanest — O(n))
const u1 = [...new Set(arr)] // [1, 2, 3, 4, 5]

// Method 2: filter + indexOf
const u2 = arr.filter((v, i) => arr.indexOf(v) === i)

// Method 3: reduce
const u3 = arr.reduce((acc, v) => (acc.includes(v) ? acc : [...acc, v]), [])

console.log(u1, u2, u3) // all [1, 2, 3, 4, 5]
```

---

**Task 14: Implement Custom `map`, `filter`, `reduce`**

```js
function myMap(arr, fn) {
  const result = []
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) result.push(fn(arr[i], i, arr)) // handle sparse arrays
  }
  return result
}

function myFilter(arr, fn) {
  const result = []
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && fn(arr[i], i, arr)) result.push(arr[i])
  }
  return result
}

function myReduce(arr, fn, init) {
  let acc = init !== undefined ? init : arr[0]
  let start = init !== undefined ? 0 : 1
  for (let i = start; i < arr.length; i++) {
    if (i in arr) acc = fn(acc, arr[i], i, arr)
  }
  return acc
}

console.log(myMap([1, 2, 3], (x) => x * 2)) // [2, 4, 6]
console.log(myFilter([1, 2, 3, 4], (x) => x % 2 === 0)) // [2, 4]
console.log(myReduce([1, 2, 3, 4, 5], (a, b) => a + b)) // 15
```

---

**Task 15: Flatten Nested Array**

```js
// Built-in
;[1, [2, [3, [4]]]].flat(Infinity) // [1, 2, 3, 4]

// Custom recursive
function flatten(arr, depth = Infinity) {
  return arr.reduce((acc, val) => {
    if (Array.isArray(val) && depth > 0) {
      return acc.concat(flatten(val, depth - 1))
    }
    return acc.concat(val)
  }, [])
}

console.log(flatten([1, [2, [3, [4]]]])) // [1, 2, 3, 4]
console.log(flatten([1, [2, [3, [4]]]], 1)) // [1, 2, [3, [4]]]
console.log(flatten([1, [2, [3, [4]]]], 2)) // [1, 2, 3, [4]]
```

---

### Level 6 — Objects

**Task 16: Deep Object Equality Check**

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
console.log(deepEqual([1, 2], { 0: 1, 1: 2 })) // false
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
  { name: 'Harsh', city: 'Bhopal' },
  { name: 'Rahul', city: 'Delhi' },
  { name: 'Priya', city: 'Bhopal' },
  { name: 'Anita', city: 'Delhi' },
  { name: 'Dev', city: 'Mumbai' },
]

console.log(groupBy(people, 'city'))
// { Bhopal:[{Harsh},{Priya}], Delhi:[{Rahul},{Anita}], Mumbai:[{Dev}] }

// Group by function (salary range)
const employees = [
  { name: 'A', salary: 80000 },
  { name: 'B', salary: 50000 },
  { name: 'C', salary: 95000 },
  { name: 'D', salary: 60000 },
]
console.log(groupBy(employees, (e) => (e.salary >= 70000 ? 'Senior' : 'Junior')))
// { Senior: [A, C], Junior: [B, D] }
```

---

**Task 18: Student Management System (Full CRUD)**

```js
function StudentManager() {
  const students = [] // private via closure

  return {
    addStudent(name, id) {
      if (students.find((s) => s.id === id)) return 'Error: ID already exists'
      students.push({ id, name, grades: {} })
      return `Added: ${name} (ID: ${id})`
    },

    addGrade(id, subject, grade) {
      const student = students.find((s) => s.id === id)
      if (!student) return 'Error: Student not found'
      if (grade < 0 || grade > 100) return 'Error: Grade must be 0-100'
      student.grades[subject] = grade
      return `Grade ${grade} added for ${student.name} in ${subject}`
    },

    getReport(id) {
      const student = students.find((s) => s.id === id)
      if (!student) return 'Error: Student not found'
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
mgr.addStudent('Harsh', 1)
mgr.addStudent('Priya', 2)
mgr.addGrade(1, 'Math', 92)
mgr.addGrade(1, 'Science', 85)
mgr.addGrade(2, 'Math', 78)

console.log(mgr.getReport(1))
// { name:"Harsh", id:1, grades:{Math:92,Science:85}, average:88.5, status:"Pass" }
console.log(mgr.getTopStudents(2))
// [{ name:"Harsh", avg:88.5 }, { name:"Priya", avg:78 }]
```

---

## Quick Reference Cheat Sheet

### Variables

```js
var  → function-scoped · hoisted→undefined · avoid
let  → block-scoped · TDZ · reassignable · for changing values
const → block-scoped · TDZ · not reassignable · USE BY DEFAULT
```

### Type Checks

```js
typeof val // "number"|"string"|"boolean"|"undefined"|"object"|"function"|"symbol"|"bigint"
Array.isArray(val) // ✅ correct array check (typeof [] → "object")
val === null // ✅ correct null check (typeof null → "object")
Number.isNaN(val) // ✅ correct NaN check (NaN !== NaN)
val == null // true for BOTH null AND undefined (useful shorthand)
```

### Falsy Values (only 7)

```js
false  0  -0  0n  ""  null  undefined  NaN
// Everything else → truthy — including [] {} "0" "false" -1
```

### Operators

```js
===  // always (not ==)
!==  // always (not !=)
??   // nullish coalescing — right side only if null/undefined
?.   // optional chaining — safe property access
?:   // ternary — conditional expression
&&   // short-circuits: returns first falsy or last value
||   // short-circuits: returns first truthy or last value
```

### Array Methods

```js
// MUTATING (change original):
push(x)         // add to end → new length
pop()           // remove from end → removed element
unshift(x)      // add to start → new length
shift()         // remove from start → removed element
splice(i,n,...) // remove/insert at index → removed elements
sort((a,b)=>)   // sort in place (ALWAYS use comparator for numbers)
reverse()       // reverse in place

// NON-MUTATING (return new, original unchanged):
slice(s,e)      // copy portion → new array
map(fn)         // transform each → new array (same length)
filter(fn)      // keep matching → new array (shorter)
reduce(fn,init) // combine all → single value
flat(depth)     // flatten nested → new array
concat(arr)     // merge → new array
find(fn)        // first matching element (or undefined)
findIndex(fn)   // index of first match (or -1)
some(fn)        // any match? → boolean
every(fn)       // all match? → boolean
includes(x)     // exists? → boolean
indexOf(x)      // first occurrence index (or -1)
join(sep)       // → string
```

### Object Methods

```js
Object.keys(obj) // → string[] of property names
Object.values(obj) // → any[] of property values
Object.entries(obj) // → [string, any][] of pairs
Object.assign({}, a, b) // merge (later overrides earlier)
Object.freeze(obj) // prevent modification (SHALLOW)
structuredClone(obj) // deep clone (modern — use this)
JSON.parse(JSON.stringify(obj)) // deep clone (simple objects only)
```

### Function Patterns

```js
function fn() {} // declaration — hoisted, callable before
const fn = function () {} // expression — not hoisted
const fn = () => {} // arrow — no 'this', no 'arguments'
const fn = (a, b = 0) => {} // default parameter
const fn = (...args) => {} // rest — collects into array
Math.max(...arr) // spread — expands array as args

// Closure — inner fn retains outer variables after outer fn ends
// HOF     — takes fn as arg OR returns fn
// Pure fn — same input → same output, no side effects
// IIFE    — (() => { ... })() — private scope, runs immediately
```

### Destructuring

```js
const [a, b, ...rest] = array // array — by position
const [x = 0, , z] = array // default + skip
const { key, key2: alias = def } = obj // object — by name
const { a, ...others } = obj // rest in object
function fn({ name, age = 0 }) {} // parameter destructuring
;[a, b] = [b, a] // elegant variable swap
```

### Copy Patterns

```js
// Shallow (top-level independent, nested shared)
[...arr]                          // array shallow copy
{ ...obj }                        // object shallow copy

// Deep (fully independent at all levels)
structuredClone(val)              // ✅ modern, handles most types
JSON.parse(JSON.stringify(val))   // works for plain data only
                                  // ❌ drops functions, undefined, Symbol
```

---

_[🏠 Back to Master Index](JS_Part1_MASTER_INDEX.md) | [← File 5: Arrays · Objects](JS_Part1_S12-13_Arrays_Objects.md)_

_JavaScript Part 1 complete · Next → Part 2: DOM · Events · Async · Fetch API_
