# 📘 JavaScript Part 1 — Master Index

### Sheryians Coding School | Complete Course Notes

> All concepts · Theory · Code · Interview Q&A · Practice Tasks

---

## 🗂️ File Map — Click Your Topic

| #    | File              | Topics Covered                        | Sections |
| ---- | ----------------- | ------------------------------------- | -------- |
| 📄 1 | `JS_Part1_S1-3`   | History · Setup · Keywords            | §1 §2 §3 |
| 📄 2 | `JS_Part1_S4-6`   | Variables · Scope · Hoisting          | §4 §5 §6 |
| 📄 3 | `JS_Part1_S7-9`   | Data Types · Operators · Control Flow | §7 §8 §9 |
| 📄 4 | `JS_Part1_S10-11` | Loops · Functions                     | §10 §11  |
| 📄 5 | `JS_Part1_S12-13` | Arrays · Objects                      | §12 §13  |
| 📄 6 | `JS_Part1_S14-15` | Interview Q&A · Tasks · Cheat Sheet   | §14 §15  |

---

## 📋 Complete Table of Contents

### 📄 File 1 — History, Setup & Keywords

> `JS_Part1_S1-3_History_Setup_Keywords.md`

```
§1  History of JavaScript
    ├── Origin story — Mocha → LiveScript → JavaScript
    ├── Why JS has quirks (built in 10 days)
    └── ECMAScript versions — ES5 vs ES6+ table

§2  Setup & Prerequisites
    ├── VS Code + Live Server setup
    ├── Linking JS to HTML (script tag placement)
    └── console.log — your main debugging tool

§3  Keywords vs Words (Identifiers)
    ├── What is a keyword — reserved words list
    ├── What is an identifier — user-defined names
    └── Naming rules & camelCase/UPPER_SNAKE_CASE conventions
```

---

### 📄 File 2 — Variables, Scope & Hoisting

> `JS_Part1_S4-6_Variables_Scope_Hoisting.md`

```
§4  Variables & Declarations
    ├── var — 4 design flaws explained with code
    ├── let — fixes all var problems, when to use
    ├── const — default choice, const with objects/arrays
    └── Declaration vs Initialization vs Reassignment

§5  Scope
    ├── Global scope — accessible everywhere
    ├── Block scope — {} boundaries, var vs let
    ├── Function scope — private to function
    └── Scope chain — lookup order (inner → outer → global)

§6  Hoisting & Temporal Dead Zone (TDZ)
    ├── What hoisting is — the pre-execution scan
    ├── var hoisting — initialized to undefined
    ├── let/const hoisting — TDZ, ReferenceError
    ├── Function declaration hoisting — fully hoisted
    └── Hoisting summary comparison table
```

---

### 📄 File 3 — Data Types, Operators & Control Flow

> `JS_Part1_S7-9_DataTypes_Operators_ControlFlow.md`

```
§7  Data Types
    ├── Primitive vs Reference — the full picture
    ├── string — 3 quote types, template literals, methods
    ├── number — NaN quirks, Math methods, float precision
    ├── boolean — truthy/falsy, Boolean conversion
    ├── null — intentional empty, typeof null bug
    ├── undefined — automatic empty, 5 cases it appears
    ├── Symbol — unique keys, hiding from iteration
    ├── BigInt — beyond MAX_SAFE_INTEGER
    ├── Copy by VALUE vs REFERENCE — the big trap
    ├── typeof operator — all results + safe alternatives
    ├── Truthy & Falsy — 7 falsy values + truthy surprises
    └── Type Coercion — + operator rules, == dangers

§8  Operators
    ├── Arithmetic — +, -, *, /, %, ** with modulus use cases
    ├── Assignment — +=, -=, *=, /=, **=, ??=, ||=, &&=
    ├── Comparison — === vs == with all coercion traps
    ├── Logical — &&, ||, ! + short-circuit patterns
    ├── Nullish coalescing (??) — || vs ?? difference
    ├── Increment/Decrement — pre vs post, tricky examples
    └── Ternary — syntax, chaining, best practices

§9  Control Flow
    ├── if / else if / else — condition evaluation order
    ├── Early Return Pattern (Guard Clauses) — pro style
    └── switch / case — break, fall-through, best practices
```

