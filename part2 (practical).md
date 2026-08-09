# JavaScript — Become a Developer | Part 2

**Course:** Sheriyan's Coding School — JavaScript Become Developer Series
**Instructor:** Harshvandana Sharma
**Part:** 2 of 4

---

## Table of Contents

1. [DOM — Document Object Model](#1-dom--document-object-model)
2. [Selecting Elements](#2-selecting-elements)
3. [DOM Manipulation — Text, HTML & Attributes](#3-dom-manipulation--text-html--attributes)
4. [Dynamic DOM Manipulation](#4-dynamic-dom-manipulation)
5. [Style Updates — CSS via JavaScript](#5-style-updates--css-via-javascript)
6. [Events & Event Handling](#6-events--event-handling)
7. [Event Object — target, type, preventDefault](#7-event-object--target-type-preventdefault)
8. [Event Bubbling & Capturing](#8-event-bubbling--capturing)
9. [Event Delegation](#9-event-delegation)
10. [Forms & Form Validation](#10-forms--form-validation)
11. [Timers & Intervals](#11-timers--intervals)
12. [Local Storage, Session Storage & Cookies](#12-local-storage-session-storage--cookies)
13. [Interview Questions & Answers](#13-interview-questions--answers)
14. [Practice Tasks](#14-practice-tasks)

---

## 1. DOM — Document Object Model

### What is the DOM?

The **Document Object Model (DOM)** is a tree-structured representation of every HTML element on a web page. Every tag, text, and comment is a **node** in this tree.

```
html
├── head
└── body
    ├── div
    │   ├── h1 (Element Node)
    │   │   └── "Hello" (Text Node)
    │   └── p (Element Node)
    └── <!-- comment --> (Comment Node)
```

> **Simple rule to remember:** Everything you see on the browser screen is the DOM. `document` is your gateway to it.

### Types of Nodes

| Node Type        | Description                   | Example                      |
| ---------------- | ----------------------------- | ---------------------------- |
| **Element Node** | An actual HTML tag            | `<div>`, `<h1>`, `<p>`       |
| **Text Node**    | The text content inside a tag | `"Hello World"`              |
| **Comment Node** | HTML comments                 | `<!-- this is a comment -->` |

### What is DOM Manipulation?

DOM Manipulation means **changing** what is displayed on the screen using JavaScript — adding elements, removing them, changing text, changing styles, etc.

**Real-world examples:**

- A "Download Now" button that shows a countdown timer
- A close button that hides a banner
- A dark/light theme toggle
- Parallax scrolling effects

---

## 2. Selecting Elements

Before you can manipulate anything, you must **select** it.

### Methods Overview

| Method                                   | Selector Type    | Returns                | Notes                 |
| ---------------------------------------- | ---------------- | ---------------------- | --------------------- |
| `document.querySelector(selector)`       | Any CSS selector | First matching element | Modern, preferred     |
| `document.querySelectorAll(selector)`    | Any CSS selector | NodeList (array-like)  | Modern, preferred     |
| `document.getElementById(id)`            | ID only          | Single element         | Legacy, no `#` prefix |
| `document.getElementsByClassName(class)` | Class only       | HTMLCollection         | Legacy, array-like    |

---

### `querySelector` — Select the First Match

**HTML:**

```html
<body>
  <h1>Hey, how are you?</h1>
  <div class="card">I am a card</div>
  <button id="myBtn">Click Me</button>
  <ul>
    <li>Apple</li>
    <li>Mango</li>
  </ul>
</body>
```

**JS:**

```js
// Select by tag name — picks the first <h1>
const heading = document.querySelector('h1')

// Select by class
const card = document.querySelector('.card')

// Select by ID
const btn = document.querySelector('#myBtn')

// Select nested element — picks first <li> inside <ul>
const listItem = document.querySelector('ul li')

console.log(heading) // <h1>Hey, how are you?</h1>
console.log(card) // <div class="card">I am a card</div>
```

> **Key behaviour:** Always returns the **first** match. If nothing found, returns `null`.

---

### `querySelectorAll` — Select All Matches

**HTML:**

```html
<body>
  <button class="buy-now">Buy Now</button>
  <button class="add-cart">Add to Cart</button>
  <button class="buy-now">Buy Now</button>
</body>
```

**JS:**

```js
const allButtons = document.querySelectorAll('button')
const buyNowButtons = document.querySelectorAll('.buy-now')

// Returns NodeList — looks like an array, but is NOT an array
// You CAN use .forEach() on it
allButtons.forEach(function (btn) {
  console.log(btn.textContent)
})
// Output: "Buy Now", "Add to Cart", "Buy Now"
```

---

### `getElementById` — Legacy Method

**HTML:**

```html
<body>
  <h1 id="myId">Hello World</h1>
</body>
```

**JS:**

```js
// Note: No # symbol needed
const el = document.getElementById('myId')
console.log(el) // <h1 id="myId">Hello World</h1>
```

---

### `getElementsByClassName` — Legacy Method

**HTML:**

```html
<body>
  <h1 class="item">Apple</h1>
  <h1 class="item">Mango</h1>
  <h1 class="item">Banana</h1>
</body>
```

**JS:**

```js
// Returns HTMLCollection (array-like, not an array)
const items = document.getElementsByClassName('item')
console.log(items[0]) // <h1 class="item">Apple</h1>
console.log(items[1]) // <h1 class="item">Mango</h1>
console.log(items[2]) // <h1 class="item">Banana</h1>
```

---

### Inspecting an Element in Console

**HTML:**

```html
<body>
  <h1>Hey, how are you?</h1>
</body>
```

**JS:**

```js
const h1 = document.querySelector('h1')

console.log(h1) // Shows as HTML tag — may not be expandable
console.dir(h1) // Shows as expandable OBJECT — use this to explore all properties
```

> **Pro Tip:** Use `console.dir(element)` to explore all properties (like `textContent`, `style`, `classList`, `innerHTML`, etc.) of a DOM element. This helps you figure out exactly what you can change.

---

## 3. DOM Manipulation — Text, HTML & Attributes

### Changing Text Content

Three properties can change text:

| Property      | Use Case                 | Renders HTML?         | Speed           |
| ------------- | ------------------------ | --------------------- | --------------- |
| `textContent` | Change/read text         | ❌ Shows tags as text | ✅ Faster       |
| `innerText`   | Change/read visible text | ❌ Shows tags as text | Slightly slower |
| `innerHTML`   | Insert HTML markup       | ✅ Parses and renders | Medium          |

**HTML:**

```html
<body>
  <h1>Hey, how are you?</h1>
</body>
```

**JS:**

```js
const h1 = document.querySelector('h1')

// textContent — recommended for plain text
h1.textContent = 'Hello, World!'
// Result on screen: Hello, World!

// innerHTML — use when inserting HTML tags
h1.innerHTML = '<em>Hello</em> World!'
// Result on screen: Hello (italic) World!

// textContent with a tag — tag prints literally as text
h1.textContent = '<em>Hello</em> World!'
// Result on screen: <em>Hello</em> World!  ← tag is NOT rendered
```

---

#### `textContent` vs `innerText` — Hidden Element Difference

**HTML:**

```html
<body>
  <div id="box">
    Visible text
    <span style="display:none;">Hidden text</span>
  </div>
</body>
```

**JS:**

```js
const box = document.querySelector('#box')

console.log(box.textContent)
// Output: "Visible text Hidden text"  ← includes hidden span

console.log(box.innerText)
// Output: "Visible text"  ← only visible content
```

> **Best Practice:** Always use `textContent` for plain text — it's faster and more predictable.

---

### Attribute Manipulation

Attributes are extra properties on an HTML tag — `href`, `src`, `id`, `class`, `disabled`, etc.

#### `getAttribute` — Read an Attribute

**HTML:**

```html
<body>
  <a href="https://google.com">Visit Google</a>
</body>
```

**JS:**

```js
const link = document.querySelector('a')
const href = link.getAttribute('href')
console.log(href) // "https://google.com"
```

---

#### `setAttribute` — Set or Update an Attribute

**HTML:**

```html
<body>
  <a href="">Download Now</a>
  <img src="" alt="broken image" />
</body>
```

**JS:**

```js
const link = document.querySelector('a')
link.setAttribute('href', 'https://google.com')
// Now clicking the link opens Google

const img = document.querySelector('img')
img.setAttribute('src', 'https://example.com/photo.jpg')
// Image now loads from that URL
```

---

#### `removeAttribute` — Remove an Attribute

**HTML:**

```html
<body>
  <button disabled>Download Now</button>
</body>
```

**JS:**

```js
const btn = document.querySelector('button')
btn.removeAttribute('disabled')
// Button is now clickable
```

---

#### Direct Property Access (Shorthand)

**HTML:**

```html
<body>
  <a href="https://old-site.com">Click</a>
  <img src="" alt="photo" />
  <h1>Hello</h1>
</body>
```

**JS:**

```js
const link = document.querySelector('a')
const img = document.querySelector('img')
const h1 = document.querySelector('h1')

// Direct property — same as setAttribute but shorter
link.href = 'https://google.com'
img.src = 'https://example.com/photo.jpg'
h1.hidden = true // h1 disappears from the page
h1.hidden = false // h1 reappears
```

---

## 4. Dynamic DOM Manipulation

### Creating New Elements

**HTML:**

```html
<body>
  <!-- Nothing here — JS will add elements -->
</body>
```

**JS:**

```js
const newDiv = document.createElement('div')
const newH1 = document.createElement('h1')
const newImg = document.createElement('img')

// These exist in memory but are NOT on the page yet
console.log(newH1) // <h1></h1>  ← empty element
```

---

### Setting Content on New Elements

**HTML:**

```html
<body>
  <!-- JS will create and add content -->
</body>
```

**JS:**

```js
const h1 = document.createElement('h1')
h1.textContent = 'I was created by JavaScript!'
h1.className = 'main-heading'

console.log(h1)
// <h1 class="main-heading">I was created by JavaScript!</h1>
// Still not on page until you append it
```

---

### Appending Elements to the Page

**HTML:**

```html
<body>
  <ul>
    <li>Apple</li>
    <li>Mango</li>
  </ul>
</body>
```

**JS:**

```js
// appendChild — adds at the END of parent
const h1 = document.createElement('h1')
h1.textContent = 'Hello from JS!'
document.body.appendChild(h1)
// h1 appears AFTER the <ul>

// prepend — adds at the BEGINNING of parent
const intro = document.createElement('p')
intro.textContent = 'I am at the top!'
document.body.prepend(intro)
// <p> appears BEFORE everything else in body

// insertBefore — insert before a specific sibling
const ul = document.querySelector('ul')
const newLi = document.createElement('li')
newLi.textContent = 'Banana'
const firstLi = document.querySelector('ul li')
ul.insertBefore(newLi, firstLi)
// List is now: Banana, Apple, Mango
```

---

### Complete Example — Build a Profile Card Dynamically

**HTML:**

```html
<body>
  <div id="container"></div>
</body>
```

**JS:**

```js
// 1. Create all elements
const card = document.createElement('div')
const profile = document.createElement('div')
const img = document.createElement('img')
const name = document.createElement('h3')
const bio = document.createElement('p')

// 2. Set content and attributes
card.className = 'card'
profile.className = 'profile'
img.src = 'https://example.com/photo.jpg'
img.alt = 'Profile picture'
name.textContent = 'John Doe'
bio.textContent = 'Full Stack Developer'

// 3. Build the nested structure
profile.appendChild(img) // img goes inside profile div
card.appendChild(profile) // profile goes inside card
card.appendChild(name) // name goes inside card
card.appendChild(bio) // bio goes inside card

// 4. Attach the whole card to the page
document.querySelector('#container').appendChild(card)

/*
  Final DOM result:
  <div id="container">
    <div class="card">
      <div class="profile">
        <img src="..." alt="Profile picture">
      </div>
      <h3>John Doe</h3>
      <p>Full Stack Developer</p>
    </div>
  </div>
*/
```

---

### Removing Elements

**HTML:**

```html
<body>
  <ul>
    <li>Apple</li>
    <li>Mango</li>
    <li>Banana</li>
  </ul>
</body>
```

**JS:**

```js
// Modern — remove the element itself
const firstLi = document.querySelector('li')
firstLi.remove()
// Apple is gone. List is now: Mango, Banana

// Old method — parent removes a specific child
const ul = document.querySelector('ul')
const secondLi = document.querySelector('li') // now this is Mango
ul.removeChild(secondLi)
// Mango is gone. List is now: Banana
```

---

## 5. Style Updates — CSS via JavaScript

### Method 1: Direct Style Property (`.style`)

**HTML:**

```html
<body>
  <h1>Hello World</h1>
</body>
```

**JS:**

```js
const h1 = document.querySelector('h1')

h1.style.color = 'red'
h1.style.backgroundColor = 'yellow' // CSS: background-color → camelCase in JS
h1.style.fontSize = '32px'
h1.style.fontFamily = 'Georgia'
h1.style.textTransform = 'capitalize'
h1.style.padding = '10px 20px'
```

> **Note:** CSS property names become **camelCase** in JavaScript.
> `background-color` → `backgroundColor`
> `font-size` → `fontSize`
> `text-transform` → `textTransform`

---

### Method 2: Class Manipulation (`classList`) — Recommended

**HTML:**

```html
<head>
  <style>
    .highlight {
      color: red;
      background-color: yellow;
      font-weight: bold;
      padding: 10px;
    }
    .hidden {
      display: none;
    }
  </style>
</head>
<body>
  <h1>Hello World</h1>
  <button id="toggleBtn">Toggle Highlight</button>
</body>
```

**JS:**

```js
const h1 = document.querySelector('h1')
const btn = document.querySelector('#toggleBtn')

// add — adds class to element
h1.classList.add('highlight')

// remove — removes class from element
h1.classList.remove('highlight')

// toggle — adds if absent, removes if present
btn.addEventListener('click', function () {
  h1.classList.toggle('highlight')
})

// contains — check if class exists
console.log(h1.classList.contains('highlight')) // true or false
```

---

### Dark/Light Theme Toggle with `classList`

**HTML:**

```html
<head>
  <style>
    body.dark {
      background: #111;
      color: #fff;
    }
    body.light {
      background: #fff;
      color: #111;
    }
  </style>
</head>
<body class="light">
  <h1>My Website</h1>
  <button id="themeBtn">Toggle Theme</button>
</body>
```

**JS:**

```js
const themeBtn = document.querySelector('#themeBtn')

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark')
  document.body.classList.toggle('light')
})
```

> **Best Practice:** Prefer `classList` over `.style` — styles stay in CSS where they belong, and one `classList.add()` can apply many CSS rules at once.

---

## 6. Events & Event Handling

### What is an Event?

An **event** is any action that happens in the browser:

| Event       | Trigger                         |
| ----------- | ------------------------------- |
| `click`     | Mouse single click              |
| `dblclick`  | Mouse double click              |
| `mouseover` | Mouse enters element            |
| `mouseout`  | Mouse leaves element            |
| `mousemove` | Mouse moves on screen           |
| `keydown`   | Any key pressed                 |
| `keyup`     | Any key released                |
| `input`     | Value in input/textarea changes |
| `change`    | Select dropdown changes         |
| `submit`    | Form submitted                  |

---

### Adding an Event Listener

**HTML:**

```html
<body>
  <button id="myBtn">Click Me</button>
</body>
```

**JS:**

```js
const btn = document.querySelector('#myBtn')

btn.addEventListener('click', function () {
  console.log('Button was clicked!')
  btn.textContent = 'You clicked me!'
})
```

---

### The `input` Event — Real-Time Typing Detection

**HTML:**

```html
<body>
  <input type="text" id="nameInput" placeholder="Type your name" />
  <p id="output"></p>
</body>
```

**JS:**

```js
const inp = document.querySelector('#nameInput')
const output = document.querySelector('#output')

inp.addEventListener('input', function (evt) {
  console.log(evt.data) // The single character just typed
  console.log(inp.value) // Full current value in the box
  console.log(inp.value.length) // Total character count

  output.textContent = 'You typed: ' + inp.value
})
```

---

### The `change` Event — Dropdown/Select

**HTML:**

```html
<body>
  <h3 id="deviceLabel">Select Your Device</h3>
  <select id="deviceSelect">
    <option value="" disabled selected>Choose your device</option>
    <option value="Samsung">Samsung</option>
    <option value="Xiaomi">Xiaomi Mi</option>
    <option value="Apple">Apple iPhone</option>
    <option value="Oppo">Oppo</option>
  </select>
</body>
```

**JS:**

```js
const select = document.querySelector('#deviceSelect')
const label = document.querySelector('#deviceLabel')

select.addEventListener('change', function (evt) {
  const selected = evt.target.value
  label.textContent = selected + ' Device Selected'
  console.log(selected) // "Samsung", "Apple", etc.
})
```

---

### The `mousemove` Event — Track Cursor

**HTML:**

```html
<body>
  <div id="box" style="width:100px;height:100px;background:red;position:absolute;"></div>
</body>
```

**JS:**

```js
const box = document.querySelector('#box')

window.addEventListener('mousemove', function (evt) {
  console.log('X:', evt.clientX, 'Y:', evt.clientY)

  // Move the box to follow the cursor
  box.style.top = evt.clientY + 'px'
  box.style.left = evt.clientX + 'px'
})
```

---

### The `keydown` Event — Display What Key Is Pressed

**HTML:**

```html
<body>
  <h1 id="keyDisplay">Press any key</h1>
</body>
```

**JS:**

```js
const display = document.querySelector('#keyDisplay')

window.addEventListener('keydown', function (evt) {
  console.log(evt.key) // "a", "Enter", "Backspace", " " (space), etc.

  if (evt.key === ' ') {
    display.textContent = 'SPC' // show SPC for space
  } else {
    display.textContent = evt.key
  }
})
```

---

### Removing an Event Listener

**HTML:**

```html
<body>
  <button id="onceBtn">Click (only works once)</button>
</body>
```

**JS:**

```js
const btn = document.querySelector('#onceBtn')

function handleClick() {
  console.log('Clicked! Removing listener now...')
  btn.removeEventListener('click', handleClick)
  // Listener removed — further clicks do nothing
}

btn.addEventListener('click', handleClick)

// IMPORTANT: You must use a named function to remove it.
// Anonymous functions CANNOT be removed:
// btn.addEventListener('click', function() { ... });  ← cannot removeEventListener this
```

---

## 7. Event Object — target, type, preventDefault

Every event callback automatically receives an **Event Object** with full details about what happened.

### `evt.target` — Which Element Was Clicked?

**HTML:**

```html
<body>
  <ul id="fruitList">
    <li>Apple</li>
    <li>Mango</li>
    <li>Banana</li>
  </ul>
</body>
```

**JS:**

```js
const ul = document.querySelector('#fruitList')

ul.addEventListener('click', function (evt) {
  console.log(evt.target) // The exact <li> clicked
  console.log(evt.target.textContent) // "Apple", "Mango", or "Banana"
  console.log(evt.type) // "click"
})
```

---

### `evt.preventDefault()` — Stop Default Browser Behaviour

**HTML:**

```html
<body>
  <form id="loginForm">
    <input type="text" id="username" placeholder="Username" />
    <input type="password" id="password" placeholder="Password" />
    <button type="submit">Login</button>
  </form>
  <p id="message"></p>
</body>
```

**JS:**

```js
const form = document.querySelector('#loginForm')
const message = document.querySelector('#message')

form.addEventListener('submit', function (evt) {
  evt.preventDefault() // STOPS the page from reloading

  const user = document.querySelector('#username').value
  const pass = document.querySelector('#password').value

  if (!user || !pass) {
    message.textContent = 'Please fill all fields!'
    return
  }

  message.textContent = 'Welcome, ' + user + '!'
})
```

---

## 8. Event Bubbling & Capturing

### Event Bubbling (Default Behaviour)

When an event fires on a child, it **bubbles up** through all parent elements automatically.

**HTML:**

```html
<body>
  <div id="grandparent" style="padding:40px; background:#f0f0f0;">
    Grandparent
    <div id="parent" style="padding:30px; background:#ccc;">
      Parent
      <button id="child">Click Me</button>
    </div>
  </div>
</body>
```

**JS:**

```js
document.querySelector('#child').addEventListener('click', function () {
  console.log('1. Child button clicked')
})

document.querySelector('#parent').addEventListener('click', function () {
  console.log('2. Parent div also fired!')
})

document.querySelector('#grandparent').addEventListener('click', function () {
  console.log('3. Grandparent div also fired!')
})

// Click the button → all three print in order: 1, 2, 3
// This is bubbling — event travels child → parent → grandparent
```

---

### Stopping Bubbling with `stopPropagation`

**HTML:**

```html
<body>
  <div id="outer" style="padding:40px; background:#eee;">
    Outer Div
    <button id="inner">Click (won't bubble)</button>
  </div>
</body>
```

**JS:**

```js
document.querySelector('#inner').addEventListener('click', function (evt) {
  evt.stopPropagation() // Stops event from reaching outer div
  console.log('Only inner button fires')
})

document.querySelector('#outer').addEventListener('click', function () {
  console.log('Outer div — this will NOT print when button clicked')
})
```

---

### Event Capturing (Phase 1 — Rare)

Events travel in two phases:

1. **Capture Phase** — `window` → down to target (optional, opt-in)
2. **Bubble Phase** — target → up to `window` (default)

**HTML:**

```html
<body>
  <div id="A" style="padding:50px; background:#fdd;">
    A
    <div id="B" style="padding:30px; background:#dfd;">
      B
      <div id="C" style="padding:20px; background:#ddf;">
        C
        <button id="btn">Click</button>
      </div>
    </div>
  </div>
</body>
```

**JS:**

```js
// Capture phase listener on A (true = capture phase)
document.querySelector('#A').addEventListener(
  'click',
  function () {
    console.log('A — CAPTURE phase (runs first)')
  },
  true,
)

// Bubble phase listeners (default)
document.querySelector('#btn').addEventListener('click', function () {
  console.log('Button — bubble phase')
})

document.querySelector('#C').addEventListener('click', function () {
  console.log('C — bubble phase')
})

document.querySelector('#B').addEventListener('click', function () {
  console.log('B — bubble phase')
})

// Click the button → order of output:
// A — CAPTURE phase (runs first)
// Button — bubble phase
// C — bubble phase
// B — bubble phase
```

---

## 9. Event Delegation

Attach **one listener to the parent** instead of many listeners on each child. Uses `evt.target` to identify the clicked child.

### Without Delegation (Inefficient)

**HTML:**

```html
<body>
  <ul id="taskList">
    <li>Buy groceries</li>
    <li>Do laundry</li>
    <li>Study JavaScript</li>
  </ul>
</body>
```

**JS (bad approach):**

```js
// 3 separate listeners — doesn't scale
document.querySelectorAll('li').forEach(function (li) {
  li.addEventListener('click', function () {
    li.style.textDecoration = 'line-through'
  })
})
```

---

### With Delegation (Efficient & Scalable)

**HTML:**

```html
<head>
  <style>
    .done {
      text-decoration: line-through;
      color: gray;
    }
  </style>
</head>
<body>
  <ul id="taskList">
    <li>Buy groceries</li>
    <li>Do laundry</li>
    <li>Study JavaScript</li>
  </ul>
</body>
```

**JS (good approach):**

```js
// ONE listener on the parent handles ALL children
const ul = document.querySelector('#taskList')

ul.addEventListener('click', function (evt) {
  // evt.target = the exact <li> that was clicked
  evt.target.classList.toggle('done')
})

// Works even for dynamically added <li> elements — no need to re-attach
```

> **Why delegation is better:**
>
> - One listener instead of many → better performance
> - Works for dynamically added elements automatically
> - Cleaner, scalable code

---

## 10. Forms & Form Validation

### Reading All Form Values

**HTML:**

```html
<body>
  <form id="signupForm">
    <input type="text" id="fullName" placeholder="Full Name" required />
    <input type="email" id="email" placeholder="Email" required />
    <input type="password" id="password" placeholder="Password" required />
    <textarea id="bio" placeholder="Tell us about you"></textarea>

    <select id="gender">
      <option value="" disabled selected>Select Gender</option>
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="other">Other</option>
    </select>

    <p id="errorMsg" style="color:red; display:none;"></p>
    <button type="submit">Sign Up</button>
  </form>
</body>
```

**JS:**

```js
const form = document.querySelector('#signupForm')

form.addEventListener('submit', function (evt) {
  evt.preventDefault() // Stop page reload

  const name = document.querySelector('#fullName').value.trim()
  const email = document.querySelector('#email').value.trim()
  const password = document.querySelector('#password').value.trim()
  const bio = document.querySelector('#bio').value.trim()
  const gender = document.querySelector('#gender').value

  console.log(name, email, password, bio, gender)
})
```

> `value` is for inputs/textareas/selects. `textContent` is for display tags like `<h1>`, `<p>`.

---

### Inline HTML Validation Attributes

**HTML:**

```html
<body>
  <form>
    <!-- required: field must be filled -->
    <input type="text" required placeholder="Name" />

    <!-- minlength / maxlength: character count limits -->
    <input type="text" minlength="3" maxlength="20" placeholder="Username (3-20 chars)" />

    <!-- pattern: custom regex rule -->
    <input type="text" pattern="[a-zA-Z0-9_]{3,20}" placeholder="Only letters, numbers, _" />

    <!-- type="email": browser validates email format -->
    <input type="email" required placeholder="Email" />

    <button type="submit">Submit</button>
  </form>
</body>
```

> These can be bypassed via browser DevTools — always add JavaScript validation as well.

---

### JavaScript Validation with Error Messages

**HTML:**

```html
<body>
  <form id="myForm">
    <input type="text" id="nameInput" placeholder="Your Name" />
    <small id="nameError" style="color:red; display:none;">
      Name must be more than 2 characters.
    </small>
    <br />
    <button type="submit">Submit</button>
    <p id="successMsg"></p>
  </form>
</body>
```

**JS:**

```js
const form = document.querySelector('#myForm')
const nameInput = document.querySelector('#nameInput')
const nameError = document.querySelector('#nameError')
const successMsg = document.querySelector('#successMsg')

form.addEventListener('submit', function (evt) {
  evt.preventDefault()

  // Reset previous errors
  nameError.style.display = 'none'

  const name = nameInput.value.trim()

  if (name.length <= 2) {
    nameError.style.display = 'block' // Show error
    return // Stop here
  }

  // All good
  successMsg.textContent = 'Welcome, ' + name + '!'
})
```

---

### Regex Validation — Email & Password

**HTML:**

```html
<body>
  <form id="authForm">
    <input type="email" id="emailInput" placeholder="Email" />
    <small id="emailError" style="color:red; display:none;"></small>

    <input type="password" id="passwordInput" placeholder="Password" />
    <small id="passError" style="color:red; display:none;"></small>

    <button type="submit">Validate</button>
    <p id="result"></p>
  </form>
</body>
```

**JS:**

```js
const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
// passRegex requires: 8+ chars, uppercase, lowercase, number, special char

const form = document.querySelector('#authForm')
const emailInput = document.querySelector('#emailInput')
const passwordInput = document.querySelector('#passwordInput')
const emailError = document.querySelector('#emailError')
const passError = document.querySelector('#passError')
const result = document.querySelector('#result')

form.addEventListener('submit', function (evt) {
  evt.preventDefault()

  // Reset errors
  emailError.style.display = 'none'
  passError.style.display = 'none'

  const email = emailInput.value.trim()
  const pass = passwordInput.value.trim()

  let isValid = true

  if (!emailRegex.test(email)) {
    emailError.textContent = 'Please enter a valid email.'
    emailError.style.display = 'block'
    isValid = false
  }

  if (!passRegex.test(pass)) {
    passError.textContent = 'Password: 8+ chars, uppercase, lowercase, number & special char.'
    passError.style.display = 'block'
    isValid = false
  }

  if (isValid) {
    result.textContent = 'Everything is correct!'
  }
})
```

---

### Getting Selected Radio Button Value

**HTML:**

```html
<body>
  <form id="priorityForm">
    <label><input type="radio" name="priority" value="emergency" /> Emergency</label>
    <label><input type="radio" name="priority" value="urgent" /> Urgent</label>
    <label><input type="radio" name="priority" value="normal" /> Normal</label>
    <label><input type="radio" name="priority" value="no-rush" /> No Rush</label>
    <br />
    <button type="submit">Submit</button>
    <p id="result"></p>
  </form>
</body>
```

**JS:**

```js
const form = document.querySelector('#priorityForm')
const result = document.querySelector('#result')

form.addEventListener('submit', function (evt) {
  evt.preventDefault()

  const radios = document.querySelectorAll('input[type="radio"][name="priority"]')
  let selected = false

  radios.forEach(function (radio) {
    if (radio.checked) {
      selected = radio.value // "emergency", "urgent", etc.
    }
  })

  if (!selected) {
    result.textContent = 'Please select a priority!'
    result.style.color = 'red'
    return
  }

  result.textContent = 'Priority selected: ' + selected
  result.style.color = 'green'
})
```

---

## 11. Timers & Intervals

### `setTimeout` — Run Code Once After a Delay

**HTML:**

```html
<body>
  <div id="banner" style="background:blue; color:white; padding:20px;">
    This banner will disappear in 3 seconds!
  </div>
</body>
```

**JS:**

```js
const banner = document.querySelector('#banner')

const timer = setTimeout(function () {
  banner.style.display = 'none'
  console.log('Banner hidden after 3 seconds')
}, 3000) // 3000ms = 3 seconds
```

---

### `clearTimeout` — Cancel a Pending Timeout

**HTML:**

```html
<body>
  <p id="msg">Message will appear in 5 seconds...</p>
  <button id="cancelBtn">Cancel</button>
</body>
```

**JS:**

```js
const msg = document.querySelector('#msg')
const cancelBtn = document.querySelector('#cancelBtn')

const timer = setTimeout(function () {
  msg.textContent = 'Surprise message!'
}, 5000)

cancelBtn.addEventListener('click', function () {
  clearTimeout(timer)
  msg.textContent = 'Timer was cancelled!'
})
```

---

### `setInterval` — Run Code Repeatedly

**HTML:**

```html
<body>
  <h1 id="clock">00:00:00</h1>
</body>
```

**JS:**

```js
const clock = document.querySelector('#clock')

setInterval(function () {
  const now = new Date()
  const time = now.toLocaleTimeString()
  clock.textContent = time
}, 1000) // Runs every 1 second
```

---

### Countdown Timer (10 → 0)

**HTML:**

```html
<body>
  <h1 id="timer">10</h1>
  <p id="status"></p>
</body>
```

**JS:**

```js
let count = 10
const display = document.querySelector('#timer')
const status = document.querySelector('#status')

const interval = setInterval(function () {
  display.textContent = count

  if (count === 0) {
    clearInterval(interval)
    status.textContent = "Time's Up!"
  }

  count--
}, 1000)
```

---

### Download Progress Bar

**HTML:**

```html
<body>
  <h2 id="label">Downloading...</h2>
  <div style="background:#ddd; width:100%; height:30px; border-radius:5px;">
    <div
      id="bar"
      style="background:green; height:100%; width:0%; border-radius:5px;
                         transition:width 0.1s;"
    ></div>
  </div>
</body>
```

**JS:**

```js
const label = document.querySelector('#label')
const bar = document.querySelector('#bar')
const seconds = 5 // Complete in 5 seconds
let counter = 0

const interval = setInterval(
  function () {
    if (counter <= 100) {
      bar.style.width = counter + '%'
      label.textContent = counter + '% Downloaded'
      counter++
    } else {
      clearInterval(interval)
      label.textContent = 'Download Complete!'
    }
  },
  (seconds * 1000) / 100,
) // How often to tick
```

---

## 12. Local Storage, Session Storage & Cookies

### Comparison Table

| Feature                      | Local Storage | Session Storage | Cookies |
| ---------------------------- | ------------- | --------------- | ------- |
| Capacity                     | ~5 MB         | ~5 MB           | ~4 KB   |
| Persists after tab close     | ✅ Yes        | ❌ No           | ✅ Yes  |
| Persists after browser close | ✅ Yes        | ❌ No           | ✅ Yes  |
| Sent to server automatically | ❌ No         | ❌ No           | ✅ Yes  |

---

### Local Storage — CRUD Operations

**HTML:**

```html
<body>
  <input type="text" id="nameInput" placeholder="Enter your name" />
  <button id="saveBtn">Save</button>
  <button id="loadBtn">Load</button>
  <button id="deleteBtn">Delete</button>
  <p id="output"></p>
</body>
```

**JS:**

```js
const nameInput = document.querySelector('#nameInput')
const output = document.querySelector('#output')

// SAVE
document.querySelector('#saveBtn').addEventListener('click', function () {
  localStorage.setItem('username', nameInput.value)
  output.textContent = 'Saved: ' + nameInput.value
})

// LOAD
document.querySelector('#loadBtn').addEventListener('click', function () {
  const saved = localStorage.getItem('username')
  output.textContent = saved ? 'Loaded: ' + saved : 'Nothing saved yet.'
})

// DELETE
document.querySelector('#deleteBtn').addEventListener('click', function () {
  localStorage.removeItem('username')
  output.textContent = 'Deleted from storage.'
})
```

---

### Storing Arrays & Objects (must use JSON)

**HTML:**

```html
<body>
  <button id="saveArr">Save Friends Array</button>
  <button id="loadArr">Load Friends Array</button>
  <ul id="friendList"></ul>
</body>
```

**JS:**

```js
const friendList = document.querySelector('#friendList')

document.querySelector('#saveArr').addEventListener('click', function () {
  const friends = ['Akash', 'Sumit', 'Amit']

  // MUST stringify before saving — localStorage only stores strings
  localStorage.setItem('friends', JSON.stringify(friends))
  console.log('Saved!')
})

document.querySelector('#loadArr').addEventListener('click', function () {
  const raw = localStorage.getItem('friends') // String: '["Akash","Sumit","Amit"]'
  const parsed = JSON.parse(raw) // Back to actual array

  friendList.innerHTML = ''
  parsed.forEach(function (name) {
    const li = document.createElement('li')
    li.textContent = name
    friendList.appendChild(li)
  })
})
```

---

### Session Storage

**HTML:**

```html
<body>
  <button id="saveSession">Save to Session</button>
  <button id="loadSession">Load from Session</button>
  <p id="sessionOutput"></p>
  <small>Close this tab and try loading — data will be gone!</small>
</body>
```

**JS:**

```js
const sessionOutput = document.querySelector('#sessionOutput')

// Works EXACTLY like localStorage — but clears when tab closes
document.querySelector('#saveSession').addEventListener('click', function () {
  sessionStorage.setItem('tempToken', 'abc123xyz')
  sessionOutput.textContent = 'Token saved to session storage.'
})

document.querySelector('#loadSession').addEventListener('click', function () {
  const token = sessionStorage.getItem('tempToken')
  sessionOutput.textContent = token ? 'Token: ' + token : 'No token found (tab was closed).'
})
```

---

### Cookies

**HTML:**

```html
<body>
  <button id="setCookie">Set Cookie</button>
  <button id="readCookie">Read Cookie</button>
  <p id="cookieOutput"></p>
</body>
```

**JS:**

```js
const cookieOutput = document.querySelector('#cookieOutput')

document.querySelector('#setCookie').addEventListener('click', function () {
  document.cookie = 'email=harsh@test.com'
  document.cookie = 'age=26'
  // Set with expiry:
  document.cookie = 'user=harsh; expires=Fri, 31 Dec 2025 23:59:59 GMT'
  cookieOutput.textContent = 'Cookies set!'
})

document.querySelector('#readCookie').addEventListener('click', function () {
  cookieOutput.textContent = document.cookie
  // Output: "email=harsh@test.com; age=26; user=harsh"
})
```

---

### Theme Preference with Local Storage

**HTML:**

```html
<head>
  <style>
    body.dark {
      background: #1a1a1a;
      color: #fff;
    }
    body.light {
      background: #ffffff;
      color: #111;
    }
  </style>
</head>
<body class="light">
  <h1>My Website</h1>
  <button id="themeBtn">Toggle Theme</button>
</body>
```

**JS:**

```js
function applyTheme(theme) {
  document.body.classList.remove('dark', 'light')
  document.body.classList.add(theme)
  localStorage.setItem('theme', theme)
}

// On page load — restore saved theme or detect system preference
function loadTheme() {
  const saved = localStorage.getItem('theme')
  if (saved) {
    applyTheme(saved)
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }
}

document.querySelector('#themeBtn').addEventListener('click', function () {
  const current = localStorage.getItem('theme')
  applyTheme(current === 'dark' ? 'light' : 'dark')
})

// Also respond to system-level theme changes in real time
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
  if (!localStorage.getItem('theme')) {
    loadTheme() // Only auto-switch if user hasn't manually chosen
  }
})

loadTheme() // Run on page load
```

---

## 13. Interview Questions & Answers

### DOM & Selection

**Q1. What is the DOM?**
The DOM (Document Object Model) is a tree-structured, in-memory representation of an HTML document. Every element, text node, and comment is a node in this tree. JavaScript uses `document` to access and manipulate the DOM dynamically without reloading the page.

---

**Q2. What is the difference between `querySelector` and `getElementById`?**

|               | `querySelector`           | `getElementById`  |
| ------------- | ------------------------- | ----------------- |
| Selector      | Any CSS selector          | ID only           |
| Prefix for ID | Needs `#`                 | No `#` needed     |
| Flexibility   | High — tags, classes, IDs | Low — IDs only    |
| Returns       | First match or `null`     | Element or `null` |

---

**Q3. What does `querySelectorAll` return? Is it an array?**
It returns a **NodeList**, which looks like an array but is NOT a true array. You can call `.forEach()` on it directly. To use `.map()`, `.filter()`, etc., convert it first: `Array.from(nodeList)`.

---

**Q4. What is the difference between `innerHTML`, `innerText`, and `textContent`?**

- `textContent` — reads/writes raw text; ignores HTML tags; fastest; recommended for plain text
- `innerText` — reads/writes only visible text; slower because it accounts for CSS
- `innerHTML` — reads/writes HTML markup; actually renders tags (risk of XSS if using user input)

---

**Q5. What is the difference between `setAttribute` and direct property access?**
Both work for standard attributes. Direct access (`img.src = '...'`) is more concise and type-aware. `setAttribute` is needed for non-standard or data attributes (`el.setAttribute('data-id', '5')`).

---

### Events

**Q6. What is an Event Listener?**
A function attached to an element that waits for a specific event (click, keypress, etc.) and runs when that event fires. Attached using `element.addEventListener('eventName', callbackFn)`.

---

**Q7. What is the Event Object and what does it contain?**
The Event Object is automatically passed to every event handler. Key properties: `evt.type` (event name), `evt.target` (exact element that triggered it), `evt.clientX/Y` (mouse coordinates), `evt.key` (which keyboard key), and methods like `evt.preventDefault()` and `evt.stopPropagation()`.

---

**Q8. What does `preventDefault()` do? Give an example.**
Cancels the default browser behaviour for the event. Most common use: stopping a form from reloading the page on submit.

```js
form.addEventListener('submit', function (evt) {
  evt.preventDefault() // No page reload
  // Now handle form data with JS
})
```

---

**Q9. What is Event Bubbling?**
When an event fires on a child element, it automatically bubbles up and also triggers event listeners on all parent elements up to `document`. This is the default behaviour.

---

**Q10. What is the difference between Event Bubbling and Event Capturing?**

|                   | Bubbling                     | Capturing                  |
| ----------------- | ---------------------------- | -------------------------- |
| Direction         | Child → Parent (upward)      | Parent → Child (downward)  |
| Default?          | ✅ Yes                       | ❌ No (opt-in with `true`) |
| How to enable     | Default / `false` as 3rd arg | Pass `true` as 3rd arg     |
| Which runs first? | After capture                | Before bubble              |

---

**Q11. What is Event Delegation and why is it useful?**
Attaching a single event listener to a parent element to handle events from all its children using `evt.target`. Benefits: fewer DOM listeners (better performance), and it works automatically for dynamically added child elements.

---

**Q12. What is `stopPropagation()`?**
Stops the event from bubbling further up the DOM tree. Use it when you want only the clicked element's listener to fire, not parent listeners.

---

### Storage

**Q13. What is the difference between `localStorage` and `sessionStorage`?**
Both store key-value string pairs in the browser. `localStorage` persists forever until manually cleared. `sessionStorage` is cleared automatically when the browser tab is closed.

---

**Q14. Why must you use `JSON.stringify` and `JSON.parse` with localStorage?**
`localStorage` can only store strings. `JSON.stringify` converts arrays and objects into string form for storage. `JSON.parse` converts them back to the original structure when reading.

---

**Q15. When would you use cookies instead of localStorage?**
Use cookies when data must be **sent to the server automatically** with every HTTP request (e.g., auth tokens, session IDs), or when you need to set a specific **expiry date**. Cookies have a much smaller capacity (~4 KB) than localStorage (~5 MB).

---

### Timers

**Q16. What is the difference between `setTimeout` and `setInterval`?**

- `setTimeout` — runs callback **once** after a specified delay
- `setInterval` — runs callback **repeatedly** at a fixed interval

---

**Q17. How do you stop a `setInterval`?**

```js
const id = setInterval(myFunction, 1000)
// Later...
clearInterval(id) // Stops it
```

---

**Q18. What happens if you never call `clearInterval`?**
The interval keeps running indefinitely — even if the element it references has been removed from the DOM — which causes **memory leaks** and unexpected behaviour.

---

## 14. Practice Tasks

### Level 1 — Basic

**Task 1:** Select the `<h1>` with id `heading` and change its text to "Welcome to My Page".

**HTML:**

```html
<body>
  <h1 id="heading">Old Heading</h1>
</body>
```

**JS:**

```js
const heading = document.querySelector('#heading')
heading.textContent = 'Welcome to My Page'
```

---

**Task 2:** Select all `<li>` elements and print their text content using a loop.

**HTML:**

```html
<body>
  <ul>
    <li>Apple</li>
    <li>Mango</li>
    <li>Banana</li>
  </ul>
</body>
```

**JS:**

```js
const items = document.querySelectorAll('li')
items.forEach(function (item) {
  console.log(item.textContent)
})
// Output: Apple, Mango, Banana
```

---

**Task 3:** Select an `<a>` tag and update its `href` to `https://google.com`.

**HTML:**

```html
<body>
  <a href="">Click Here</a>
</body>
```

**JS:**

```js
const link = document.querySelector('a')
link.setAttribute('href', 'https://google.com')
```

---

**Task 4:** Select an image, change its `src` to a new URL, then remove its `alt` attribute.

**HTML:**

```html
<body>
  <img src="old.jpg" alt="Old Image" />
</body>
```

**JS:**

```js
const img = document.querySelector('img')
img.setAttribute('src', 'https://example.com/new.jpg')
img.removeAttribute('alt')
```

---

### Level 2 — Intermediate

**Task 5:** Create a new `<li>` and append it to the end of an existing `<ul>`.

**HTML:**

```html
<body>
  <ul id="myList">
    <li>Apple</li>
    <li>Mango</li>
  </ul>
</body>
```

**JS:**

```js
const ul = document.querySelector('#myList')
const li = document.createElement('li')
li.textContent = 'Banana'
ul.appendChild(li)
// List: Apple, Mango, Banana
```

---

**Task 6:** Select the first `<li>` and remove it.

**HTML:**

```html
<body>
  <ul id="myList">
    <li>Apple</li>
    <li>Mango</li>
    <li>Banana</li>
  </ul>
</body>
```

**JS:**

```js
const firstLi = document.querySelector('#myList li')
firstLi.remove()
// List: Mango, Banana
```

---

**Task 7:** Add a class `highlight` to every even-indexed `<li>` in a list.

**HTML:**

```html
<head>
  <style>
    .highlight {
      background: yellow;
    }
  </style>
</head>
<body>
  <ul>
    <li>One</li>
    <li>Two</li>
    <li>Three</li>
    <li>Four</li>
  </ul>
</body>
```

**JS:**

```js
const evenItems = document.querySelectorAll('ul li:nth-child(2n)')
evenItems.forEach(function (item) {
  item.classList.add('highlight')
})
// Two and Four get yellow background
```

---

**Task 8:** Change the font size of all `<p>` elements to `18px`.

**HTML:**

```html
<body>
  <p>First paragraph.</p>
  <p>Second paragraph.</p>
  <p>Third paragraph.</p>
</body>
```

**JS:**

```js
document.querySelectorAll('p').forEach(function (p) {
  p.style.fontSize = '18px'
})
```

---

**Task 9:** Build a real-time character counter for a `<textarea>` (max 200 chars). Show remaining count. Turn red when over limit.

**HTML:**

```html
<body>
  <textarea id="msgBox" placeholder="Write something..."></textarea>
  <p>Characters remaining: <span id="counter">200</span></p>
</body>
```

**JS:**

```js
const msgBox = document.querySelector('#msgBox')
const counter = document.querySelector('#counter')
const MAX = 200

msgBox.addEventListener('input', function () {
  const remaining = MAX - msgBox.value.length
  counter.textContent = remaining
  counter.style.color = remaining < 0 ? 'red' : 'black'
})
```

---

### Level 3 — Advanced

**Task 10:** To-do list where clicking an item toggles a strikethrough (event delegation).

**HTML:**

```html
<head>
  <style>
    .done {
      text-decoration: line-through;
      color: gray;
    }
  </style>
</head>
<body>
  <ul id="todos">
    <li>Buy groceries</li>
    <li>Study JavaScript</li>
    <li>Go for a walk</li>
  </ul>
</body>
```

**JS:**

```js
document.querySelector('#todos').addEventListener('click', function (evt) {
  evt.target.classList.toggle('done')
})
```

---

**Task 11:** Email & password validator with regex and inline error messages.

**HTML:**

```html
<body>
  <form id="authForm">
    <input type="text" id="emailInput" placeholder="Email" />
    <small id="emailError" style="color:red; display:none;"></small>

    <input type="password" id="passInput" placeholder="Password" />
    <small id="passError" style="color:red; display:none;"></small>

    <button type="submit">Login</button>
    <p id="successMsg"></p>
  </form>
</body>
```

**JS:**

```js
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/

document.querySelector('#authForm').addEventListener('submit', function (evt) {
  evt.preventDefault()

  const emailError = document.querySelector('#emailError')
  const passError = document.querySelector('#passError')
  emailError.style.display = 'none'
  passError.style.display = 'none'

  const email = document.querySelector('#emailInput').value.trim()
  const pass = document.querySelector('#passInput').value.trim()
  let valid = true

  if (!emailRegex.test(email)) {
    emailError.textContent = 'Enter a valid email address.'
    emailError.style.display = 'block'
    valid = false
  }
  if (!passRegex.test(pass)) {
    passError.textContent = 'Password: 8+ chars, 1 uppercase, 1 number.'
    passError.style.display = 'block'
    valid = false
  }
  if (valid) {
    document.querySelector('#successMsg').textContent = 'Login successful!'
  }
})
```

---

**Task 12:** Auto-hide a notification banner after 3 seconds.

**HTML:**

```html
<body>
  <div id="banner" style="background:green;color:white;padding:16px;">
    ✅ Changes saved successfully!
  </div>
  <main>Page content here...</main>
</body>
```

**JS:**

```js
const banner = document.querySelector('#banner')

setTimeout(function () {
  banner.style.display = 'none'
}, 3000)
```

---

**Task 13:** Countdown from 10 to 0. Display "Time's Up!" at the end.

**HTML:**

```html
<body>
  <h1 id="timer">10</h1>
  <p id="status"></p>
</body>
```

**JS:**

```js
let count = 10
const display = document.querySelector('#timer')
const status = document.querySelector('#status')

const interval = setInterval(function () {
  display.textContent = count
  if (count === 0) {
    clearInterval(interval)
    status.textContent = "Time's Up!"
  }
  count--
}, 1000)
```

---

**Task 14:** Save user name + theme to localStorage. Restore on page refresh.

**HTML:**

```html
<head>
  <style>
    body.dark {
      background: #111;
      color: #fff;
    }
    body.light {
      background: #fff;
      color: #111;
    }
  </style>
</head>
<body>
  <p id="greeting">Hello!</p>
  <input type="text" id="nameInput" placeholder="Enter your name" />
  <button id="saveBtn">Save</button>
  <button id="toggleTheme">Toggle Theme</button>
</body>
```

**JS:**

```js
// Save
document.querySelector('#saveBtn').addEventListener('click', function () {
  const name = document.querySelector('#nameInput').value
  localStorage.setItem('prefs', JSON.stringify({ name, theme: 'light' }))
  document.querySelector('#greeting').textContent = 'Saved! Hi, ' + name
})

// Load on startup
function loadPreferences() {
  const raw = localStorage.getItem('prefs')
  if (!raw) return
  const prefs = JSON.parse(raw)
  document.querySelector('#greeting').textContent = 'Welcome back, ' + prefs.name + '!'
  document.body.classList.add(prefs.theme || 'light')
}

// Toggle theme and save preference
document.querySelector('#toggleTheme').addEventListener('click', function () {
  document.body.classList.toggle('dark')
  document.body.classList.toggle('light')
  const theme = document.body.classList.contains('dark') ? 'dark' : 'light'
  const raw = localStorage.getItem('prefs')
  const prefs = raw ? JSON.parse(raw) : {}
  prefs.theme = theme
  localStorage.setItem('prefs', JSON.stringify(prefs))
})

loadPreferences()
```

---

**Task 15:** Real-time search filter — show only matching user cards as you type.

**HTML:**

```html
<body>
  <input type="text" id="searchInput" placeholder="Search users..." />
  <div id="cards"></div>
</body>
```

**JS:**

```js
const users = [
  { name: 'Harsh', city: 'Bhopal' },
  { name: 'Akash', city: 'Delhi' },
  { name: 'Sumit', city: 'Mumbai' },
  { name: 'Anita', city: 'Pune' },
  { name: 'Arun', city: 'Chennai' },
]

function showUsers(arr) {
  const container = document.querySelector('#cards')
  container.innerHTML = '' // Clear previous cards

  if (arr.length === 0) {
    container.textContent = 'No users found.'
    return
  }

  arr.forEach(function (user) {
    const card = document.createElement('div')
    card.textContent = user.name + ' — ' + user.city
    card.style.padding = '8px'
    card.style.border = '1px solid #ccc'
    card.style.margin = '4px 0'
    container.appendChild(card)
  })
}

document.querySelector('#searchInput').addEventListener('input', function () {
  const query = this.value.trim().toLowerCase()
  const filtered = users.filter(function (u) {
    return u.name.toLowerCase().startsWith(query)
  })
  showUsers(filtered)
})

showUsers(users) // Show all on initial load
```

---

## Quick Reference Cheatsheet

```js
// ── SELECTING ────────────────────────────────────────
document.querySelector('h1') // First matching element
document.querySelectorAll('.card') // All matches → NodeList
document.getElementById('myId') // By ID (no # needed)
document.getElementsByClassName('item') // By class → HTMLCollection

// ── TEXT & HTML ──────────────────────────────────────
el.textContent = 'Hello' // Set plain text (recommended)
el.innerHTML = '<b>Hello</b>' // Set HTML markup
el.textContent // Read plain text

// ── ATTRIBUTES ───────────────────────────────────────
el.getAttribute('href') // Read attribute value
el.setAttribute('href', 'https://...') // Write/update attribute
el.removeAttribute('disabled') // Remove attribute entirely
el.href = 'https://...' // Shorthand for standard attrs

// ── CLASSES ──────────────────────────────────────────
el.classList.add('active') // Add class
el.classList.remove('active') // Remove class
el.classList.toggle('active') // Add if absent, remove if present
el.classList.contains('active') // true or false

// ── CREATING & INSERTING ─────────────────────────────
const el = document.createElement('div') // Create element (in memory)
parent.appendChild(el) // Add at END of parent
parent.prepend(el) // Add at START of parent
parent.insertBefore(newEl, referenceEl) // Insert before a specific child
el.remove() // Remove element from DOM

// ── EVENTS ───────────────────────────────────────────
el.addEventListener('click', fn) // Attach listener
el.removeEventListener('click', fn) // Remove (must be named fn)
evt.preventDefault() // Stop default browser action
evt.stopPropagation() // Stop event bubbling
evt.target // Element that triggered event
evt.key // Key pressed (keydown/keyup)
evt.clientX / evt.clientY // Mouse coordinates

// ── TIMERS ───────────────────────────────────────────
const id = setTimeout(fn, 2000) // Run once after 2 seconds
clearTimeout(id) // Cancel pending timeout
const id = setInterval(fn, 1000) // Run every 1 second
clearInterval(id) // Stop interval

// ── STORAGE ──────────────────────────────────────────
localStorage.setItem('key', 'value') // Save string
localStorage.getItem('key') // Read string (null if missing)
localStorage.removeItem('key') // Delete one key
localStorage.clear() // Delete everything
JSON.stringify(obj) // Object/Array → String (for storage)
JSON.parse(str) // String → Object/Array (from storage)

// Session storage — same API, clears on tab close
sessionStorage.setItem('key', 'value')
sessionStorage.getItem('key')
```

---

_Notes compiled from Sheriyan's Coding School — JS Become Developer Part 2_
_Next: Part 3 — Asynchronous JavaScript, Promises, Fetch API_
