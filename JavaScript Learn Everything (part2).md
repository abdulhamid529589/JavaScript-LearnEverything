# JavaScript — Become a Developer

### Comprehensive Course Notes | Part 2 of 4

---

## 📑 Table of Contents

1. [DOM — Document Object Model](#1-dom--document-object-model)
   - 1.1 [What is the DOM?](#11-what-is-the-dom)
   - 1.2 [Selecting Elements](#12-selecting-elements)
   - 1.3 [Manipulating Text Content](#13-manipulating-text-content)
   - 1.4 [Attribute Manipulation](#14-attribute-manipulation)
   - 1.5 [Dynamic DOM Manipulation](#15-dynamic-dom-manipulation)
   - 1.6 [Style & Class Manipulation](#16-style--class-manipulation)
2. [Events & Event Handling](#2-events--event-handling)
   - 2.1 [What are Events?](#21-what-are-events)
   - 2.2 [addEventListener](#22-addeventlistener)
   - 2.3 [Common Events](#23-common-events)
   - 2.4 [Event Object](#24-event-object)
   - 2.5 [Event Bubbling](#25-event-bubbling)
   - 2.6 [Event Capturing](#26-event-capturing)
   - 2.7 [Event Delegation](#27-event-delegation)
3. [Forms & Form Validation](#3-forms--form-validation)
   - 3.1 [Reading Form Values](#31-reading-form-values)
   - 3.2 [Preventing Default Submission](#32-preventing-default-submission)
   - 3.3 [Inline HTML Validation](#33-inline-html-validation)
   - 3.4 [JavaScript-Based Validation](#34-javascript-based-validation)
   - 3.5 [Regex Validation](#35-regex-validation)
4. [Timers & Intervals](#4-timers--intervals)
   - 4.1 [setTimeout](#41-settimeout)
   - 4.2 [setInterval](#42-setinterval)
   - 4.3 [clearTimeout & clearInterval](#43-cleartimeout--clearinterval)
5. [Web Storage & Cookies](#5-web-storage--cookies)
   - 5.1 [localStorage](#51-localstorage)
   - 5.2 [sessionStorage](#52-sessionstorage)
   - 5.3 [Cookies](#53-cookies)
   - 5.4 [Storing Arrays & Objects](#54-storing-arrays--objects)
6. [Projects Built](#6-projects-built)
   - 6.1 [Real-Time Search Filter](#61-real-time-search-filter)
   - 6.2 [Notes / Call App with localStorage](#62-notes--call-app-with-localstorage)
7. [Key Mindset & Developer Tips](#7-key-mindset--developer-tips)
8. [Interview Questions & Answers](#8-interview-questions--answers)

---

## 1. DOM — Document Object Model

### 1.1 What is the DOM?

**Full form:** Document Object Model

The DOM is a **tree-like structure** that represents your entire HTML page. Every element — heading, image, list item, div — is a **node** in this tree.

```
html
 ├── head
 └── body
      ├── div
      │    ├── h1
      │    └── p
      └── ul
           ├── li
           └── li
```

**Types of Nodes:**
| Node Type | Example |
|---|---|
| Element Node | `<h1>`, `<div>`, `<p>` — actual HTML tags |
| Text Node | Text content inside an element |
| Comment Node | `<!-- comment -->` |

**Key concept — DOM Manipulation:**

> The topic isn't just "DOM" — it's **DOM Manipulation**: making changes to what the user sees on screen using JavaScript.

**Practical examples of DOM manipulation:**

- "Your download will start in 10 seconds" appearing after clicking a button
- A banner disappearing when you click the close button
- A loading spinner appearing on button click
- Parallax scroll effects where elements move at different speeds

**Shortcut mental model (for beginners):**

> `DOM ≈ Body` — Everything you write inside the `<body>` tag is part of the DOM.

---

### 1.2 Selecting Elements

You must **select** an element before you can change it. Four main methods:

#### `document.querySelector()` — ⭐ Most Used

Selects the **first matching** element.

```js
// Select by tag
const h1 = document.querySelector('h1')

// Select by class
const card = document.querySelector('.card')

// Select by ID
const title = document.querySelector('#heading')
```

> **Note:** When selecting by ID, you need the `#` prefix. When selecting by class, use `.`

#### `document.querySelectorAll()` — ⭐ Most Used

Selects **all matching** elements. Returns a **NodeList** (looks like an array, but isn't one).

```js
const allLi = document.querySelectorAll('li')
// Returns NodeList [li, li, li, ...]

// Loop through with forEach
allLi.forEach(function (item) {
  console.log(item.textContent)
})
```

#### `document.getElementById()` — Legacy

Selects by ID only. **No `#` prefix needed.**

```js
const el = document.getElementById('heading') // NOT #heading
```

#### `document.getElementsByClassName()` — Legacy

Returns an **HTMLCollection** (not an array, not a NodeList).

```js
const items = document.getElementsByClassName('card')
// items[0], items[1], etc.
```

**When to use what:**
| Method | Modern/Legacy | Selects By |
|---|---|---|
| `querySelector` | ✅ Modern | Tag, class, ID, attribute |
| `querySelectorAll` | ✅ Modern | Tag, class, ID, attribute (all matches) |
| `getElementById` | Legacy | ID only |
| `getElementsByClassName` | Legacy | Class only |

**Inspecting a selected element:**

```js
const h1 = document.querySelector('h1')

console.log(h1) // May show as a tag (can't expand)
console.dir(h1) // Always shows as expandable object ✅
```

---

### 1.3 Manipulating Text Content

Three ways to read or change text inside an element:

#### `textContent` — ⭐ Recommended

Fast. Changes/reads all text, including hidden elements.

```js
const h1 = document.querySelector('h1')
h1.textContent = 'Hello, Mohammad Abdul!'
```

#### `innerText`

Similar to `textContent` but only reads **visible** text. Slightly slower.

```js
h1.innerText = 'Hello, World!'
```

#### `innerHTML`

Parses and renders **HTML tags** inside the element.

```js
h1.innerHTML = '<i>Hello</i>' // renders as italic text
h1.textContent = '<i>Hello</i>' // renders literally as: <i>Hello</i>
```

**Comparison Table:**
| Property | Parses HTML? | Includes Hidden? | Speed |
|---|---|---|---|
| `textContent` | ❌ | ✅ | Fastest |
| `innerText` | ❌ | ❌ | Slower |
| `innerHTML` | ✅ | ✅ | Medium |

> **Rule of thumb:** Use `textContent` for plain text. Use `innerHTML` only when you need to insert actual HTML markup.

---

### 1.4 Attribute Manipulation

**What is an attribute?** Everything written inside a tag besides the tag name itself:

- `src` in `<img src="...">`
- `href` in `<a href="...">`
- `class`, `id`, `lang`, `charset`, etc.

#### `getAttribute(name)` — Read an attribute

```js
const a = document.querySelector('a')
const url = a.getAttribute('href')
console.log(url) // "https://google.com"
```

#### `setAttribute(name, value)` — Set/Update an attribute

```js
a.setAttribute('href', 'https://google.com')

// Also works for images
const img = document.querySelector('img')
img.setAttribute('src', 'https://example.com/photo.jpg')
```

#### `removeAttribute(name)` — Remove an attribute

```js
const btn = document.querySelector('button')
btn.removeAttribute('disabled') // enables the button
```

#### Direct property access (shorthand)

```js
// These are equivalent:
a.setAttribute('href', 'https://google.com')
a.href = 'https://google.com' // ← direct property
```

---

### 1.5 Dynamic DOM Manipulation

Creating, adding, and removing elements with JavaScript — even if they don't exist in HTML.

#### `document.createElement(tag)` — Create a new element

```js
const newH1 = document.createElement('h1')
newH1.textContent = 'I was created by JS!'
```

> The element exists in memory but is NOT on screen yet.

#### `parent.append(child)` — Add at the END

```js
document.body.append(newH1)
// OR
const div = document.querySelector('div')
div.append(newH1)
```

#### `parent.prepend(child)` — Add at the BEGINNING

```js
div.prepend(newH1)
```

#### `element.remove()` — Remove from DOM

```js
const h1 = document.querySelector('h1')
h1.remove() // gone from the page
```

#### `parent.appendChild(child)` — Legacy append

```js
document.body.appendChild(newH1)
```

**Summary:**
| Method | What it does |
|---|---|
| `createElement('tag')` | Creates element in memory |
| `append(el)` | Adds at end of parent |
| `prepend(el)` | Adds at start of parent |
| `remove()` | Removes element from DOM |
| `appendChild(el)` | Adds at end (legacy) |
| `removeChild(el)` | Removes specific child (legacy) |

---

### 1.6 Style & Class Manipulation

#### Direct style change via `.style`

```js
const h1 = document.querySelector('h1')
h1.style.color = 'red'
h1.style.backgroundColor = 'yellow' // camelCase!
h1.style.fontSize = '24px'
h1.style.fontFamily = 'Arial'
h1.style.textTransform = 'capitalize'
```

> **Camel case rule:** CSS `background-color` → JS `backgroundColor`

#### ⭐ Preferred: Class manipulation via `.classList`

Define the style in CSS, then toggle the class with JS:

```css
/* CSS */
.highlight {
  color: red;
  background-color: yellow;
}
```

```js
const h1 = document.querySelector('h1')

h1.classList.add('highlight') // Add class
h1.classList.remove('highlight') // Remove class
h1.classList.toggle('highlight') // Toggle: adds if absent, removes if present
h1.classList.contains('highlight') // Returns true/false
```

**Why `.classList` is preferred over `.style`:**

- One class change can update dozens of CSS properties at once
- Cleaner separation of concerns (CSS stays in CSS)
- Easier to manage themes and states

---

## 2. Events & Event Handling

### 2.1 What are Events?

An **event** is any action that happens in the browser:

- Click → `click`
- Double click → `dblclick`
- Right click → `contextmenu`
- Mouse move → `mousemove`
- Mouse hover → `mouseover`
- Key press → `keydown`, `keyup`
- Typing in input → `input`
- Form submit → `submit`
- Value change in select/input → `change`

**Event Listener:** Code you write that _listens_ for an event and _reacts_ to it (runs a function when the event fires).

---

### 2.2 addEventListener

**Syntax:**

```js
element.addEventListener('eventName', function (details) {
  // code to run when event fires
})
```

**Basic example:**

```js
const p = document.querySelector('p')

p.addEventListener('click', function () {
  p.style.color = 'green'
})
```

**Double click:**

```js
p.addEventListener('dblclick', function () {
  p.style.color = 'yellow'
})
```

**Removing an event listener:**

```js
// Must use a named function (not anonymous)
function handleClick() {
  p.style.color = 'red'
}

p.addEventListener('click', handleClick)
p.removeEventListener('click', handleClick) // removes it
```

---

### 2.3 Common Events

#### `click`

```js
btn.addEventListener('click', function () {
  console.log('Button clicked!')
})
```

#### `input` — fires on every keystroke/change

```js
const inp = document.querySelector('input')

inp.addEventListener('input', function (evt) {
  console.log(evt.data) // The character just typed
  console.log(inp.value) // Full current value
  console.log(inp.value.length) // Character count
})
```

> `evt.data` is `null` on backspace (deletion).

#### `change` — fires when value is committed (e.g., select dropdown)

```js
const select = document.querySelector('select')

select.addEventListener('change', function (details) {
  console.log(details.target.value) // selected option's value
})
```

#### `mouseover` and `mouseout`

```js
const box = document.querySelector('#box')

box.addEventListener('mouseover', function () {
  box.style.backgroundColor = 'yellow' // hover
})

box.addEventListener('mouseout', function () {
  box.style.backgroundColor = 'red' // back to normal
})
```

#### `mousemove` — track cursor position

```js
window.addEventListener('mousemove', function (details) {
  const x = details.clientX // horizontal position
  const y = details.clientY // vertical position
  console.log(x, y)
})
```

**Move an element with the mouse:**

```js
const box = document.querySelector('#box')
box.style.position = 'absolute'

window.addEventListener('mousemove', function (details) {
  box.style.left = details.clientX + 'px'
  box.style.top = details.clientY + 'px'
})
```

Add a smooth delay with CSS:

```css
#box {
  transition: all 0.2s ease;
}
```

#### `keydown` — detect keyboard input anywhere on page

```js
window.addEventListener('keydown', function (details) {
  console.log(details.key) // "a", "Enter", "Space", etc.
  h1.textContent = details.key
})
```

> `Space` key has `details.key === ' '` (blank string). Handle it:

```js
if (details.key === ' ') {
  h1.textContent = 'SPC'
} else {
  h1.textContent = details.key
}
```

---

### 2.4 Event Object

The **event object** (commonly called `e`, `evt`, or `details`) is automatically passed to your callback function. It contains everything about the event.

```js
element.addEventListener('click', function (evt) {
  console.log(evt.type) // "click"
  console.log(evt.target) // the element that was clicked
  evt.preventDefault() // stop default browser behavior
})
```

Key properties:
| Property/Method | Description |
|---|---|
| `evt.type` | Type of event (`"click"`, `"input"`, etc.) |
| `evt.target` | The exact element where the event occurred |
| `evt.clientX`, `evt.clientY` | Mouse position |
| `evt.key` | Key pressed (for keyboard events) |
| `evt.data` | Character typed (for `input` events) |
| `evt.preventDefault()` | Prevents default browser behavior |

---

### 2.5 Event Bubbling

When an event fires on an element, it **bubbles up** through all ancestor elements. If a parent has a listener for the same event, it will also fire.

```
Button clicked
  → Button's listener runs
  → Parent div's listener runs (bubbles up)
  → Grandparent's listener runs
  → ... up to <html>
```

**Example:**

```html
<div id="A">
  <!-- listener: logs "A clicked" -->
  <div id="B">
    <!-- listener: logs "B clicked" -->
    <div id="C">
      <!-- listener: logs "C clicked" -->
      <button>Click</button>
      <!-- listener: logs "Button clicked" -->
    </div>
  </div>
</div>
```

```js
// When button is clicked, output will be:
// "Button clicked"
// "C clicked"
// "B clicked"
// "A clicked"
```

> Bubbling happens **even if** each element has its own listener. All of them fire in bottom-up order.

---

### 2.6 Event Capturing

The **reverse** of bubbling. Events flow **top-down** before bubbling bottom-up.

**Phases of an event:**

1. **Capture Phase** — event travels from `window` → down to target (top-to-bottom)
2. **Bubble Phase** — event travels from target → back up to `window` (bottom-to-top)

By default, listeners run in the **bubble phase**. To run in capture phase, pass `true` as the third argument:

```js
element.addEventListener('click', handler, true) // capture phase
element.addEventListener('click', handler) // bubble phase (default)
```

**Example with mixed phases:**

```js
A.addEventListener('click', () => console.log('A'), true) // capture
B.addEventListener('click', () => console.log('B')) // bubble
C.addEventListener('click', () => console.log('C'), true) // capture
btn.addEventListener('click', () => console.log('btn')) // bubble
```

Click the button → output: `A` → `C` → `btn` → `B`

> **Capture runs first** (A → C), then **bubble runs** (btn → B). A is skipped in bubble because it has only a capture listener.

---

### 2.7 Event Delegation

Instead of attaching listeners to every child, attach **one listener to the parent**. Events bubble up from children to parent.

**Problem without delegation:**

```js
// Bad: 5 listeners for 5 items
li1.addEventListener('click', handler)
li2.addEventListener('click', handler)
// ... etc
```

**Solution with delegation:**

```js
const ul = document.querySelector('ul')

ul.addEventListener('click', function (details) {
  // details.target = the exact <li> that was clicked
  details.target.classList.toggle('done')
})
```

**Practical example — strike-through to-do list:**

```js
const ul = document.querySelector('ul')

ul.addEventListener('click', function (details) {
  details.target.style.textDecoration = 'line-through'
  // OR use classList:
  details.target.classList.toggle('line-through')
})
```

---

## 3. Forms & Form Validation

### 3.1 Reading Form Values

```html
<form>
  <input type="text" id="name" placeholder="Name" />
  <input type="email" id="email" placeholder="Email" />
  <select id="gender">
    <option value="male">Male</option>
    <option value="female">Female</option>
  </select>
  <textarea id="bio" placeholder="About you"></textarea>
</form>
```

```js
// Text inputs & textarea
const name = document.querySelector('#name').value
const email = document.querySelector('#email').value
const bio = document.querySelector('#bio').value

// Select dropdown
const select = document.querySelector('select')
select.addEventListener('change', function (details) {
  console.log(details.target.value) // selected value
})
```

> **Key distinction:** Use `.value` for inputs, selects, and textareas. Use `.textContent` for divs, paragraphs, headings.

---

### 3.2 Preventing Default Submission

By default, submitting a form **reloads the page**, wiping all JS changes.

```js
const form = document.querySelector('form')

form.addEventListener('submit', function (details) {
  details.preventDefault() // ← stops the page reload

  // Now safely read values
  const name = document.querySelector('#name').value
  console.log(name)
})
```

---

### 3.3 Inline HTML Validation

These attributes work without any JavaScript:

```html
<input type="text" required minlength="3" maxlength="20" />
<input type="email" required />
<input type="text" pattern="[a-zA-Z0-9]{3,20}" />
```

| Attribute         | Effect                              |
| ----------------- | ----------------------------------- |
| `required`        | Field cannot be empty               |
| `minlength="n"`   | Minimum character count             |
| `maxlength="n"`   | Maximum character count (hard stop) |
| `pattern="regex"` | Must match the regex pattern        |

> **Warning:** These can be bypassed by users via browser dev tools. Always add JS validation too.

---

### 3.4 JavaScript-Based Validation

```js
const form = document.querySelector('form')
const nameInput = document.querySelector('#name')
const errorMsg = document.querySelector('#error')

form.addEventListener('submit', function (details) {
  details.preventDefault()

  const nameValue = nameInput.value.trim() // .trim() removes spaces

  if (nameValue.length <= 2) {
    // Show error
    errorMsg.textContent = 'Name must be more than 2 characters'
    errorMsg.style.display = 'initial'
  } else {
    // Hide error, proceed
    errorMsg.style.display = 'none'
  }
})
```

**Showing/hiding error messages on the fly:**

```js
// Validate as user types (real-time feedback)
nameInput.addEventListener('input', function () {
  if (nameInput.value.trim().length <= 2) {
    errorMsg.style.display = 'block'
  } else {
    errorMsg.style.display = 'none'
  }
})
```

---

### 3.5 Regex Validation

**Regex** (Regular Expressions) define a pattern that input must match.

**How to use with `.test()`:**

```js
const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

const emailValid = emailRegex.test('user@example.com') // true
const passValid = passwordRegex.test('Weak123') // false (missing special char)
```

**Full email + password validator:**

```js
const form = document.querySelector('form')
const emailInput = document.querySelector('#email')
const passInput = document.querySelector('#password')

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/

form.addEventListener('submit', function (e) {
  e.preventDefault()

  // Reset errors
  document.querySelector('#emailError').textContent = ''
  document.querySelector('#passError').textContent = ''

  let isValid = true

  if (!emailRegex.test(emailInput.value)) {
    document.querySelector('#emailError').textContent = 'Email is incorrect'
    document.querySelector('#emailError').style.display = 'initial'
    isValid = false
  }

  if (!passRegex.test(passInput.value)) {
    document.querySelector('#passError').textContent = 'Password is incorrect'
    document.querySelector('#passError').style.display = 'initial'
    isValid = false
  }

  if (isValid) {
    document.querySelector('#result').textContent = 'Everything is correct!'
  }
})
```

**Password regex requirements (example):**

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (`@$!%*?&`)

> **Pro tip:** Don't memorize regex — use ChatGPT or Google. Search: _"give me a regex for valid email"_

---

## 4. Timers & Intervals

### 4.1 setTimeout

Run code **once** after a delay.

```js
setTimeout(function () {
  console.log('Hello after 5 seconds')
}, 5000) // 5000 milliseconds = 5 seconds
```

> 1 second = 1000 milliseconds

**Store it in a variable to cancel:**

```js
const tm = setTimeout(function () {
  console.log('Hey')
}, 3000)

clearTimeout(tm) // cancels it — 'Hey' never prints
```

---

### 4.2 setInterval

Run code **repeatedly** at a fixed interval.

```js
setInterval(function () {
  console.log('Hello every 2 seconds')
}, 2000)
```

**Countdown from 10 to 0:**

```js
let count = 10

const interval = setInterval(function () {
  if (count >= 0) {
    console.log(count)
    count--
  } else {
    clearInterval(interval) // stop when done
  }
}, 1000)
```

---

### 4.3 clearTimeout & clearInterval

```js
// clearTimeout — cancel a pending timeout
const tm = setTimeout(() => console.log('bye'), 5000)
clearTimeout(tm) // stops it

// clearInterval — stop a repeating interval
const intv = setInterval(() => console.log('tick'), 1000)
clearInterval(intv) // stops it
```

**When to use which:**
| | `setTimeout` | `setInterval` |
|---|---|---|
| Runs | Once | Repeatedly |
| Use case | Alert after delay, auto-hide banner | Countdown, live clock, progress bar |

**Download progress bar example:**

```js
const seconds = 5
const progressBar = document.querySelector('.progress')
const statusText = document.querySelector('h2')
let counter = 0

const intv = setInterval(
  function () {
    if (counter <= 100) {
      progressBar.style.width = counter + '%'
      document.querySelector('.percent').textContent = counter + '%'
      counter++
    } else {
      clearInterval(intv)
      statusText.textContent = 'Downloaded!'
    }
  },
  (seconds * 1000) / 100,
)
```

---

## 5. Web Storage & Cookies

### 5.1 localStorage

**Persistent** browser storage. Data survives tab close, browser restart — until you manually clear it.

```js
// Save (create or update)
localStorage.setItem('name', 'Mohammad Abdul')

// Read
const val = localStorage.getItem('name') // "Mohammad Abdul"

// Update (same as setItem — overwrites if key exists)
localStorage.setItem('name', 'Mohammad Abdulita')

// Delete one key
localStorage.removeItem('name')

// Delete everything
localStorage.clear()
```

---

### 5.2 sessionStorage

Same API as localStorage, but data is **cleared when the tab is closed**.

```js
sessionStorage.setItem('token', 'abc123')
const token = sessionStorage.getItem('token')
sessionStorage.removeItem('token')
sessionStorage.clear()
```

**Use cases:**

- Temporarily storing form data mid-flow
- Auth tokens for a single session
- Preserving UI state within one page visit

---

### 5.3 Cookies

Smaller storage (≈4KB vs 5MB for localStorage). Data sent to server automatically on every request.

```js
// Set a cookie
document.cookie = 'email=Mohammad Abdul@test.com'

// Set another cookie (additive — does NOT overwrite all cookies)
document.cookie = 'age=26'

// Read all cookies
console.log(document.cookie) // "email=Mohammad Abdul@test.com; age=26"
```

> Use the **EditThisCookie** browser extension to visually inspect/manage cookies.

**Key differences:**
| Feature | localStorage | sessionStorage | Cookies |
|---|---|---|---|
| Capacity | ~5 MB | ~5 MB | ~4 KB |
| Persists after tab close | ✅ | ❌ | ✅ |
| Sent to server | ❌ | ❌ | ✅ |
| Expiry | Never (manual) | Tab close | Configurable |

---

### 5.4 Storing Arrays & Objects

localStorage only stores **strings**. Use `JSON.stringify()` and `JSON.parse()`.

```js
const friends = ['Akash', 'Sumit', 'Amit']

// ❌ Wrong — stores "[object Object]"
localStorage.setItem('friends', friends)

// ✅ Correct — convert to JSON string first
localStorage.setItem('friends', JSON.stringify(friends))

// Reading back
const raw = localStorage.getItem('friends') // "[\"Akash\",\"Sumit\",\"Amit\"]"
const arr = JSON.parse(raw) // ["Akash", "Sumit", "Amit"] ← real array
```

**Updating an array in localStorage:**

```js
function saveToLocalStorage(newItem) {
  let existing = localStorage.getItem('tasks')

  let taskArray = existing ? JSON.parse(existing) : []
  taskArray.push(newItem)

  localStorage.setItem('tasks', JSON.stringify(taskArray))
}
```

---

## 6. Projects Built

### 6.1 Real-Time Search Filter

Filter a list of user cards as you type in a search box.

**Core logic:**

```js
const users = [
  { name: 'Akash', bio: 'Developer', picture: 'url...' },
  { name: 'Isha', bio: 'Designer', picture: 'url...' },
  // ...
]

const input = document.querySelector('#search')

function showUsers(arr) {
  const cardsDiv = document.querySelector('#cards')
  cardsDiv.innerHTML = '' // clear old cards first

  arr.forEach(function (user) {
    const card = document.createElement('div')
    card.className = 'card'
    card.textContent = user.name // simplified
    cardsDiv.append(card)
  })
}

input.addEventListener('input', function () {
  const query = input.value

  const filtered = users.filter(function (user) {
    return user.name.startsWith(query)
  })

  showUsers(filtered)
})

// Initial render
showUsers(users)
```

**Why `showUsers` accepts an array parameter:**
Passing an array makes the function reusable — you can call it with all users OR with a filtered subset, without duplicating code.

---

### 6.2 Notes / Call App with localStorage

A card-based app that saves data to localStorage so it persists on reload.

**Core patterns used:**

```js
// Save new card to localStorage
function saveToLocalStorage(newObj) {
  let existing = localStorage.getItem('tasks')
  let arr = existing ? JSON.parse(existing) : []
  arr.push(newObj)
  localStorage.setItem('tasks', JSON.stringify(arr))
}

// Load and render cards from localStorage
function showCards() {
  const raw = localStorage.getItem('tasks')
  if (!raw) return

  const tasks = JSON.parse(raw)
  const stack = document.querySelector('.stack')
  stack.innerHTML = '' // clear before re-render

  for (let i = 0; i < 3; i++) {
    // show only first 3
    if (!tasks[i]) break
    const card = document.createElement('div')
    card.className = 'card'
    // set Z-index, opacity, transform based on index
    card.style.zIndex = 3 - i
    card.style.transform = `translateY(${i * 10}px)`
    card.style.opacity = 1 - i * 0.2
    stack.append(card)
  }
}
```

**Theme persistence with localStorage:**

```js
function applyTheme(theme) {
  document.body.classList.remove('dark', 'light')
  document.body.classList.add(theme)
}

function setInitialTheme() {
  const saved = localStorage.getItem('theme')
  if (saved) {
    applyTheme(saved)
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }
}

// Toggle button
const btn = document.querySelector('#toggleTheme')
btn.addEventListener('click', function () {
  const isDark = document.body.classList.contains('dark')
  const newTheme = isDark ? 'light' : 'dark'
  applyTheme(newTheme)
  localStorage.setItem('theme', newTheme)
})

// Auto-sync when system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
  if (!localStorage.getItem('theme')) {
    setInitialTheme()
  }
})

setInitialTheme()
```

---

## 7. Key Mindset & Developer Tips

### You don't memorize code — you recognize patterns

> "You don't memorize the whole website's HTML/CSS. You just know the pieces and combine them. JavaScript works the same way."

### The real skill is figuring things out

1. **`console.dir(element)`** — Inspect an element's all properties to figure out what to change
2. **Google/ChatGPT** — Search how to do something when you don't know the exact syntax
3. **Build things** — Confidence comes from debugging real problems, not tutorials

### When to use AI tools (ChatGPT, etc.)

- You already understand the concept and just need boilerplate code → **use AI**
- You're learning something for the first time → **try it yourself first**
- You're stuck on an obscure property name or syntax → **search or ask AI**

No professional developer memorizes everything. They know _what_ to search for.

### The Google/ChatGPT workflow

```
"How do I check if a class exists on an element in JS?"
→ classList.contains()

"How do I stop form from submitting?"
→ event.preventDefault()

"Regex for valid email in JavaScript"
→ Copy, paste, adapt
```

### Consistency beats intensity

Working 6 hours a day for 6 days gives you more than working 36 hours in a panic. Progress compounds. You don't see it on day 3, you see it on day 7.

---

## 8. Interview Questions & Answers

### 📌 DOM Fundamentals

**Q1. What is the DOM?**

> The DOM (Document Object Model) is a tree-like structure that represents an HTML document in memory. Every HTML element becomes a node in this tree, allowing JavaScript to read and modify the page dynamically.

---

**Q2. What are the different types of nodes in the DOM tree?**

> - **Element Node:** An actual HTML tag (`<div>`, `<h1>`, etc.)
> - **Text Node:** The text content inside an element
> - **Comment Node:** HTML comments (`<!-- ... -->`)
>   Element nodes can have children; text nodes cannot.

---

**Q3. What is the difference between `querySelector` and `getElementById`?**

> - `getElementById` only selects by ID and does not require a `#` prefix
> - `querySelector` is multipurpose: it selects by ID (`#id`), class (`.class`), tag name, or attribute using CSS selector syntax
> - `querySelector` is the modern standard; `getElementById` is legacy

---

**Q4. What does `querySelectorAll` return? Is it an array?**

> It returns a **NodeList**, which looks like an array but is not. It supports `forEach` and index access (`[0]`, `[1]`), but does not have array methods like `map`, `filter`, or `reduce` by default. Use `Array.from(nodeList)` to convert it.

---

**Q5. What is the difference between `innerText`, `textContent`, and `innerHTML`?**

> - **`textContent`**: Fastest. Gets/sets plain text content, including hidden elements. Tags are treated as literal text.
> - **`innerText`**: Similar to `textContent` but only includes visible text. Slightly slower.
> - **`innerHTML`**: Parses and renders HTML tags. Use when you need to insert actual markup.

---

**Q6. What does `console.dir()` do vs `console.log()`?**

> - `console.log(el)` may show the element as an HTML tag string (non-expandable in some browsers)
> - `console.dir(el)` always shows the element as an expandable JavaScript object with all its properties — useful for discovering what you can manipulate

---

### 📌 Attribute Manipulation

**Q7. What is the difference between `setAttribute` and direct property access (e.g., `el.href`)?**

> Both achieve the same result in most cases. `setAttribute('href', url)` is explicit and works for any attribute. Direct property access (`el.href = url`) is shorter but only works for known DOM properties. `setAttribute` is more reliable for custom attributes.

---

**Q8. How do you disable a button using JavaScript?**

```js
// Disable
btn.setAttribute('disabled', '')
// or
btn.disabled = true

// Enable
btn.removeAttribute('disabled')
// or
btn.disabled = false
```

---

### 📌 DOM Manipulation

**Q9. How do you create a new element and add it to the DOM?**

```js
const div = document.createElement('div')
div.textContent = 'Hello!'
div.classList.add('card')
document.body.append(div) // or prepend, or insertBefore
```

---

**Q10. What is the difference between `append()` and `prepend()`?**

> - `append()` adds the element as the **last child** of the parent
> - `prepend()` adds the element as the **first child** of the parent

---

**Q11. What is the difference between `.style` property and `.classList` for styling?**

> - `.style.property` sets inline styles directly on the element — good for dynamic one-off changes
> - `.classList.add/remove/toggle` applies pre-defined CSS classes — preferred approach because it keeps styling in CSS, is more reusable, and a single class can apply many properties at once

---

### 📌 Events

**Q12. How do you add and remove an event listener?**

```js
function handler() {
  console.log('clicked')
}

el.addEventListener('click', handler)
el.removeEventListener('click', handler) // must use named function
```

> You cannot remove an anonymous function from an event listener. Always use a named function if you need to remove it later.

---

**Q13. What is the Event Object? What are its key properties?**

> The event object is automatically passed to the callback function. Key properties:
>
> - `e.target` — the element that triggered the event
> - `e.type` — event type string (e.g., `"click"`)
> - `e.key` — key pressed (keyboard events)
> - `e.data` — character typed (input event)
> - `e.clientX`, `e.clientY` — mouse coordinates
> - `e.preventDefault()` — stops default behavior

---

**Q14. What is `preventDefault()` used for?**

> It stops the browser's default behavior for an event. Most commonly used to:
>
> - Prevent a form from reloading the page on submit
> - Prevent a link from navigating away
> - Stop right-click context menu

---

**Q15. What is Event Bubbling?**

> When an event fires on an element, it also fires on all its ancestor elements moving up the DOM tree. This is called bubbling. It happens regardless of whether the child element has a listener — the event still propagates upward. All ancestor listeners for the same event type will also fire.

---

**Q16. What is Event Capturing? How is it different from bubbling?**

> Event capturing is the opposite of bubbling — the event flows **top-down** (from window → to the target element). It happens in Phase 1, before bubbling (Phase 2). To listen in the capture phase, pass `true` as the third argument to `addEventListener`:

```js
el.addEventListener('click', handler, true) // capture phase
```

> In practice, bubbling is used almost always; capturing is rare.

---

**Q17. What is Event Delegation and why is it useful?**

> Event Delegation means attaching a listener on a **parent element** instead of on each child. Because events bubble up, clicking a child triggers the parent's listener. `e.target` tells you exactly which child was clicked.

> Benefits:
>
> - Fewer event listeners → better performance
> - Works for dynamically added elements (no need to re-attach listeners)

```js
ul.addEventListener('click', function (e) {
  e.target.classList.toggle('done') // works on all li items
})
```

---

### 📌 Forms & Validation

**Q18. Why do we use `e.preventDefault()` in form submission?**

> When a form submits, the browser reloads the page by default, which erases all JavaScript state. `e.preventDefault()` stops the reload so you can validate and process the data with JavaScript first.

---

**Q19. What is the difference between `value` and `textContent`?**

> - `element.value` is used to get/set the current value of **form elements** (input, textarea, select)
> - `element.textContent` is used to get/set text content of **non-form elements** (div, p, h1, span)

---

**Q20. How does `.trim()` help in form validation?**

> `.trim()` removes leading and trailing whitespace from a string. Without it, a user could pass validation by entering only spaces. Example:

```js
const val = input.value.trim()
if (val === '') {
  // catches spaces-only input too
  showError('Field cannot be empty')
}
```

---

**Q21. How do you use regex for form validation in JavaScript?**

```js
const regex = /^[a-zA-Z0-9]+$/ // only letters and numbers
const isValid = regex.test(input.value) // returns true or false
```

> You generally don't write regex from scratch — copy from reliable sources or generate with ChatGPT, then test it.

---

**Q22. What HTML attributes can add basic validation without JavaScript?**

> - `required` — field must not be empty
> - `minlength`, `maxlength` — character limits
> - `type="email"` — basic email format check
> - `pattern="[regex]"` — custom pattern match
>   These are useful but can be bypassed via dev tools — always add JS validation for security.

---

### 📌 Timers & Intervals

**Q23. What is the difference between `setTimeout` and `setInterval`?**

> - `setTimeout(fn, ms)` — runs `fn` **once** after `ms` milliseconds
> - `setInterval(fn, ms)` — runs `fn` **repeatedly** every `ms` milliseconds

---

**Q24. How do you stop a `setInterval`?**

```js
const id = setInterval(myFn, 1000)
clearInterval(id) // stops it
```

---

**Q25. Why might you use `clearInterval` inside the interval callback?**

> To stop the interval when a condition is met — for example, stopping a countdown when it reaches zero, or stopping a progress bar at 100%.

```js
const id = setInterval(function () {
  if (count <= 0) {
    clearInterval(id)
  } else {
    count--
  }
}, 1000)
```

---

### 📌 Web Storage

**Q26. What is the difference between `localStorage`, `sessionStorage`, and cookies?**

> |                    | localStorage | sessionStorage | Cookies      |
> | ------------------ | ------------ | -------------- | ------------ |
> | Capacity           | ~5 MB        | ~5 MB          | ~4 KB        |
> | Survives tab close | ✅           | ❌             | ✅           |
> | Sent to server     | ❌           | ❌             | ✅           |
> | Expiry             | Manual       | Tab close      | Configurable |

---

**Q27. Why can't you store arrays/objects directly in localStorage?**

> localStorage only stores strings. If you store an array directly, it becomes `"[object Object]"`. Use `JSON.stringify()` before saving and `JSON.parse()` after reading.

```js
localStorage.setItem('list', JSON.stringify(arr))
const list = JSON.parse(localStorage.getItem('list'))
```

---

**Q28. How do you update an existing array in localStorage?**

```js
function addToLocalStorage(newItem) {
  const existing = localStorage.getItem('items')
  const arr = existing ? JSON.parse(existing) : []
  arr.push(newItem)
  localStorage.setItem('items', JSON.stringify(arr))
}
```

---

**Q29. What does `JSON.stringify()` do? What about `JSON.parse()`?**

> - `JSON.stringify(value)` converts a JavaScript value (array, object) into a JSON string
> - `JSON.parse(string)` converts a JSON string back into a JavaScript value
>   They are inverse operations, commonly used together with localStorage.

---

**Q30. When would you use `sessionStorage` instead of `localStorage`?**

> When you want data to be temporary and automatically cleared when the user closes the tab. Common use cases: temporary auth tokens, multi-step form progress within one session, one-time UI state.

---

### 📌 Practical/Scenario Questions

**Q31. How would you build a real-time search filter?**

> 1. Store all data in a JavaScript array
> 2. Listen for `input` event on the search field
> 3. Use `.filter()` on the array to find matches (e.g., `user.name.startsWith(query)`)
> 4. Call a `showUsers(filteredArr)` function that clears the DOM and re-renders matching cards

---

**Q32. How do you persist user preferences (like dark/light mode) across page reloads?**

> Save the preference in `localStorage` whenever it changes. On page load, read from `localStorage` and apply the saved theme. Fall back to the system preference (`prefers-color-scheme` media query) if nothing is saved.

---

**Q33. How do you implement a progress bar that fills over a set duration?**

> Use `setInterval` to increment a counter. Calculate the interval timing as `(totalSeconds * 1000) / 100` so 100 increments complete in the target duration. Clear the interval when the counter hits 100.

---

**Q34. What would you do if you forget the exact method to check whether an element has a class?**

> Search or ask ChatGPT: _"How to check if an element has a class in JavaScript?"_
> Answer: `element.classList.contains('className')` returns `true` or `false`.
> Good developers don't memorize everything — they know what to search for.

---

_End of Notes — JavaScript: Become a Developer (Part 2 of 4)_

_Course by: Mohammad Abdul Vandana Hamid | Sheryians Coding School_