---

### 📄 File 4 — Loops & Functions

> `JS_Part1_S10-11_Loops_Functions.md`

```
§10 Loops
    ├── for — initialization, condition, update, nested
    ├── while — stopping condition, digit counter example
    ├── do...while — runs at least once, use cases
    ├── break — exit loop, find first match pattern
    ├── continue — skip iteration, filtering pattern
    └── for...of / for...in — values vs keys

§11 Functions
    ├── Function Declaration — hoisted, utility functions
    ├── Function Expression — not hoisted, anonymous/named
    ├── Arrow Functions — syntax forms, this binding trap
    ├── Default Parameters — fallback values
    ├── Rest Parameters (...) — collect args into array
    ├── Spread in calls — expand array as arguments
    ├── Closures — backpack analogy, private state pattern
    │   ├── Bank account example
    │   └── Discount factory example
    ├── Higher Order Functions — takes/returns functions
    │   ├── Callback pattern
    │   ├── Factory pattern
    │   └── Decorator/withLogging pattern
    ├── Pure vs Impure Functions — side effects explained
    └── IIFE — private scope, module pattern
```

---

### 📄 File 5 — Arrays & Objects

> `JS_Part1_S12-13_Arrays_Objects.md`

```
§12 Arrays
    ├── Creating & accessing — zero-based indexing
    ├── push, pop, shift, unshift — add/remove methods
    ├── splice — destructive remove/insert (with notes)
    ├── slice — non-destructive extract (with notes)
    ├── indexOf, includes, find, findIndex — searching
    ├── some, every — condition checking
    ├── map  — transform → new array (same length)
    ├── filter — keep matching → new array (shorter)
    ├── reduce — combine → single value (any type)
    ├── forEach — iterate, side effects, no return
    ├── sort — MUST use comparator for numbers!
    ├── flat, join — utility methods
    └── Destructuring & Spread — patterns and tricks

§13 Objects
    ├── Creating objects — shorthand properties, methods
    ├── Dot vs Bracket notation — when to use which
    ├── Add, update, delete properties
    ├── Property existence — 'in' vs hasOwnProperty
    ├── Optional chaining (?.) — safe nested access
    ├── Nullish coalescing (??) in objects — || vs ??
    ├── Object.keys / .values / .entries — iteration
    ├── Object.assign — merging objects
    ├── Object.freeze — immutability (shallow!)
    ├── Destructuring — rename, default, rest, nested
    ├── Spread — copy and merge patterns
    └── Shallow vs Deep Clone — JSON vs structuredClone
```

---

### 📄 File 6 — Interview Q&A, Tasks & Cheat Sheet

> `JS_Part1_S14-15_Interviews_Tasks_CheatSheet.md`

