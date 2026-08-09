# JavaScript Part 1 — Sections 4 · 5 · 6

**Course:** Sheryians Coding School | **Part:** 1 of 4
**Covers:** Variables & Declarations · Scope · Hoisting & TDZ

[🏠 Master Index](JS_Part1_MASTER_INDEX.md) &nbsp;|&nbsp; [← File 1: History · Setup · Keywords](JS_Part1_S1-3_History_Setup_Keywords.md) &nbsp;|&nbsp; [Next → File 3: Data Types · Operators · Control Flow](JS_Part1_S7-9_DataTypes_Operators_ControlFlow.md)

---

## 📚 Table of Contents

| #     | Section                                                                   | Subsections                                                                                                                                                                                                                                                                                                                                                                                            |
| ----- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **4** | [Variables & Declarations](#section-4--variables--declarations)           | [4.1 What is a Variable?](#41-what-is-a-variable) · [4.2 var — Old Way, Avoid](#42-var--old-way-avoid) · [4.3 let — Use for Changeable Values](#43-let--use-for-changeable-values) · [4.4 const — Default Choice](#44-const--default-choice) · [4.5 Declaration vs Initialization vs Reassignment](#45-declaration-vs-initialization-vs-reassignment) · [4.6 When to Use Which](#46-when-to-use-which) |
| **5** | [Scope](#section-5--scope)                                                | [5.1 What is Scope?](#51-what-is-scope) · [5.2 Global Scope](#52-global-scope) · [5.3 Block Scope](#53-block-scope) · [5.4 Function Scope](#54-function-scope) · [5.5 Scope Chain](#55-scope-chain) · [5.6 Scope Summary Table](#56-scope-summary-table)                                                                                                                                               |
| **6** | [Hoisting & Temporal Dead Zone](#section-6--hoisting--temporal-dead-zone) | [6.1 What is Hoisting?](#61-what-is-hoisting) · [6.2 var Hoisting](#62-var-hoisting--initialized-to-undefined) · [6.3 let/const Hoisting & TDZ](#63-letconst-hoisting--temporal-dead-zone) · [6.4 Function Hoisting](#64-function-hoisting) · [6.5 Hoisting Summary Table](#65-hoisting-summary-table)                                                                                                 |

---

## Section 4 — Variables & Declarations

### 4.1 What is a Variable?

> **📝 Note:** Variables are the most fundamental concept in all of programming. Every program ever written uses variables. Without them, a program could not remember anything between steps — it would have to recompute everything every time.

> **💡 Description:** Think of a variable as a labelled box in your computer's memory. The label is the variable name. Whatever you put inside is the value. You can look inside the box anytime using the name, and you can replace the contents later (unless it's `const`).

```js
// Without variables — impractical, unreadable
console.log(3.14159 * 5 * 5) // what is 5? What is 3.14159? Why?

// With variables — clear, reusable, maintainable
const PI = 3.14159
let radius = 5
let area = PI * radius * radius
console.log(area) // 78.53 — every number has a name
```

### 4.2 `var` — Old Way, Avoid

> **📝 Note:** `var` was the only way to declare variables before ES6 (2015). It has **four design flaws** that cause subtle bugs. In modern JavaScript, `var` is never used in new code — it exists only for backward compatibility. Every interview will ask about these flaws.

> **💡 Description:** The problems with `var` stem from JavaScript being written in 10 days in 1995. Its scoping rules were poorly designed. These bugs were too embedded to fix, so ES6 introduced `let` and `const` as the correct alternatives.

```js
// FLAW 1: Function-scoped, NOT block-scoped — leaks out of {} blocks
if (true) {
  var leaked = 'I escaped the if block!'
}
console.log(leaked) // "I escaped the if block!" — should be an error

// FLAW 2: Can be RE-DECLARED silently — dangerous data overwrite
var username = 'Mohammad Abdul'
var username = 'Hamid' // no error — silently overwrote your data!
console.log(username) // "Hamid"

// FLAW 3: Attaches to global window object — pollutes global namespace
var globalPolluter = "I'm on window"
console.log(window.globalPolluter) // "I'm on window"

// FLAW 4: Hoisted with undefined — confusing silent behavior
console.log(count) // undefined — not an error (very misleading!)
var count = 5
console.log(count) // 5

// Famous loop bug — var leaks out of for loop
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100) // prints 3, 3, 3 (not 0, 1, 2!)
}
// Fix: use let — each iteration gets its own copy
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 100) // prints 0, 1, 2 ✅
}
```

### 4.3 `let` — Use for Changeable Values

> **📝 Note:** `let` was introduced in ES6 specifically to fix all of `var`'s problems. It is block-scoped (respects all `{}`), cannot be re-declared in the same scope, enters the TDZ instead of silently returning `undefined`, and does NOT attach to `window`.

```js
// ✅ Block-scoped — stays inside its {}
if (true) {
  let inside = 'I stay inside the block'
  console.log(inside) // ✅ "I stay inside the block"
}
// console.log(inside); // ❌ ReferenceError — out of scope

// ✅ Cannot be re-declared in same scope
let score = 0
// let score = 1; // ❌ SyntaxError: Identifier 'score' already declared

// ✅ Can be reassigned — that's the point of let
score = 10
score += 5
console.log(score) // 15

// ✅ TDZ — gives clear error instead of silent undefined
// console.log(x); // ❌ ReferenceError: Cannot access 'x' before initialization
let x = 10
console.log(x) // ✅ 10
```

### 4.4 `const` — Default Choice

> **📝 Note:** Use `const` by default for everything. Switch to `let` only when you know the value will need to be reassigned. `const` only prevents **reassigning the variable reference** — for objects and arrays, the contents can still change. `const` locks the label on the box, not the contents inside.

```js
// ✅ Primitives with const — truly fixed
const PI = 3.14159
const MAX_RETRIES = 3
const TAX_RATE = 18
// PI = 3; // ❌ TypeError: Assignment to constant variable

// ✅ Objects with const — reference is fixed, CONTENTS can change
const user = { name: 'Mohammad Abdul', age: 26 }
user.age = 27 // ✅ modifying property — ALLOWED
user.city = 'Bhopal' // ✅ adding new property — ALLOWED
// user = {};             // ❌ TypeError — cannot reassign the variable itself

// ✅ Arrays with const — same rule
const colors = ['red', 'green']
colors.push('blue') // ✅ modifying contents — ALLOWED
colors[0] = 'pink' // ✅ changing element — ALLOWED
// colors = [];       // ❌ TypeError — cannot reassign

// ✅ For true deep immutability — use Object.freeze()
const CONFIG = Object.freeze({ apiKey: 'abc123', debug: false })
CONFIG.apiKey = 'hacked' // silently ignored — freeze prevents this
console.log(CONFIG.apiKey) // "abc123" — unchanged ✅
```

### 4.5 Declaration vs Initialization vs Reassignment

> **📝 Note:** These three terms are used constantly in JavaScript documentation and interviews. Many beginners confuse them. Being able to define each one precisely shows deep understanding of how variables work.

> **💡 Description:** Declaration = creating the named box. Initialization = putting the first value in the box. Reassignment = replacing what's in the box with something new. All three are different actions, and the rules around each differ for `var`, `let`, and `const`.

```js
let a // ← DECLARATION only — box created, contains undefined
a = 10 // ← INITIALIZATION — first value put into box
a = 20 // ← REASSIGNMENT — previous value replaced

let b = 5 // ← DECLARATION + INITIALIZATION in one line (most common)

const c = 99 // ← DECLARATION + INITIALIZATION — must happen together for const
// const d;     // ❌ SyntaxError — const MUST be initialized at declaration time

// ── What happens internally for each keyword ──────
var v // declared → hoisted → initialized to undefined automatically
let l // declared → hoisted → placed in TDZ (inaccessible until init line)
// const must be declared and initialized together — no separate steps
```

### 4.6 When to Use Which

> **💡 Description:** A simple professional rule: always start with `const`. If the linter or logic later tells you the value needs to change, switch it to `let`. Never use `var` in new code. This "const-first" approach forces you to think about which variables need to change and which should stay fixed — a sign of thoughtful code design.

```js
// ✅ Use const — value should never change
const PI = 3.14159
const API_KEY = 'sk-abc123'
const user = { name: 'Mohammad Abdul' } // const for objects too
const items = [1, 2, 3] // const for arrays too

// ✅ Use let — value will change over time
let currentScore = 0
let isLoggedIn = false
let countdown = 10
let retryCount = 0

// ❌ Never use var in modern JavaScript
// var x = 5; ← don't write this
```

---

## Section 5 — Scope

### 5.1 What is Scope?

> **📝 Note:** Scope is the **visibility and accessibility** of variables. It determines where in your code a given variable can be read or written. Variables don't exist everywhere — they live in the scope where they were declared, and only code within that scope can access them.

> **💡 Description:** Think of scope like rooms in a building. Variables are objects placed in rooms. Something in the hallway (global scope) can be seen from any room. Something inside Room A (block/function scope) can only be seen by people inside Room A — not from Room B or the hallway.

### 5.2 Global Scope

> **📝 Note:** Variables declared outside any block `{}` or function live in the global scope. They are accessible from anywhere in your program. While convenient, too many global variables lead to "namespace pollution" — name conflicts and unpredictable behavior. Professional code minimises globals.

```js
// Global scope — accessible everywhere in the program
let appVersion = '2.0.0'
const MAX_USERS = 1000

function showVersion() {
  console.log(appVersion) // ✅ accessible inside function
}

if (true) {
  console.log(MAX_USERS) // ✅ accessible inside block
}

for (let i = 0; i < 1; i++) {
  console.log(appVersion) // ✅ accessible inside loop
}

// ⚠️ var in global scope attaches to window — avoid
var dangerous = "I'm on window"
console.log(window.dangerous) // "I'm on window" — pollutes global object

// ✅ let/const do NOT attach to window — much safer
let safe = "I'm NOT on window"
console.log(window.safe) // undefined — doesn't pollute global object
```

### 5.3 Block Scope

> **📝 Note:** A "block" is any section of code wrapped in `{}` curly braces — `if` statements, `for` loops, `while` loops, `switch` cases, and even standalone `{}` blocks. `let` and `const` are **block-scoped** — they exist only within the `{}` they are declared in. `var` ignores block boundaries completely (except function `{}`).

```js
// Standalone block scope
{
  let blockVar = 'only inside this block'
  const blockConst = 'also block-scoped'
  var leaksOut = 'I ignore block boundaries!'

  console.log(blockVar) // ✅ "only inside this block"
}
// console.log(blockVar);  // ❌ ReferenceError
// console.log(blockConst);// ❌ ReferenceError
console.log(leaksOut) // ✅ "I ignore block boundaries!" — var leaked!

// if block scope
if (true) {
  let insideIf = 'if-scoped'
  console.log(insideIf) // ✅
}
// console.log(insideIf); // ❌ ReferenceError

// for loop scope — let stays inside the loop
for (let i = 0; i < 3; i++) {
  let loopVar = i * 2
  console.log(loopVar) // 0, 2, 4
}
// console.log(i);       // ❌ ReferenceError
// console.log(loopVar); // ❌ ReferenceError
```

### 5.4 Function Scope

> **📝 Note:** Every function creates its own scope. Variables declared inside a function (with `var`, `let`, or `const`) are accessible only within that function. This is how `var` does its scoping — it respects function boundaries but ignores all other `{}` blocks.

> **💡 Description:** Function scope enables one of JavaScript's most powerful patterns — **closures**. Because functions have private scope, inner functions can "remember" variables from their parent function even after the parent has finished running.

```js
function calculateArea(radius) {
  const PI = 3.14159 // private to this function
  let area = PI * radius * radius // also private
  return area
}

console.log(calculateArea(5)) // 78.53
// console.log(PI);   // ❌ ReferenceError — PI is function-scoped
// console.log(area); // ❌ ReferenceError — area is function-scoped

// var inside function — respects function boundary (unlike blocks)
function testVar() {
  if (true) {
    var insideBlock = 'var inside if, inside function'
  }
  console.log(insideBlock) // ✅ var leaks out of if, but stays in function
}
testVar()
// console.log(insideBlock); // ❌ ReferenceError — stays in function
```

### 5.5 Scope Chain

> **📝 Note:** When JavaScript looks up a variable name, it starts searching from the **current (innermost) scope** and moves outward — parent scope, grandparent scope, all the way up to global. If the variable is not found anywhere, it throws a `ReferenceError`. This chain of scopes is called the **scope chain**.

> **💡 Description:** Inner scopes can LOOK OUTWARD and access variables from parent scopes. But parent scopes CANNOT LOOK INWARD into child scopes. It's a one-way window — children see parents, parents don't see children.

```js
let global = 'I am global'

function outer() {
  let outerVar = 'I am from outer'

  function middle() {
    let middleVar = 'I am from middle'

    function inner() {
      let innerVar = 'I am from inner'

      // inner can access ALL outer scopes (scope chain lookup)
      console.log(innerVar) // ✅ found in own scope
      console.log(middleVar) // ✅ found in parent (middle) scope
      console.log(outerVar) // ✅ found in grandparent (outer) scope
      console.log(global) // ✅ found in global scope
    }

    inner()
    // console.log(innerVar); // ❌ parent cannot access child's scope
  }

  middle()
  // console.log(middleVar); // ❌ cannot look into grandchild
}

outer()
```

### 5.6 Scope Summary Table

> **📝 Note:** This table is the single most useful reference for scope questions. Memorise it — it's asked in almost every JavaScript interview in some form.

| Keyword | Global Scope |  Block `{}`  | Function Scope | Attaches to `window`? |
| ------- | :----------: | :----------: | :------------: | :-------------------: |
| `var`   |      ✅      | ❌ leaks out |  ✅ contained  |        ✅ Yes         |
| `let`   |      ✅      | ✅ contained |  ✅ contained  |         ❌ No         |
| `const` |      ✅      | ✅ contained |  ✅ contained  |         ❌ No         |

---

## Section 6 — Hoisting & Temporal Dead Zone

### 6.1 What is Hoisting?

> **📝 Note:** Hoisting is one of JavaScript's most misunderstood behaviours and one of the most frequently tested interview topics. It explains why JavaScript sometimes seems to "know" about variables and functions before they appear in the code.

> **💡 Description:** Before your JavaScript code executes, the JS engine does a **"scanning pass"** through the file — finding all variable declarations and function declarations and registering them in memory. This pre-registration is hoisting. Only **declarations** are hoisted; **initializations/assignments** stay exactly where you wrote them.

### 6.2 `var` Hoisting — Initialized to `undefined`

```js
// What you write:
console.log(x) // undefined — not an error!
var x = 5
console.log(x) // 5

// ── NOTE ──────────────────────────────────────────────────────
// JS processes it internally as if you wrote:
var x // ← declaration HOISTED to top, value = undefined
console.log(x) // undefined (variable exists, just no value yet)
x = 5 // ← initialization STAYS in original place
console.log(x) // 5
// ─────────────────────────────────────────────────────────────
// This silent 'undefined' behavior is why var causes bugs.
// You might access it expecting "doesn't exist" error — but get undefined instead.
```

### 6.3 `let`/`const` Hoisting — Temporal Dead Zone

> **📝 Note:** `let` and `const` ARE hoisted — they are registered in memory during the scanning pass. But unlike `var`, they are placed in the **Temporal Dead Zone (TDZ)** rather than being initialized to `undefined`. Accessing them in the TDZ throws a `ReferenceError`. This is intentional — it forces you to declare before use, catching bugs early.

> **💡 Description:** The TDZ is the region between the start of the enclosing block and the line where the `let`/`const` variable is initialized. During this zone, the variable "exists" in memory but is locked — any attempt to read or write it throws a `ReferenceError`. The error message says "Cannot access before initialization" — NOT "is not defined" — which proves the variable IS registered (hoisted) but just not yet accessible.

```js
// let — TDZ in action
console.log(b) // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 10 // ← TDZ ends here — b is now accessible
console.log(b) // ✅ 10

// const — same TDZ behavior
console.log(c) // ❌ ReferenceError
const c = 20
console.log(c) // ✅ 20

// ── Proof that let IS hoisted (just in TDZ, not absent) ──────
let x = 'outer'
{
  // console.log(x); // ❌ ReferenceError — NOT "outer"!
  // If let wasn't hoisted, it would find outer 'x' = "outer"
  // But it throws error — because inner 'x' IS registered in this block's TDZ
  let x = 'inner'
  console.log(x) // "inner"
}
```

### 6.4 Function Hoisting

> **📝 Note:** **Function declarations** are FULLY hoisted — both the function name AND the entire body move to the top of their scope. This means you can call a function before it appears in the code. This is unique to function declarations and does NOT apply to function expressions or arrow functions.

```js
// ✅ Function declaration — FULLY hoisted — callable before definition
sayHello() // "Hello!" — works perfectly!

function sayHello() {
  console.log('Hello!')
}

// ❌ Function expression — NOT hoisted — must define before calling
// greet(); // ❌ ReferenceError: Cannot access 'greet' before initialization
const greet = function () {
  console.log('Greet!')
}
greet() // ✅ works here, after definition

// ❌ Arrow function — same as expression — NOT hoisted
// arrowFn(); // ❌ ReferenceError
const arrowFn = () => console.log('Arrow!')
arrowFn() // ✅ works after definition
```

### 6.5 Hoisting Summary Table

> **📝 Note:** Memorise this table — it covers the single most common interview topic on hoisting and appears in almost every JavaScript technical interview.

| Declaration Type                | Hoisted?  | Value Before Initialization |   Accessible Before Init?    |
| ------------------------------- | :-------: | --------------------------- | :--------------------------: |
| `var`                           |  ✅ Yes   | `undefined`                 | ✅ Yes (returns `undefined`) |
| `let`                           |  ✅ Yes   | In TDZ                      |   ❌ No → `ReferenceError`   |
| `const`                         |  ✅ Yes   | In TDZ                      |   ❌ No → `ReferenceError`   |
| `function` declaration          |  ✅ Yes   | Complete function body      |   ✅ Yes (fully callable)    |
| `function` expression (`const`) | Partially | TDZ                         |   ❌ No → `ReferenceError`   |
| Arrow function (`const`)        | Partially | TDZ                         |   ❌ No → `ReferenceError`   |

---

_[🏠 Back to Master Index](JS_Part1_MASTER_INDEX.md) | [← File 1: History · Setup · Keywords](JS_Part1_S1-3_History_Setup_Keywords.md) | [Next → File 3: Data Types · Operators · Control Flow](JS_Part1_S7-9_DataTypes_Operators_ControlFlow.md)_
