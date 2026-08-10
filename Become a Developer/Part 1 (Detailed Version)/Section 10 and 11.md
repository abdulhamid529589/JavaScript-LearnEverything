# JavaScript Part 1 — Sections 10 · 11

**Course:** Sheryians Coding School | **Part:** 1 of 4
**Covers:** Loops · Functions · Closures · Higher Order Functions

[🏠 Master Index](JS_Part1_MASTER_INDEX.md) &nbsp;|&nbsp; [← File 3: Data Types · Operators · Control Flow](JS_Part1_S7-9_DataTypes_Operators_ControlFlow.md) &nbsp;|&nbsp; [Next → File 5: Arrays · Objects](JS_Part1_S12-13_Arrays_Objects.md)

---

## 📚 Table of Contents

| #      | Section                             | Subsections                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **10** | [Loops](#section-10--loops)         | [10.1 When to Use Which Loop](#101-when-to-use-which-loop) · [10.2 for Loop](#102-for-loop) · [10.3 while Loop](#103-while-loop) · [10.4 do...while Loop](#104-dowhile-loop) · [10.5 break & continue](#105-break--continue) · [10.6 for...of & for...in](#106-forof--forin)                                                                                                                                                                                                                                                                                                                                                            |
| **11** | [Functions](#section-11--functions) | [11.1 Function Declaration](#111-function-declaration) · [11.2 Function Expression](#112-function-expression) · [11.3 Arrow Functions](#113-arrow-functions) · [11.4 Default, Rest & Spread Parameters](#114-default-rest--spread-parameters) · [11.5 Return Values](#115-return-values) · [11.6 First-Class Functions](#116-first-class-functions) · [11.7 Closures](#117-closures) · [11.8 Higher Order Functions](#118-higher-order-functions) · [11.9 Pure vs Impure Functions](#119-pure-vs-impure-functions) · [11.10 IIFE](#1110-iife--immediately-invoked-function-expression) · [11.11 Lexical Scoping](#1111-lexical-scoping) |

---

## Section 10 — Loops

### 10.1 When to Use Which Loop

> **📝 Note:** Choosing the right loop type for the right situation is a mark of an experienced developer. The key question before writing any loop: do you know HOW MANY times it should repeat, or do you only know WHEN TO STOP?

| Loop         | Use When                           | Key Feature                                 |
| ------------ | ---------------------------------- | ------------------------------------------- |
| `for`        | Know exact start, end, and step    | Packs init + condition + update in one line |
| `while`      | Know stopping condition, not count | Checks condition BEFORE each iteration      |
| `do...while` | Must run at least once             | Checks condition AFTER each iteration       |
| `for...of`   | Iterate VALUES of arrays/iterables | Clean, no index management                  |
| `for...in`   | Iterate KEYS of plain objects      | Gives property names                        |
| `.forEach()` | Iterate array with side effects    | Functional style, no return value           |

### 10.2 `for` Loop

> **💡 Description:** The `for` loop packs three parts into one line: initialization (where to start), condition (when to stop), and update (how to advance each step). All three are optional — but omitting the condition creates an infinite loop. Perfect when you know the exact range in advance.

```js
// Basic structure
// for (initialization; condition; update) { body }

// Count up: 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(i) // 1, 2, 3, 4, 5
}

// Count down: 10 to 1
for (let i = 10; i >= 1; i--) {
  console.log(i) // 10, 9, 8 ... 1
}

// Skip values — step by 2
for (let i = 0; i <= 20; i += 2) {
  console.log(i) // 0, 2, 4, 6 ... 20
}

// Sum 1 to 100 (Gauss's formula check)
let sum = 0
for (let i = 1; i <= 100; i++) sum += i
console.log(sum) // 5050

// Multiplication table of 7
for (let i = 1; i <= 10; i++) {
  console.log(`7 × ${i} = ${7 * i}`)
}

// Nested for loop — row × column grid
for (let row = 1; row <= 3; row++) {
  let line = ''
  for (let col = 1; col <= 3; col++) {
    line += `(${row},${col}) `
  }
  console.log(line)
}
// (1,1) (1,2) (1,3)
// (2,1) (2,2) (2,3)
// (3,1) (3,2) (3,3)
```

### 10.3 `while` Loop

> **📝 Note:** Use `while` when you don't know the number of iterations in advance — only the stopping condition. CRITICAL: something inside the loop MUST eventually make the condition false. Forgetting this creates an infinite loop that crashes the tab/program.

```js
// Basic while
let i = 1
while (i <= 5) {
  console.log(i)
  i++ // ← CRITICAL — must eventually make condition false
}

// Real use case: count digits in a number
function countDigits(n) {
  if (n === 0) return 1
  n = Math.abs(n) // handle negative numbers
  let count = 0
  while (n > 0) {
    n = Math.floor(n / 10) // remove last digit each iteration
    count++
  }
  return count
}
console.log(countDigits(12345)) // 5
console.log(countDigits(-99)) // 2
console.log(countDigits(0)) // 1

// Real use case: reverse a number
function reverseNumber(n) {
  let reversed = 0
  n = Math.abs(n)
  while (n > 0) {
    reversed = reversed * 10 + (n % 10) // extract last digit and build
    n = Math.floor(n / 10)
  }
  return reversed
}
console.log(reverseNumber(12345)) // 54321
```

### 10.4 `do...while` Loop

> **💡 Description:** The `do...while` loop guarantees the body executes at least ONCE — the condition is evaluated AFTER the first run. Classic use case: showing a menu or form at least once, then repeating if needed. Rarely used in modern JavaScript, but important to understand.

```js
// Basic do...while
let count = 1
do {
  console.log(count) // always runs at least once
  count++
} while (count <= 5)
// Output: 1, 2, 3, 4, 5

// Runs even when condition starts as false
let x = 100
do {
  console.log(x) // prints 100 — runs once even though 100 < 5 is false
  x++
} while (x < 5) // false immediately — loop exits after first run

// Difference from while
let n = 10
while (n < 5) {
  console.log('while')
} // never runs (10 < 5 is false)
do {
  console.log('do-while')
} while (n < 5) // runs once!
```

### 10.5 `break` & `continue`

> **📝 Note:** `break` exits the loop entirely — no more iterations. `continue` skips only the current iteration and jumps to the next one. Both give you fine-grained control and prevent unnecessary processing, making loops more efficient.

```js
// ── break — exit loop early ───────────────────────────────────
// Find first multiple of 7
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log('First multiple of 7:', i) // 7
    break // exit immediately — no point continuing
  }
}

// Search for element — exit when found
const names = ['Alice', 'Bob', 'Harsh', 'Priya']
let found = -1
for (let i = 0; i < names.length; i++) {
  if (names[i] === 'Harsh') {
    found = i
    break // no need to check remaining elements
  }
}
console.log(found !== -1 ? `Found at index ${found}` : 'Not found')

// ── continue — skip current iteration ────────────────────────
// Print numbers 1-20, skip multiples of 3
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) continue // skip this iteration
  process.stdout.write(i + ' ')
}
// 1 2 4 5 7 8 10 11 13 14 16 17 19 20

// Collect only even numbers
let evens = []
for (let i = 1; i <= 20; i++) {
  if (i % 2 !== 0) continue // skip odd
  evens.push(i)
}
console.log(evens) // [2,4,6,8,10,12,14,16,18,20]

// First 5 prime numbers using break + continue
function isPrime(n) {
  if (n < 2) return false
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false
  }
  return true
}
let primeCount = 0
for (let i = 2; primeCount < 5; i++) {
  if (!isPrime(i)) continue
  console.log(i)
  primeCount++
}
// 2, 3, 5, 7, 11
```

### 10.6 `for...of` & `for...in`

> **📝 Note:** `for...of` iterates over **VALUES** of any iterable (arrays, strings, Sets, Maps). `for...in` iterates over **KEYS** of plain objects. Never use `for...in` on arrays — it may include inherited prototype properties and doesn't guarantee order.

```js
// ── for...of — VALUES of iterables ───────────────────────────
const fruits = ['apple', 'banana', 'mango']

for (let fruit of fruits) {
  console.log(fruit) // apple, banana, mango
}

// With index — use .entries()
for (let [index, fruit] of fruits.entries()) {
  console.log(`${index}: ${fruit}`) // 0: apple, 1: banana, 2: mango
}

// Works on strings — character by character
for (let char of 'Hello') {
  console.log(char) // H, e, l, l, o
}

// Works on Set — unique values
const unique = new Set([1, 2, 2, 3, 3])
for (let val of unique) {
  console.log(val) // 1, 2, 3
}

// ── for...in — KEYS of plain objects ─────────────────────────
const user = { name: 'Harsh', age: 26, city: 'Bhopal' }

for (let key in user) {
  console.log(`${key}: ${user[key]}`)
  // name: Harsh
  // age: 26
  // city: Bhopal
}

// ⚠️ Never use for...in on arrays
const arr = [10, 20, 30]
for (let key in arr) {
  console.log(key) // "0", "1", "2" — strings, not numbers!
  console.log(typeof key) // "string" — indices come back as strings
}
// Use for...of or .forEach() for arrays instead
```

---

## Section 11 — Functions

> **📝 Note:** Functions are the single most important building block in JavaScript. They enable code reuse, abstraction, encapsulation, and every advanced pattern — callbacks, promises, async/await, closures, modules. Time spent mastering functions pays dividends across your entire JavaScript career.

> **💡 Description:** A function is a named, reusable block of code. Think of it as a recipe: write it once, cook it (call it) whenever needed, with whatever ingredients (arguments) are appropriate each time. The recipe definition and the act of cooking are completely separate.

### 11.1 Function Declaration

> **📝 Note:** Function declarations are **fully hoisted** — both the name and the entire body are moved to the top of their scope before execution. This means you can call a function declaration before it appears in the code. This is unique to function declarations only.

```js
// ── NOTE ──────────────────────────────────────────────────────
// Syntax: function name(parameters) { body; return value; }
// - Fully hoisted — callable BEFORE the declaration line
// - Named — shows up clearly in stack traces for debugging
// - Creates a variable with the function's name in current scope
// ─────────────────────────────────────────────────────────────

// Call BEFORE declaration — works because of hoisting
console.log(add(3, 4)) // 7 ✅ no error

function add(a, b) {
  return a + b
}

// With default parameters
function greet(name = 'Guest', greeting = 'Hello') {
  return `${greeting}, ${name}!`
}
console.log(greet()) // "Hello, Guest!"
console.log(greet('Harsh')) // "Hello, Harsh!"
console.log(greet('Harsh', 'Hi')) // "Hi, Harsh!"

// With multiple parameters and validation
function divide(a, b) {
  if (b === 0) return 'Cannot divide by zero'
  return a / b
}
console.log(divide(10, 2)) // 5
console.log(divide(10, 0)) // "Cannot divide by zero"
```

### 11.2 Function Expression

> **📝 Note:** A function expression stores a function in a variable. It is NOT hoisted (follows `let`/`const` rules — TDZ applies). Must be defined before calling. Can be anonymous (no name after `function`) or named (name only visible inside for recursion/stack traces).

```js
// Anonymous function expression
const multiply = function (a, b) {
  return a * b
}
console.log(multiply(3, 4)) // 12

// Named function expression — name usable inside only
const factorial = function fact(n) {
  if (n <= 1) return 1
  return n * fact(n - 1) // 'fact' accessible here for recursion
}
console.log(factorial(5)) // 120
// fact(5); // ❌ ReferenceError — 'fact' not accessible outside

// ❌ Cannot call before definition
// console.log(square(5)); // ❌ ReferenceError: Cannot access before init
const square = function (x) {
  return x * x
}
console.log(square(5)) // 25 ✅ works after definition
```

### 11.3 Arrow Functions

> **📝 Note:** Arrow functions are the modern ES6 concise syntax. Key differences from regular functions: **no own `this`** (uses enclosing scope's `this`), no `arguments` object, cannot be used as constructors. Best for: callbacks, array methods, short utility functions. Avoid for: object methods (need `this`).

```js
// ── Syntax forms from longest to shortest ────────────────────
// Full syntax
const add1 = (a, b) => {
  return a + b
}

// Implicit return — single expression, no {} and no return keyword
const add2 = (a, b) => a + b

// Single parameter — parentheses optional
const square = (x) => x * x
const double = (x) => x * 2

// No parameters — empty parentheses required
const greet = () => 'Hello!'
const getRandom = () => Math.random()

// Returning an object literal — wrap in () to avoid {} confusion
const makeUser = (name, age) => ({ name, age })
console.log(makeUser('Harsh', 26)) // { name: "Harsh", age: 26 }

// ── Most common use: array method callbacks ───────────────────
const nums = [1, 2, 3, 4, 5]
const doubled = nums.map((n) => n * 2) // [2,4,6,8,10]
const evens = nums.filter((n) => n % 2 === 0) // [2,4]
const total = nums.reduce((acc, n) => acc + n, 0) // 15

// ── Critical: 'this' binding difference ──────────────────────
const obj = {
  name: 'Harsh',
  // ❌ Arrow: no own 'this' — uses outer (global/module) this
  arrowMethod: () => `Hi from ${this?.name}`, // undefined
  // ✅ Regular: has own 'this' — refers to the calling object
  regularMethod() {
    return `Hi from ${this.name}`
  }, // "Harsh"
}
console.log(obj.arrowMethod()) // "Hi from undefined"
console.log(obj.regularMethod()) // "Hi from Harsh"
```

### 11.4 Default, Rest & Spread Parameters

> **💡 Description:** Default parameters provide fallback values when arguments are missing. Rest parameters collect all remaining arguments into a real array. Spread expands an array into individual arguments. Together they make functions flexible, robust, and self-documenting.

```js
// ── Default parameters ────────────────────────────────────────
function createProfile(name = 'Anonymous', age = 0, role = 'user') {
  return { name, age, role }
}
createProfile() // { name:"Anonymous", age:0, role:"user" }
createProfile('Harsh', 26) // { name:"Harsh", age:26, role:"user" }
createProfile('Harsh', 26, 'admin') // { name:"Harsh", age:26, role:"admin" }

// Default using earlier parameter value
function createBox(width = 100, height = width) {
  // height defaults to width
  return { width, height }
}
console.log(createBox()) // { width: 100, height: 100 }
console.log(createBox(200)) // { width: 200, height: 200 }

// ── Rest parameters (...) — must be LAST parameter ───────────
function sum(...numbers) {
  // numbers is a real Array
  return numbers.reduce((a, b) => a + b, 0)
}
console.log(sum(1, 2, 3)) // 6
console.log(sum(1, 2, 3, 4, 5)) // 15
console.log(sum()) // 0 (empty array reduce with 0 init)

// Mix: named params + rest (rest collects everything after named params)
function log(level, timestamp, ...messages) {
  messages.forEach((m) => console.log(`[${level}] ${timestamp}: ${m}`))
}
log('INFO', '10:00', 'Server started', 'Port 3000 ready')

// ── Spread in function calls ──────────────────────────────────
const nums = [3, 1, 4, 1, 5, 9, 2, 6]
console.log(Math.max(...nums)) // 9 — spread array as individual args
console.log(Math.min(...nums)) // 1

const addThree = (a, b, c) => a + b + c
console.log(addThree(...[10, 20, 30])) // 60
```

### 11.5 Return Values

> **📝 Note:** The `return` statement serves two purposes: it immediately exits the function AND optionally sends a value back to the caller. A function with no `return` statement (or `return` with no value) implicitly returns `undefined`. The returned value replaces the function call expression.

```js
// ── return exits AND sends a value ───────────────────────────
function calculateBMI(weight, height) {
  if (height <= 0) return null // early exit — guard clause
  return weight / (height * height) // exit + send result
  console.log('unreachable') // never runs after return!
}

let bmi = calculateBMI(69, 1.7)
console.log(bmi) // 23.88...

// ── No return → returns undefined ────────────────────────────
function printName(name) {
  console.log(name) // side effect — prints to console
  // no return statement
}
let result = printName('Harsh') // prints "Harsh"
console.log(result) // undefined

// ── Return complex values ─────────────────────────────────────
function getUserInfo(id) {
  return {
    id,
    name: 'Harsh',
    isActive: true,
    joinedAt: new Date().toISOString(),
  }
}
const info = getUserInfo(1)
console.log(info.name) // "Harsh"
```

### 11.6 First-Class Functions

> **📝 Note:** In JavaScript, functions are "first-class citizens" — they can be treated exactly like any other value: stored in variables, passed as arguments to other functions, returned from functions, and stored in arrays or objects. This is the foundation that enables closures, HOFs, callbacks, and all functional programming.

```js
// 1. Stored in a variable (function expression — already seen)
const sayHi = () => 'Hi!'

// 2. Passed as argument (callback pattern)
function executeWith(a, b, operation) {
  return operation(a, b)
}
console.log(executeWith(5, 3, (a, b) => a + b)) // 8
console.log(executeWith(5, 3, (a, b) => a * b)) // 15

// 3. Returned from a function (factory pattern)
function createMultiplier(factor) {
  return (n) => n * factor // returning a function
}
const double = createMultiplier(2)
const triple = createMultiplier(3)
console.log(double(5)) // 10
console.log(triple(5)) // 15

// 4. Stored in object (methods and strategy pattern)
const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b !== 0 ? a / b : 'Error'),
}
console.log(calculator.add(10, 5)) // 15
console.log(calculator['multiply'](4, 3)) // 12 — bracket notation works too

// 5. Stored in array
const validators = [(x) => x !== null, (x) => x !== undefined, (x) => x.length > 0]
const isValid = (str) => validators.every((fn) => fn(str))
console.log(isValid('Harsh')) // true
console.log(isValid('')) // false
```

### 11.7 Closures

> **📝 Note:** A closure is created when a function accesses variables from its outer lexical scope even AFTER the outer function has finished executing. The inner function maintains a **live reference** (not a copy) to those outer variables — they persist in memory as long as the closure exists.

> **💡 Description:** Backpack analogy: when an inner function is created inside an outer function, it "packs" all the accessible outer variables into its backpack. Even after the outer function is done and gone, the inner function still carries its backpack everywhere it goes. Every call to the inner function can reach into the backpack and use or modify those variables.

```js
// ── Basic closure ─────────────────────────────────────────────
function makeCounter() {
  let count = 0 // this variable lives in the closure

  return function () {
    // this function IS the closure
    count++ // accesses outer 'count' via backpack
    return count
  }
}

const counter = makeCounter() // outer fn done — but count persists!
console.log(counter()) // 1
console.log(counter()) // 2
console.log(counter()) // 3

// Each call to makeCounter creates a SEPARATE, INDEPENDENT closure
const c1 = makeCounter()
const c2 = makeCounter() // completely separate count variable!
c1()
c1() // c1's count = 2
c2() // c2's count = 1 — independent from c1 ✅

// ── Real-world: private bank account ──────────────────────────
function createBankAccount(initialBalance) {
  let balance = initialBalance // private — inaccessible from outside

  return {
    deposit(amount) {
      if (amount <= 0) return 'Invalid amount'
      balance += amount
      return `Deposited ${amount}. Balance: ${balance}`
    },
    withdraw(amount) {
      if (amount <= 0) return 'Invalid amount'
      if (amount > balance) return 'Insufficient funds'
      balance -= amount
      return `Withdrew ${amount}. Balance: ${balance}`
    },
    getBalance() {
      return balance
    },
  }
}

const account = createBankAccount(1000)
console.log(account.deposit(500)) // "Deposited 500. Balance: 1500"
console.log(account.withdraw(200)) // "Withdrew 200. Balance: 1300"
console.log(account.getBalance()) // 1300
// account.balance → undefined — truly private! ✅

// ── Closure factory — discount generator ──────────────────────
function createDiscountFn(discountPct) {
  return function (price) {
    const discount = (price * discountPct) / 100
    return {
      original: price,
      discount: +discount.toFixed(2),
      final: +(price - discount).toFixed(2),
    }
  }
}

const apply10 = createDiscountFn(10)
const apply20 = createDiscountFn(20)
const apply50 = createDiscountFn(50)

console.log(apply10(1000)) // { original:1000, discount:100, final:900 }
console.log(apply20(500)) // { original:500, discount:100, final:400 }

// ── Closure in event handlers (very common in real code) ───────
function attachCounter(buttonId) {
  let clickCount = 0 // private to this attachment

  document.getElementById(buttonId).addEventListener('click', function () {
    clickCount++ // closes over clickCount
    console.log(`Button clicked ${clickCount} times`)
  })
}
// Each button gets its own independent click counter
```

### 11.8 Higher Order Functions

> **📝 Note:** A Higher Order Function (HOF) is any function that **accepts a function as an argument AND/OR returns a function**. Built-in HOFs used constantly: `Array.map`, `Array.filter`, `Array.reduce`, `Array.sort`, `setTimeout`, `setInterval`, `addEventListener`, `Promise.then`. Writing your own HOFs is a key professional skill.

```js
// ── HOF that TAKES a function (callback pattern) ──────────────
function applyToAll(arr, fn) {
  return arr.map(fn) // fn is passed in — can be anything
}
console.log(applyToAll([1, 2, 3, 4], (n) => n * 2)) // [2,4,6,8]
console.log(applyToAll([1, 2, 3, 4], (n) => n ** 2)) // [1,4,9,16]

// ── HOF that RETURNS a function (factory/currying pattern) ─────
function createValidator(min, max) {
  return function (value) {
    // returned function closes over min, max
    return value >= min && value <= max
  }
}

const isValidAge = createValidator(0, 120)
const isValidScore = createValidator(0, 100)
const isValidTemp = createValidator(-50, 60)

console.log(isValidAge(25)) // true
console.log(isValidAge(150)) // false
console.log(isValidScore(85)) // true

// ── HOF that does BOTH — the decorator pattern ─────────────────
function withLogging(fn) {
  return function (...args) {
    console.log(`→ Calling ${fn.name}(${args.join(', ')})`)
    const result = fn(...args)
    console.log(`← ${fn.name} returned: ${result}`)
    return result
  }
}

function add(a, b) {
  return a + b
}
const loggedAdd = withLogging(add)

loggedAdd(3, 4)
// → Calling add(3, 4)
// ← add returned: 7

// ── HOF that COMPOSES functions ───────────────────────────────
function compose(...fns) {
  return (value) => fns.reduceRight((acc, fn) => fn(acc), value)
}

const double = (x) => x * 2
const addTen = (x) => x + 10
const square = (x) => x * x

const transform = compose(square, addTen, double)
console.log(transform(3)) // double(3)=6 → addTen(6)=16 → square(16)=256
```

### 11.9 Pure vs Impure Functions

> **📝 Note:** A **pure function** always produces the same output for the same input and has no side effects (doesn't modify external state, no I/O operations). Impure functions have side effects. Pure functions are predictable, testable, and safe to cache (memoize). Impure functions are necessary but should be isolated.

```js
// ── PURE functions ✅ ──────────────────────────────────────────
// Same input → always same output. No external changes.
const add = (a, b) => a + b
const getFullName = (first, last) => `${first} ${last}`
const calculateTax = (price, rate) => (price * rate) / 100

// Pure array operations — return new array, don't mutate original
const addItem = (arr, item) => [...arr, item]
const removeAt = (arr, index) => arr.filter((_, i) => i !== index)

// ── IMPURE functions ❌ ────────────────────────────────────────
// They modify external state (side effects)
let total = 0
function addToTotal(n) {
  total += n // ❌ side effect — modifies external variable
  return total // output depends on external state, not just input
}

function logMessage(msg) {
  console.log(msg) // ❌ side effect — I/O operation
}

function fetchData(url) {
  return fetch(url) // ❌ side effect — network call
}

// ── Converting impure to pure ─────────────────────────────────
// Impure — mutates original array
function addUserImpure(users, user) {
  users.push(user) // ❌ modifies original
}

// Pure — returns new array
function addUserPure(users, user) {
  return [...users, user] // ✅ original untouched
}

const users = ['Alice', 'Bob']
const newUsers = addUserPure(users, 'Harsh')
console.log(users) // ["Alice", "Bob"] — unchanged ✅
console.log(newUsers) // ["Alice", "Bob", "Harsh"]
```

### 11.10 IIFE — Immediately Invoked Function Expression

> **💡 Description:** An IIFE is a function that runs immediately the moment it is defined — it doesn't need to be called separately. Wrapping code in an IIFE creates a private scope that doesn't pollute the global namespace. This was the primary way to write modules before ES6's `import/export`.

```js
// ── Basic IIFE syntax ─────────────────────────────────────────
;(function () {
  let private = 'invisible outside'
  console.log('IIFE ran! Private value:', private)
})() // ← the () at end invokes it immediately

// private is NOT accessible here ✅

// ── Arrow function IIFE ───────────────────────────────────────
;(() => {
  console.log('Arrow IIFE ran!')
})()

// ── IIFE with parameters ──────────────────────────────────────
;((name, year) => {
  console.log(`Hello ${name}, it's ${year}!`)
})('Harsh', 2024)

// ── Module pattern using IIFE ─────────────────────────────────
// Creates an object with a clean public API and private internals
const bankModule = (function () {
  // Private — only accessible via returned methods
  let balance = 0
  const TRANSACTION_FEE = 2

  function applyFee(amount) {
    // private helper
    return amount - TRANSACTION_FEE
  }

  // Public API — returned object
  return {
    deposit(amount) {
      balance += amount
      return balance
    },
    withdraw(amount) {
      const net = applyFee(amount)
      balance -= net
      return balance
    },
    getBalance() {
      return balance
    },
  }
})()

bankModule.deposit(1000) // 1000
bankModule.withdraw(200) // 802 (200 - 2 fee = 198 withdrawn)
// bankModule.balance    → undefined — private ✅
// bankModule.applyFee() → TypeError — private ✅
```

### 11.11 Lexical Scoping

> **📝 Note:** "Lexical" means "at the point of writing." Lexical scoping means a function's scope is determined by WHERE IT IS DEFINED in the source code — not where it is called. This is the rule that makes closures work. Inner functions can access variables from all their enclosing scopes at definition time, regardless of where they're later called from.

```js
// ── Lexical scope demonstration ───────────────────────────────
let x = 'global'

function outer() {
  let x = 'outer' // shadows global x

  function inner() {
    // Which 'x' does inner use? The one WHERE IT WAS DEFINED — outer's x
    console.log(x) // "outer" — lexical scope, not call scope
  }

  return inner // return the inner function
}

const fn = outer() // outer() finished — creates closure
fn() // "outer" — even though called in global scope
// it still uses outer's 'x' (lexical scope)

// ── Contrast: what if JS used DYNAMIC scoping (it doesn't) ────
// If JS used dynamic scope, fn() would look at WHERE it's called
// and find global x = "global". But JS uses LEXICAL scope
// so it uses WHERE it was DEFINED — outer's x = "outer".

// ── Scope chain via lexical scoping ───────────────────────────
let globalVar = 'I am global'

function level1() {
  let l1Var = 'level 1'

  function level2() {
    let l2Var = 'level 2'

    function level3() {
      // Lexical scope chain: level3 → level2 → level1 → global
      console.log(l1Var) // ✅ "level 1"   (accessed via lexical scope)
      console.log(l2Var) // ✅ "level 2"
      console.log(globalVar) // ✅ "I am global"
    }
    level3()
  }
  level2()
}
level1()
```

---

_[🏠 Back to Master Index](JS_Part1_MASTER_INDEX.md) | [← File 3: Data Types · Operators · Control Flow](JS_Part1_S7-9_DataTypes_Operators_ControlFlow.md) | [Next → File 5: Arrays · Objects](JS_Part1_S12-13_Arrays_Objects.md)_