```
§14 Interview Questions & Answers (25 Questions)
    ├── Q1  — var vs let vs const (full table)
    ├── Q2  — Hoisting explained for all types
    ├── Q3  — Temporal Dead Zone (TDZ)
    ├── Q4  — All 7 primitive types + typeof results
    ├── Q5  — null vs undefined difference
    ├── Q6  — Type coercion + == dangers
    ├── Q7  — Falsy values + truthy surprises
    ├── Q8  — === vs == (when to use each)
    ├── Q9  — Closure with real-world bank example
    ├── Q10 — Higher Order Functions + 5 built-in examples
    ├── Q11 — Arrow vs Regular function differences
    ├── Q12 — map vs filter vs reduce
    ├── Q13 — slice vs splice (which mutates?)
    ├── Q14 — Why .sort() fails for numbers
    ├── Q15 — Shallow vs Deep copy
    ├── Q16 — Optional chaining (?.)
    ├── Q17 — || vs ?? for defaults
    ├── Q18 — Object.freeze() + is it deep?
    ├── Q19 — Object reference question (output quiz)
    ├── Q20 — NaN — how to safely check
    ├── Q21 — Scope chain explained
    ├── Q22 — Primitive vs Reference types
    ├── Q23 — IIFE and why use it
    ├── Q24 — rest vs spread (same syntax, opposite use)
    └── Q25 — Lexical scoping

§15 Practice Tasks with Answers (18 Tasks, 6 Levels)
    ├── Level 1 — Fundamentals
    │   ├── Task 1:  Value Analyzer function
    │   ├── Task 2:  Temperature Converter (C↔F)
    │   └── Task 3:  Swap variables without third variable
    ├── Level 2 — Control Flow
    │   ├── Task 4:  FizzBuzz (classic)
    │   └── Task 5:  Grade Calculator with full validation
    ├── Level 3 — Loops
    │   ├── Task 6:  Star patterns (triangle, descending, pyramid)
    │   ├── Task 7:  Fibonacci (recursive + iterative + memoized)
    │   └── Task 8:  Sum of digits + Armstrong number check
    ├── Level 4 — Functions
    │   ├── Task 9:  BMI Calculator with categories
    │   ├── Task 10: Memoize function (closure + Map cache)
    │   └── Task 11: Tax Calculator Factory (closure)
    ├── Level 5 — Arrays
    │   ├── Task 12: Comprehensive Score Analyzer
    │   ├── Task 13: Remove duplicates (3 methods)
    │   ├── Task 14: Custom map / filter / reduce
    │   └── Task 15: Flatten nested array (recursive)
    └── Level 6 — Objects
        ├── Task 16: Deep Object Equality Check
        ├── Task 17: Group By Property (+ by function)
        └── Task 18: Student Management System (full CRUD)

Quick Reference Cheat Sheet
    ├── Variables summary
    ├── Type checks (safe methods)
    ├── Falsy values
    ├── Array methods (mutating vs non-mutating)
    ├── Object methods
    ├── Function patterns
    ├── Destructuring patterns
    ├── Scope/hoisting rules
    └── Copy patterns (shallow vs deep)
```

---

## 🧠 Quick Concept Lookup

| Concept                        | File   | Section   |
| ------------------------------ | ------ | --------- | ------ | --- |
| `var` vs `let` vs `const`      | File 2 | §4        |
| Why `typeof null === "object"` | File 3 | §7        |
| Hoisting behavior              | File 2 | §6        |
| Temporal Dead Zone             | File 2 | §6        |
| Truthy & Falsy values          | File 3 | §7        |
| `==` vs `===`                  | File 3 | §8        |
| `                              |        | `vs`??`   | File 3 | §8  |
| Scope chain                    | File 2 | §5        |
| Closures                       | File 4 | §11       |
| Higher Order Functions         | File 4 | §11       |
| Arrow function `this` trap     | File 4 | §11       |
| Copy by value vs reference     | File 3 | §7        |
| Shallow vs Deep clone          | File 5 | §13       |
| `map` vs `filter` vs `reduce`  | File 5 | §12       |
| `slice` vs `splice`            | File 5 | §12       |
| Optional chaining `?.`         | File 5 | §13       |
| Object destructuring           | File 5 | §13       |
| All interview questions        | File 6 | §14       |
| FizzBuzz solution              | File 6 | §15       |
| Fibonacci (3 approaches)       | File 6 | §15       |
| Custom map/filter/reduce       | File 6 | §15       |
| Cheat sheet                    | File 6 | Quick Ref |

---

## 📊 Difficulty Roadmap

```
BEGINNER ──────────────────────────────────────── ADVANCED
   │                                                  │
  §1      §2      §3      §4      §5      §6          │
  §7      §8      §9     §10     §11     §12          │
 §13     §14     §15                                  │
   │                                                  │
History  Setup  Keywords  var/let  Scope  Hoisting    │
Types    Ops    Control   Loops   Funcs  Arrays       │
Objects  IQs   Practice                               │
```

---

## 📌 Study Tips

1. **Read in order** — each file builds on the previous
2. **Type every code block** — don't just read, type and run
3. **Console.log everything** — verify your mental model
4. **Interview file is last** — do it after you've read all other files
5. **Tasks before answers** — attempt every task before reading the solution
6. **Cheat sheet at end** — use it as quick revision before interviews

---

_JavaScript Part 1 — 6 files · 15 sections · 25 interview Q&As · 18 practice tasks_
_Next: JavaScript Part 2 — DOM, Events, Async, Fetch API_
