# JavaScript Part 1 — Sections 1 · 2 · 3

**Course:** Sheryians Coding School | **Part:** 1 of 4
**Covers:** History · Setup · Keywords & Identifiers

[🏠 Master Index](JS_Part1_MASTER_INDEX.md) &nbsp;|&nbsp; [Next → File 2: Variables · Scope · Hoisting](JS_Part1_S4-6_Variables_Scope_Hoisting.md)

---

## 📚 Table of Contents

| #     | Section                                                                      | Subsections                                                                                                                                                                             |
| ----- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | [History of JavaScript](#section-1--history-of-javascript)                   | [1.1 Origin Story](#11-origin-story) · [1.2 ECMAScript — The Standard](#12-ecmascript--the-standard)                                                                                    |
| **2** | [Setup & Prerequisites](#section-2--setup--prerequisites)                    | [2.1 Required Tools](#21-required-tools) · [2.2 Project Structure](#22-project-structure) · [2.3 Linking JS to HTML](#23-linking-js-to-html) · [2.4 Console Output](#24-console-output) |
| **3** | [Keywords vs Words (Identifiers)](#section-3--keywords-vs-words-identifiers) | [3.1 What is a Keyword?](#31-what-is-a-keyword) · [3.2 What is an Identifier?](#32-what-is-an-identifier) · [3.3 Naming Rules & Conventions](#33-naming-rules--conventions)             |

---

## Section 1 — History of JavaScript

### 1.1 Origin Story

> **📝 Note:** JavaScript was built in just **10 days** by Brendan Eich at Netscape in 1995. This rushed creation explains many of its quirks and inconsistencies that were later fixed in ES6+. Understanding the history helps you understand WHY the language behaves the way it does.

JavaScript was originally called **Mocha**, then **LiveScript**, and finally **JavaScript** — a marketing decision to ride the popularity of Java. The two languages have nothing in common beyond the name.

> **💡 Description:** JavaScript is dynamically typed and interpreted (runs inside a browser engine like V8 in Chrome). Java is statically typed and compiled to bytecode. They are as different as a car and a carpet — related only in name.

```
Timeline:
Mocha  →  LiveScript  →  JavaScript
(1995)       (1995)          (1995 — still in use today)
```

### 1.2 ECMAScript — The Standard

> **📝 Note:** Because different browsers (Netscape, IE, Opera) implemented JavaScript differently, websites broke depending on which browser you used. **ECMA International** stepped in to create a universal specification called **ECMAScript**. JavaScript is the language; ECMAScript is the spec it follows.

| Version          | Year      | Key Changes                                                                           |
| ---------------- | --------- | ------------------------------------------------------------------------------------- |
| ES1–ES4          | 1997–2009 | Early versions, many inconsistencies                                                  |
| ES5              | 2009      | Strict mode, JSON support — the `var` era                                             |
| **ES6 / ES2015** | **2015**  | `let`, `const`, arrow functions, classes, modules, promises — **biggest ever update** |
| ES7–ES2024       | 2016–now  | Yearly incremental improvements                                                       |

> **💡 Description:** When developers say "modern JavaScript" they mean ES6+. Old tutorials using only `var` teach outdated ES5 patterns — now considered bad practice. Always check if a tutorial uses modern syntax before following it.

---

## Section 2 — Setup & Prerequisites

### 2.1 Required Tools

> **📝 Note:** You only need two things to start writing JavaScript: a code editor and a browser. VS Code is the industry-standard editor used by almost every professional JavaScript developer in the world today.

- **VS Code** — free code editor by Microsoft ([code.visualstudio.com](https://code.visualstudio.com))
- **Live Server** — VS Code extension that auto-refreshes your browser every time you save

### 2.2 Project Structure

> **💡 Description:** A basic JavaScript project needs at minimum two files: an HTML file (the entry point the browser opens) and a JS file (where your code lives). The HTML file is the launcher that tells the browser which JS file to load.

```
my-project/
├── index.html     ← browser opens this
└── script.js      ← your JavaScript code lives here
```

### 2.3 Linking JS to HTML

> **📝 Note:** The `<script src="script.js">` tag tells the browser to load and execute your JavaScript file. Placing it at the **bottom of `<body>`** is important — it ensures HTML elements exist before JavaScript tries to interact with them. If placed in `<head>`, JS runs before the page content loads — causing "element not found" errors.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>JS Practice</title>
    <!-- ⚠️ Don't put <script> here — HTML hasn't loaded yet -->

    <!-- ✅ Modern alternative — defer loads JS after HTML is parsed -->
    <!-- <script src="script.js" defer></script> -->
  </head>
  <body>
    <h1>Hello World</h1>

    <!-- ✅ Traditional safe approach — HTML is fully loaded by here -->
    <script src="script.js"></script>
  </body>
</html>
```

> **💡 Description:** The browser reads HTML from top to bottom. When it hits a `<script>` tag, it pauses HTML parsing, downloads and runs the JS, then continues. Putting it at the bottom means all elements exist before JS touches them. The `defer` attribute does the same but keeps the script in `<head>`.

### 2.4 Console Output

> **📝 Note:** `console.log()` is your primary debugging tool while learning. It prints any value to the browser's **DevTools Console** — open it with `F12` → Console tab. Use it constantly to verify your code is doing what you think it's doing.

```js
console.log('Hello World') // string output
console.log(42) // number output
console.log(true) // boolean output
console.log([1, 2, 3]) // array output
console.log({ name: 'Mohammad Abdul' }) // object output
console.log(typeof 'hello') // check type: "string"

// Other console methods
console.warn('This is a warning') // yellow warning in console
console.error('This is an error') // red error in console
console.table([{ a: 1 }, { a: 2 }]) // renders as table — great for arrays of objects
console.clear() // clears the console
```

---

## Section 3 — Keywords vs Words (Identifiers)

### 3.1 What is a Keyword?

> **📝 Note:** Keywords are words that JavaScript has already claimed for its own use. They have specific built-in meanings that power the language itself. The JavaScript engine recognises them and treats them specially. You **cannot** use them as variable or function names.

> **💡 Description:** Think of keywords as the grammar of the JavaScript language — words like "if", "for", "return" are verbs and connectives that give code its structure. They belong to JavaScript, not to you. Trying to name a variable `let` or `return` is like trying to use "if" as your name — the language parser gets confused.

```js
// Full list of JavaScript reserved keywords:
let      const    var       if        else      for
while    do       switch    case      break     continue
return   function class     new       this      typeof
instanceof  in   of        import    export    default
try      catch   finally   throw     async     await
true     false   null      undefined delete    void
yield    super   extends   static    with      debugger

// ❌ Cannot use keywords as identifiers — SyntaxError
// let let      = 5;    // SyntaxError: Unexpected strict mode reserved word
// let function = "x";  // SyntaxError
// let return   = 10;   // SyntaxError
// let if       = true; // SyntaxError

// ✅ Slightly modified names work fine
let letValue    = 5;
let myFunction  = "x";
let returnValue = 10;
let ifCondition = true;
```

### 3.2 What is an Identifier?

> **📝 Note:** An identifier is any name you create yourself — for variables, functions, parameters, or classes. JavaScript has no opinion on what you call them (as long as you follow the syntax rules below). Choose names that describe what the value represents — this is called **semantic naming**.

> **💡 Description:** Bad names (`x`, `a`, `temp`) make code hard to read. Good names (`userAge`, `totalPrice`, `isLoggedIn`) make code self-documenting — you can read it like a sentence. `if (isLoggedIn) showDashboard()` reads almost like English.

```js
// ✅ Good identifiers — descriptive and semantic
let userAge = 26
let totalPrice = 1299.99
let isLoggedIn = true
let cartItems = ['shirt', 'jeans']
let currentUser = { name: 'Mohammad Abdul', role: 'admin' }

// ❌ Bad identifiers — vague, meaningless
let x = 26 // what is x?
let tp = 1299.99 // what is tp?
let b = true // what is b?
```

### 3.3 Naming Rules & Conventions

> **📝 Note:** **Rules** are enforced by JavaScript — breaking them causes an immediate `SyntaxError` and your code won't run. **Conventions** are community agreements — breaking them causes no error but makes your code harder to read for other developers (and your future self).

> **💡 Description:** JavaScript uses **camelCase** as the standard convention for variable and function names. This means the first word is lowercase, and each subsequent word starts with an uppercase letter: `firstName`, `calculateTotal`, `isUserAdmin`. Classes use **PascalCase** (every word capitalised). True constants use **UPPER_SNAKE_CASE**.

```js
// ═══ RULES (enforced — break = SyntaxError) ════════════════
// ✅ Can start with: letter, _, $
let name = 'Mohammad Abdul' // letter ✅
let _private = 'data' // underscore ✅
let $element = '#div' // dollar sign ✅

// ✅ Can contain: letters, digits, _, $
let item1 = 'apple' // digit inside ✅
let my_var = 'data' // underscore inside ✅

// ❌ Cannot start with a digit
// let 1user = "x";     // SyntaxError

// ❌ Cannot contain hyphens or spaces
// let my-var = "x";    // SyntaxError (- is subtraction operator)
// let my var = "x";    // SyntaxError

// ❌ Cannot be a reserved keyword
// let class  = "math"; // SyntaxError

// ✅ Case-sensitive — these are THREE different variables
let score = 1
let Score = 2
let SCORE = 3

// ═══ CONVENTIONS (not enforced — break = bad readability) ════
// camelCase — variables and functions
let firstName = 'Mohammad Abdul'
let calculateArea = function () {}
let isUserAdmin = true

// PascalCase — classes and constructors
class UserProfile {}
class ShoppingCart {}

// UPPER_SNAKE_CASE — module-level constants
const MAX_RETRY_COUNT = 3
const API_BASE_URL = 'https://api.example.com'
const DEFAULT_TIMEOUT = 5000

// _ prefix — private/internal convention
let _internalCounter = 0
```

---

_[🏠 Back to Master Index](JS_Part1_MASTER_INDEX.md) | [Next → File 2: Variables · Scope · Hoisting](JS_Part1_S4-6_Variables_Scope_Hoisting.md)_
