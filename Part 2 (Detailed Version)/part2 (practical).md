# JavaScript — Become a Developer | Part 2

**Course:** Sheriyan's Coding School — JavaScript Become Developer Series
**Instructor:** Mohammad Abdulvandana Hamid
**Part:** 2 of 4

---

## 📚 Table of Contents

```
SECTION 1  ─── DOM — Document Object Model
              ├── 1.1  What is the DOM?
              ├── 1.2  Types of Nodes
              └── 1.3  What is DOM Manipulation?

SECTION 2  ─── Selecting Elements
              ├── 2.1  Methods Overview Table
              ├── 2.2  querySelector
              ├── 2.3  querySelectorAll
              ├── 2.4  getElementById
              ├── 2.5  getElementsByClassName
              └── 2.6  Inspecting with console.dir

SECTION 3  ─── DOM Manipulation — Text, HTML & Attributes
              ├── 3.1  textContent vs innerText vs innerHTML
              ├── 3.2  getAttribute
              ├── 3.3  setAttribute
              ├── 3.4  removeAttribute
              └── 3.5  Direct Property Shorthand

SECTION 4  ─── Dynamic DOM Manipulation
              ├── 4.1  createElement
              ├── 4.2  appendChild & prepend
              ├── 4.3  insertBefore
              ├── 4.4  Complete Card Example
              └── 4.5  Removing Elements

SECTION 5  ─── Style Updates — CSS via JavaScript
              ├── 5.1  .style (Direct Inline)
              ├── 5.2  classList — add / remove / toggle / contains
              └── 5.3  Theme Toggle Example

SECTION 6  ─── Events & Event Handling
              ├── 6.1  What is an Event?
              ├── 6.2  addEventListener Syntax
              ├── 6.3  click Event
              ├── 6.4  input Event
              ├── 6.5  change Event
              ├── 6.6  mousemove Event
              ├── 6.7  keydown Event
              └── 6.8  removeEventListener

SECTION 7  ─── Event Object
              ├── 7.1  evt.target
              ├── 7.2  evt.type
              └── 7.3  evt.preventDefault()

SECTION 8  ─── Event Bubbling & Capturing
              ├── 8.1  Event Bubbling
              ├── 8.2  stopPropagation
              └── 8.3  Event Capturing (Phase 1)

SECTION 9  ─── Event Delegation
              ├── 9.1  Without Delegation (Bad)
              └── 9.2  With Delegation (Good)

SECTION 10 ─── Forms & Form Validation
              ├── 10.1 Reading Form Values
              ├── 10.2 HTML Inline Validation
              ├── 10.3 JavaScript Validation
              ├── 10.4 Regex Validation
              └── 10.5 Radio Button Value

SECTION 11 ─── Timers & Intervals
              ├── 11.1 setTimeout
              ├── 11.2 clearTimeout
              ├── 11.3 setInterval
              ├── 11.4 clearInterval
              ├── 11.5 Countdown Timer
              └── 11.6 Download Progress Bar

SECTION 12 ─── Local Storage, Session Storage & Cookies
              ├── 12.1 Comparison Table
              ├── 12.2 localStorage CRUD
              ├── 12.3 Arrays & Objects in localStorage
              ├── 12.4 sessionStorage
              ├── 12.5 Cookies
              └── 12.6 Theme with localStorage

SECTION 13 ─── Interview Questions & Answers
              ├── 13.1 DOM & Selection      (Q1–Q8)
              ├── 13.2 Events               (Q9–Q17)
              ├── 13.3 Storage              (Q18–Q22)
              ├── 13.4 Timers               (Q23–Q26)
              └── 13.5 Mixed / Tricky       (Q27–Q35)

SECTION 14 ─── Practice Tasks with Answers
              ├── Level 1 — Basic           (Task 1–5)
              ├── Level 2 — Intermediate    (Task 6–10)
              └── Level 3 — Advanced        (Task 11–15)

SECTION 15 ─── Quick Reference Cheatsheet
```

---

## SECTION 1 — DOM: Document Object Model

---

### 1.1 What is the DOM?

> 📝 **Description:**
> When a browser loads an HTML file, it doesn't just display it — it **parses** the file and builds an in-memory tree structure called the **Document Object Model (DOM)**. This tree is a live, object-based representation of every element, text, and comment in your HTML. JavaScript talks to this tree (not to the raw HTML file) to read and change what appears on screen.
> Think of the DOM as the "control panel" of your web page — everything visible can be controlled through it.

```
html
├── head
│   └── title → "My Page"
└── body
    ├── div
    │   ├── h1 (Element Node) → "Hello"  (Text Node)
    │   └── p  (Element Node) → "World"  (Text Node)
    └── <!-- comment -->       (Comment Node)
```

> 💡 **Key Rule:** `document` is the entry point to the entire DOM tree. Every selection starts with `document.something`.

---

### 1.2 Types of Nodes

> 📝 **Description:**
> In the DOM tree, every individual piece has a "type". The three you will encounter most are Element Nodes (actual HTML tags), Text Nodes (the text inside tags), and Comment Nodes (HTML comments). Understanding node types matters when you start traversing or building tree structures programmatically.

| Node Type        | Description                   | Example                      |
| ---------------- | ----------------------------- | ---------------------------- |
| **Element Node** | An actual HTML tag            | `<div>`, `<h1>`, `<p>`       |
| **Text Node**    | The text content inside a tag | `"Hello World"`              |
| **Comment Node** | HTML comments                 | `<!-- this is a comment -->` |

> ⚠️ **Common Confusion:** A `<p>` tag and the text inside it are TWO separate nodes. The `<p>` is an Element Node; `"Hello"` inside it is a Text Node that is a _child_ of that Element Node.

---

### 1.3 What is DOM Manipulation?

> 📝 **Description:**
> DOM Manipulation is the act of **reading or changing** the DOM tree using JavaScript. Since the DOM is live and connected to what the browser renders, any change you make instantly reflects on the screen without reloading the page. This is the foundation of every interactive web application.

**Real-world examples:**

- Clicking "Download Now" → a progress bar animates to 100%
- Clicking a close (✕) button → a modal disappears
- Typing in a search box → results filter in real time
- Clicking a theme button → the entire page switches dark mode

---

## SECTION 2 — Selecting Elements

> 📝 **Description:**
> Before you can manipulate any element, you must first **grab a reference** to it in JavaScript. Think of it like declaring a variable that points to a specific DOM node. Once you have that reference, you can read or change everything about it — its text, styles, attributes, children, and more. There are four selection methods; in modern code only the first two are used.

---

### 2.1 Methods Overview Table

| Method                                  | Input                 | Returns                | Era       |
| --------------------------------------- | --------------------- | ---------------------- | --------- |
| `document.querySelector(selector)`      | Any CSS selector      | First match or `null`  | Modern ✅ |
| `document.querySelectorAll(selector)`   | Any CSS selector      | NodeList (all matches) | Modern ✅ |
| `document.getElementById(id)`           | ID string (no `#`)    | Element or `null`      | Legacy    |
| `document.getElementsByClassName(name)` | Class string (no `.`) | HTMLCollection (live)  | Legacy    |

---

### 2.2 `querySelector` — Select the First Match

> 📝 **Description:**
> Accepts any CSS selector string — tag, class, ID, attribute, combinator. Always returns the **first** match only. If nothing is found, returns `null` (not an error). This is the most versatile and commonly used selection method in modern JavaScript.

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
const heading = document.querySelector('h1') // by tag
const card = document.querySelector('.card') // by class
const btn = document.querySelector('#myBtn') // by ID
const listItem = document.querySelector('ul li') // nested selector

console.log(heading) // <h1>Hey, how are you?</h1>
console.log(card) // <div class="card">I am a card</div>
console.log(btn) // <button id="myBtn">Click Me</button>
console.log(listItem) // <li>Apple</li>  ← first li only
```

> 💡 **Note:** Even if 10 `<h1>` tags exist, `querySelector('h1')` only returns the first. Use `querySelectorAll` to get all of them.

---

### 2.3 `querySelectorAll` — Select All Matches

> 📝 **Description:**
> Returns all matching elements as a **NodeList** — an array-like object. You can access elements by index and call `.forEach()` on it, but it is NOT a true array so `.map()`, `.filter()`, `.reduce()` won't work directly. Convert with `Array.from(nodeList)` when you need full array methods.

**HTML:**

```html
<body>
  <button class="buy-now">Buy Now</button>
  <button class="add-cart">Add to Cart</button>
  <button class="buy-now">Buy Now</button>
  <button class="buy-now">Buy Now</button>
</body>
```

**JS:**

```js
const allButtons = document.querySelectorAll('button') // NodeList of 4
const buyNowButtons = document.querySelectorAll('.buy-now') // NodeList of 3

console.log(buyNowButtons.length) // 3

// .forEach() works directly on NodeList
buyNowButtons.forEach(function (btn) {
  console.log(btn.textContent) // "Buy Now" × 3
})

// Need .map() or .filter()? Convert first:
const btnArray = Array.from(allButtons)
const buyNow = btnArray.filter((b) => b.className === 'buy-now')
```

> ⚠️ **Common Error:** `querySelectorAll(...).map(...)` → "is not a function". Always `Array.from()` first.

---

### 2.4 `getElementById` — Legacy Method

> 📝 **Description:**
> The original way to select by ID before `querySelector` existed. Key difference: **no `#` prefix** — just the raw ID string. Marginally faster than `querySelector` in some engines, but far less flexible. You'll see it in older codebases and interviews.

**HTML:**

```html
<body>
  <h1 id="mainTitle">Hello World</h1>
</body>
```

**JS:**

```js
// NO # symbol — just the plain ID name
const el = document.getElementById('mainTitle')
const same = document.querySelector('#mainTitle') // same result

console.log(el) // <h1 id="mainTitle">Hello World</h1>
console.log(same) // <h1 id="mainTitle">Hello World</h1>
```

---

### 2.5 `getElementsByClassName` — Legacy Method

> 📝 **Description:**
> Returns all elements with a given class as an **HTMLCollection** — similar to NodeList but **live** (auto-updates when DOM changes) and does NOT support `.forEach()`. Must convert to array or use a regular `for` loop. No dot prefix needed.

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
// NO dot prefix — just the class name
const items = document.getElementsByClassName('item')

console.log(items) // HTMLCollection(3) [h1.item, h1.item, h1.item]
console.log(items[0]) // <h1 class="item">Apple</h1>
console.log(items[1]) // <h1 class="item">Mango</h1>
console.log(items[2]) // <h1 class="item">Banana</h1>

// HTMLCollection has NO .forEach() — convert first:
Array.from(items).forEach(function (item) {
  console.log(item.textContent)
})
```

> ⚠️ **NodeList vs HTMLCollection:**
>
> - `querySelectorAll` → NodeList → **static** snapshot, has `.forEach()`
> - `getElementsByClassName` → HTMLCollection → **live** (auto-updates), NO `.forEach()`

---

### 2.6 Inspecting Elements with `console.dir`

> 📝 **Description:**
> `console.log(element)` shows the element as an HTML tag (often not expandable). `console.dir(element)` always shows it as an expandable JavaScript object — revealing every property (`textContent`, `style`, `classList`, `children`, `offsetHeight`, etc.) you can read or change. This is the #1 tool for exploring what's available on any DOM element.

**HTML:**

```html
<body>
  <h1>Hey, how are you?</h1>
</body>
```

**JS:**

```js
const h1 = document.querySelector('h1')

console.log(h1)
// May show: <h1>Hey, how are you?</h1>  ← not always expandable

console.dir(h1)
// Always shows: h1 { accessKey: "", align: "", ... classList: [...],
//   textContent: "Hey, how are you?", style: CSSStyleDeclaration,
//   children: HTMLCollection, parentElement: body, ... }
```

> 💡 **Pro Tip:** When you don't know the property name to change something, `console.dir()` the element and browse its properties. Found `textContent`? Use it. Found `style.color`? Use that.

---

## SECTION 3 — DOM Manipulation: Text, HTML & Attributes

> 📝 **Description:**
> After selecting an element, the first things you'll change are its content (text or HTML) and its attributes. These are the most fundamental DOM operations. Getting `textContent` vs `innerHTML` right is tested heavily in interviews because the wrong choice either breaks functionality or creates security vulnerabilities.

---

### 3.1 `textContent` vs `innerText` vs `innerHTML`

> 📝 **Description:**
> Three properties control the content inside an element, each behaving differently. The wrong choice can render HTML as literal text, or worse — execute injected scripts. Know when to use each.

| Property      | Renders HTML?       | Includes Hidden Text?   | Speed   | Best For                   |
| ------------- | ------------------- | ----------------------- | ------- | -------------------------- |
| `textContent` | ❌ Literal text     | ✅ Yes (all text nodes) | Fastest | Plain text — always prefer |
| `innerText`   | ❌ Literal text     | ❌ No (visible only)    | Slower  | Reading only visible text  |
| `innerHTML`   | ✅ Parses & renders | ✅ Yes                  | Medium  | Injecting HTML markup      |

**HTML:**

```html
<body>
  <h1 id="title">Hey, how are you?</h1>
  <div id="box">
    Visible text
    <span style="display:none;">Hidden text</span>
  </div>
</body>
```

**JS:**

```js
const h1 = document.querySelector('#title')
const box = document.querySelector('#box')

// ── textContent ──────────────────────────────────────────────────
h1.textContent = 'Hello, World!'
// Screen: Hello, World!

h1.textContent = '<em>Hello</em> World!'
// Screen: <em>Hello</em> World!  ← tags print literally, NOT rendered

// ── innerHTML ───────────────────────────────────────────────────
h1.innerHTML = '<em>Hello</em> World!'
// Screen: Hello (italic) World!  ← tags ARE rendered

// ── textContent vs innerText with hidden elements ────────────────
console.log(box.textContent)
// Output: "Visible text Hidden text"  ← includes hidden span content

console.log(box.innerText)
// Output: "Visible text"  ← only what is visible on screen
```

> ⚠️ **XSS Warning:** Never use `innerHTML` with user-provided content. A user could inject `<script>alert('hacked')</script>` and execute arbitrary code. Always use `textContent` for user data.

> 💡 **Rule:** Use `textContent` 90% of the time. Use `innerHTML` only when you deliberately need to inject HTML tags.

---

### 3.2 `getAttribute` — Read an Attribute

> 📝 **Description:**
> Reads any attribute's value from an element — standard attributes (`href`, `src`, `id`, `class`) or custom `data-*` attributes. Always returns a **string** (or `null` if the attribute doesn't exist). This is the only way to read `data-*` custom attributes reliably.

**HTML:**

```html
<body>
  <a href="https://google.com" id="myLink" data-tracking="nav-cta">Visit Google</a>
  <img src="photo.jpg" alt="My Photo" width="300" />
</body>
```

**JS:**

```js
const link = document.querySelector('a')
const img = document.querySelector('img')

console.log(link.getAttribute('href')) // "https://google.com"
console.log(link.getAttribute('id')) // "myLink"
console.log(link.getAttribute('data-tracking')) // "nav-cta"
console.log(img.getAttribute('src')) // "photo.jpg"
console.log(img.getAttribute('width')) // "300" (string, not number)
console.log(link.getAttribute('class')) // null  (attribute not set)
```

---

### 3.3 `setAttribute` — Set or Update an Attribute

> 📝 **Description:**
> Creates an attribute if it doesn't exist, or updates it if it does. Takes two arguments: attribute name and new value (always a string). This is how you dynamically update links, swap images, set placeholder text, update data attributes, and enable/disable inputs.

**HTML:**

```html
<body>
  <a href="">Download Now</a>
  <img src="" alt="broken" />
  <button disabled id="submitBtn">Submit</button>
</body>
```

**JS:**

```js
const link = document.querySelector('a')
const img = document.querySelector('img')
const btn = document.querySelector('#submitBtn')

link.setAttribute('href', 'https://google.com') // Link now opens Google
img.setAttribute('src', 'https://example.com/pic.jpg') // Image now loads
img.setAttribute('title', 'Profile picture') // Adds hover tooltip
btn.setAttribute('data-user-id', '42') // Custom data attribute
```

---

### 3.4 `removeAttribute` — Remove an Attribute

> 📝 **Description:**
> Completely removes an attribute from an element. The most common real-world use: removing the `disabled` attribute from a button once form validation passes — making it clickable again.

**HTML:**

```html
<body>
  <button disabled id="payBtn">Pay Now</button>
  <p>Complete the form above to enable payment.</p>
</body>
```

**JS:**

```js
const payBtn = document.querySelector('#payBtn')

console.log(payBtn.hasAttribute('disabled')) // true — button is blocked

// After validation passes:
payBtn.removeAttribute('disabled')
console.log(payBtn.hasAttribute('disabled')) // false — button is clickable

// hasAttribute() — check before removing
if (payBtn.hasAttribute('data-pending')) {
  payBtn.removeAttribute('data-pending')
}
```

---

### 3.5 Direct Property Shorthand

> 📝 **Description:**
> For standard HTML attributes, JavaScript exposes them as direct object properties on the element — so you can read and write without `getAttribute`/`setAttribute`. Shorter and often preferred. Key difference: `element.href` returns the **fully resolved URL**, while `getAttribute('href')` returns exactly what is written in HTML (could be relative).

**HTML:**

```html
<body>
  <a href="/about">About Us</a>
  <img src="old.jpg" alt="Old" />
  <input type="text" value="" />
  <h1>Hello</h1>
</body>
```

**JS:**

```js
const link = document.querySelector('a')
const img = document.querySelector('img')
const input = document.querySelector('input')
const h1 = document.querySelector('h1')

// Direct property — same as setAttribute for standard attributes
link.href = 'https://google.com'
img.src = 'https://example.com/new.jpg'
img.alt = 'New Image'
input.value = 'Mohammad Abdul' // Sets text in input box
input.placeholder = 'Type here...'

// Boolean attributes
h1.hidden = true // Element disappears (like display:none)
h1.hidden = false // Element reappears

// Important difference:
console.log(link.getAttribute('href')) // "/about" (as written in HTML)
console.log(link.href) // "https://yoursite.com/about" (resolved)
```

---

## SECTION 4 — Dynamic DOM Manipulation

> 📝 **Description:**
> Instead of just modifying existing HTML, you can **build entirely new elements in JavaScript** and inject them into the page. This is how modern web apps work — user lists, comment sections, product cards, search results — all created dynamically from data, not hardcoded in HTML. The pattern is always: Create → Configure → Nest → Append.

---

### 4.1 `createElement`

> 📝 **Description:**
> `document.createElement('tagName')` creates a brand-new, empty HTML element **in memory only**. It does NOT appear on screen yet. Think of it as manufacturing a part in a workshop before installing it. After creating it you must set its content/attributes and then append it to the DOM.

**HTML:**

```html
<body>
  <!-- Nothing here — JS will build everything -->
</body>
```

**JS:**

```js
const newDiv = document.createElement('div')
const newH1 = document.createElement('h1')
const newImg = document.createElement('img')

// Add content and attributes before appending
newH1.textContent = 'Created by JavaScript!'
newH1.className = 'main-heading'
newH1.id = 'jsTitle'

console.log(newH1)
// <h1 class="main-heading" id="jsTitle">Created by JavaScript!</h1>
// ← still NOT on the page
```

> 💡 **Mental Model:** `createElement` = manufacture the part. `appendChild`/`prepend` = install it into the page.

---

### 4.2 `appendChild` & `prepend`

> 📝 **Description:**
> After creating an element in memory, attach it to the DOM. `appendChild` adds it as the **last child** of the parent. `prepend` adds it as the **first child**. If the element already exists somewhere in the DOM, both methods **move** it (not duplicate it) — to clone, use `element.cloneNode(true)`.

**HTML:**

```html
<body>
  <ul id="fruitList">
    <li>Apple</li>
    <li>Mango</li>
  </ul>
</body>
```

**JS:**

```js
const ul = document.querySelector('#fruitList')

// appendChild — adds to END
const li1 = document.createElement('li')
li1.textContent = 'Banana'
ul.appendChild(li1)
// List: Apple → Mango → Banana

// prepend — adds to START
const li2 = document.createElement('li')
li2.textContent = 'Grapes'
ul.prepend(li2)
// List: Grapes → Apple → Mango → Banana

// Append to body directly
const h1 = document.createElement('h1')
h1.textContent = 'Hello from JS!'
document.body.appendChild(h1) // appears at the bottom of body
```

---

### 4.3 `insertBefore`

> 📝 **Description:**
> `parent.insertBefore(newEl, referenceEl)` inserts `newEl` immediately before `referenceEl` within the same parent. Used when you need to place a new element at a precise position inside a container.

**HTML:**

```html
<body>
  <ul id="taskList">
    <li id="t1">Buy groceries</li>
    <li id="t2">Do laundry</li>
    <li id="t3">Study JS</li>
  </ul>
</body>
```

**JS:**

```js
const ul = document.querySelector('#taskList')
const task2 = document.querySelector('#t2')

const urgent = document.createElement('li')
urgent.textContent = '⚡ URGENT: Call doctor'
urgent.style.color = 'red'

ul.insertBefore(urgent, task2) // Insert before task2

/*
  Result:
  - Buy groceries
  - ⚡ URGENT: Call doctor   ← new item inserted here
  - Do laundry
  - Study JS
*/
```

---

### 4.4 Complete Card Example

> 📝 **Description:**
> A full real-world pattern: receive data (from an API response or JS array), build an entire card UI from scratch using `createElement`, set all content and styles, assemble the nested structure bottom-up, then inject the finished card into the page.

**HTML:**

```html
<body>
  <div id="container"></div>
</body>
```

**JS:**

```js
const user = { name: 'John Doe', role: 'Full Stack Dev', city: 'Mumbai' }

// 1. Create elements
const card = document.createElement('div')
const profile = document.createElement('div')
const img = document.createElement('img')
const name = document.createElement('h3')
const role = document.createElement('p')
const city = document.createElement('small')

// 2. Set content & styles
card.className = 'card'
profile.className = 'profile-pic'
img.src = 'https://example.com/john.jpg'
img.alt = user.name
name.textContent = user.name
role.textContent = user.role
city.textContent = '📍 ' + user.city

// 3. Nest structure (inside-out)
profile.appendChild(img)
card.appendChild(profile)
card.appendChild(name)
card.appendChild(role)
card.appendChild(city)

// 4. Inject into page
document.querySelector('#container').appendChild(card)

/*
  Final DOM:
  <div id="container">
    <div class="card">
      <div class="profile-pic"><img src="..." alt="John Doe"></div>
      <h3>John Doe</h3>
      <p>Full Stack Dev</p>
      <small>📍 Mumbai</small>
    </div>
  </div>
*/
```

---

### 4.5 Removing Elements

> 📝 **Description:**
> `element.remove()` is the modern method — called directly on the target. `parent.removeChild(element)` is the older approach requiring a parent reference. Removing an element from the DOM doesn't destroy its JavaScript variable — you can still re-append it later.

**HTML:**

```html
<body>
  <ul id="list">
    <li id="a">Apple</li>
    <li id="b">Mango</li>
    <li id="c">Banana</li>
  </ul>
</body>
```

**JS:**

```js
// Modern — .remove() on the element itself
document.querySelector('#a').remove()
// List: Mango, Banana

// Legacy — parent.removeChild(child)
const ul = document.querySelector('#list')
const b = document.querySelector('#b')
ul.removeChild(b)
// List: Banana

// Remove after delay (real-world pattern — banner auto-close)
setTimeout(function () {
  document.querySelector('#c').remove()
}, 3000)
```

---

## SECTION 5 — Style Updates: CSS via JavaScript

> 📝 **Description:**
> Two approaches to change appearance with JS: (1) `.style` writes inline CSS directly on the element, (2) `classList` adds/removes class names that map to rules in your stylesheet. The `classList` approach is strongly preferred professionally because styles live in CSS (maintainable, reusable, animatable) while JS only handles logic. Use `.style` only for values that are dynamically calculated (like mouse positions).

---

### 5.1 `.style` — Direct Inline CSS

> 📝 **Description:**
> The `.style` property directly sets inline CSS on an element. CSS property names become **camelCase** in JS (no hyphens). Values are always strings and must include units where required. Setting a property to an empty string `''` removes the inline style and reverts to the stylesheet.

**HTML:**

```html
<body>
  <h1 id="title">Hello World</h1>
</body>
```

**JS:**

```js
const h1 = document.querySelector('#title')

h1.style.color = 'red'
h1.style.backgroundColor = 'yellow' // CSS: background-color
h1.style.fontSize = '32px' // CSS: font-size
h1.style.fontFamily = 'Georgia' // CSS: font-family
h1.style.textTransform = 'uppercase' // CSS: text-transform
h1.style.borderRadius = '8px' // CSS: border-radius
h1.style.padding = '10px 20px'

// Reset a style:
h1.style.color = '' // Removes inline color, reverts to stylesheet
```

> 💡 **camelCase conversion:** Drop the hyphen and capitalise the next letter.
> `background-color` → `backgroundColor` | `font-size` → `fontSize` | `z-index` → `zIndex`

---

### 5.2 `classList` — add, remove, toggle, contains

> 📝 **Description:**
> Define visual states as CSS classes, then use `classList` to switch between them. This keeps all your styles in CSS (where they belong) and makes your JS purely logic. One `classList.add('myClass')` can apply dozens of CSS rules at once. `toggle` is the most powerful method — it handles on/off states in a single call.

**HTML:**

```html
<head>
  <style>
    .highlight {
      color: red;
      background: yellow;
      font-weight: bold;
    }
    .big {
      font-size: 40px;
    }
    .hidden {
      display: none;
    }
  </style>
</head>
<body>
  <h1 id="title">Hello World</h1>
  <button id="btn">Toggle Highlight</button>
</body>
```

**JS:**

```js
const h1 = document.querySelector('#title')
const btn = document.querySelector('#btn')

h1.classList.add('highlight') // Add class
h1.classList.add('highlight', 'big') // Add multiple at once
h1.classList.remove('highlight') // Remove class
h1.classList.replace('big', 'hidden') // Swap one class for another

// toggle — add if absent, remove if present
btn.addEventListener('click', function () {
  h1.classList.toggle('highlight')
})

// contains — returns true/false
if (h1.classList.contains('highlight')) {
  console.log('Currently highlighted')
}
```

> 💡 **Why prefer classList over .style?**
> `.style.color = 'red'` → one property per line. `classList.add('theme-error')` → applies 10+ properties at once. CSS is also linted, version-controlled, and browser-devtools-friendly.

---

### 5.3 Dark/Light Theme Toggle

> 📝 **Description:**
> The classic `classList.toggle` pattern. Define two CSS classes representing two visual states, then toggle between them on button click. This exact pattern is used for: dark mode, hamburger menus, accordions, modal open/close, tab switches, and any binary UI state.

**HTML:**

```html
<head>
  <style>
    body.light {
      background: #fff;
      color: #111;
    }
    body.dark {
      background: #1a1a1a;
      color: #f0f0f0;
    }
  </style>
</head>
<body class="light">
  <h1>My Website</h1>
  <button id="themeBtn">🌙 Toggle Dark Mode</button>
</body>
```

**JS:**

```js
const themeBtn = document.querySelector('#themeBtn')

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark')
  document.body.classList.toggle('light')

  themeBtn.textContent = document.body.classList.contains('dark')
    ? '☀️ Toggle Light Mode'
    : '🌙 Toggle Dark Mode'
})
```

---

## SECTION 6 — Events & Event Handling

> 📝 **Description:**
> Events are what make a web page interactive. An **event** is anything that happens in the browser — a click, a keypress, mouse movement, form submit, page load. Without events, your page is a static document. `addEventListener` is how you tell JavaScript: "When THIS event happens on THIS element, run THIS function." Every interactive feature in every modern web app is built on this mechanism.

---

### 6.1 What is an Event?

> 📝 **Description:**
> The browser is constantly generating events — even moving the mouse fires `mousemove` dozens of times per second. You don't need to handle all events; you attach listeners only to the ones you care about. Here are the most important events you'll use in real projects.

| Event       | Fires When                                     |
| ----------- | ---------------------------------------------- |
| `click`     | Left mouse button clicked                      |
| `dblclick`  | Double clicked                                 |
| `mouseover` | Mouse enters element                           |
| `mouseout`  | Mouse leaves element                           |
| `mousemove` | Mouse moves anywhere                           |
| `keydown`   | Any key pressed                                |
| `keyup`     | Any key released                               |
| `input`     | Input/textarea value changes (every keystroke) |
| `change`    | Select/checkbox/radio value changes            |
| `submit`    | Form is submitted                              |
| `focus`     | Element receives focus                         |
| `blur`      | Element loses focus                            |
| `load`      | Page or resource fully loaded                  |
| `scroll`    | Page or element scrolled                       |

---

### 6.2 `addEventListener` Syntax

> 📝 **Description:**
> `addEventListener` is the standard way to handle events. It attaches a callback function to an element that runs when the event fires. Unlike the older `onclick` property (which can only hold one handler), `addEventListener` allows **multiple handlers** for the same event, gives access to the capture phase, and can be removed with `removeEventListener`.

**HTML:**

```html
<body>
  <button id="myBtn">Click Me</button>
</body>
```

**JS:**

```js
const btn = document.querySelector('#myBtn')

// Basic — no event object needed
btn.addEventListener('click', function () {
  console.log('Clicked!')
})

// With event object — evt is auto-passed by the browser
btn.addEventListener('click', function (evt) {
  console.log(evt.type) // "click"
  console.log(evt.target) // <button id="myBtn">Click Me</button>
})

// Multiple listeners on same event — ALL run
btn.addEventListener('click', function () {
  console.log('Listener 1')
})
btn.addEventListener('click', function () {
  console.log('Listener 2')
})
// Both print when clicked

// ❌ Old way — only ONE allowed, second overwrites first:
// btn.onclick = function() { ... };
```

---

### 6.3 `click` Event

> 📝 **Description:**
> The most common event. Can be attached to any element — not just buttons. Useful for toggling UI, counting clicks, navigating, opening modals, and almost everything interactive.

**HTML:**

```html
<body>
  <button id="colorBtn">Change Color</button>
  <h1 id="title">Hello World</h1>
  <p id="counter">Clicks: 0</p>
</body>
```

**JS:**

```js
const colorBtn = document.querySelector('#colorBtn')
const title = document.querySelector('#title')
const counter = document.querySelector('#counter')
let clicks = 0

colorBtn.addEventListener('click', function () {
  clicks++
  counter.textContent = 'Clicks: ' + clicks

  const colors = ['red', 'blue', 'green', 'purple', 'orange']
  title.style.color = colors[clicks % colors.length]
})
```

---

### 6.4 `input` Event — Real-Time Typing

> 📝 **Description:**
> Fires on every single change to an input's value: each keystroke, delete, paste, autocomplete. `evt.data` gives the character just typed (`null` on backspace). `element.value` gives the full current string. This is the event that powers live search, character counters, and real-time form previews.

**HTML:**

```html
<body>
  <input type="text" id="searchBox" placeholder="Search fruits..." />
  <p id="preview">You typed:</p>
  <span id="charCount">0 characters</span>
</body>
```

**JS:**

```js
const searchBox = document.querySelector('#searchBox')
const preview = document.querySelector('#preview')
const charCount = document.querySelector('#charCount')

searchBox.addEventListener('input', function (evt) {
  console.log('Last char typed:', evt.data) // "a", null (backspace), etc.
  console.log('Full value:', searchBox.value) // complete current string
  console.log('Length:', searchBox.value.length)

  preview.textContent = 'You typed: ' + searchBox.value
  charCount.textContent = searchBox.value.length + ' characters'
})
```

> 💡 **`input` vs `change`:** `input` fires on every keystroke (real-time). `change` fires only when focus leaves the field. For live feedback, always use `input`.

---

### 6.5 `change` Event — Dropdowns

> 📝 **Description:**
> Best for `<select>` dropdowns, checkboxes, and radio buttons. For `<select>`, it fires the moment a different option is chosen. `evt.target.value` gives you the `value` attribute of the selected `<option>`.

**HTML:**

```html
<body>
  <h3 id="deviceLabel">Choose Your Device</h3>
  <select id="deviceSelect">
    <option value="" disabled selected>-- Select --</option>
    <option value="Samsung">Samsung</option>
    <option value="Apple">Apple iPhone</option>
    <option value="Xiaomi">Xiaomi</option>
  </select>
</body>
```

**JS:**

```js
const select = document.querySelector('#deviceSelect')
const label = document.querySelector('#deviceLabel')

select.addEventListener('change', function (evt) {
  const selected = evt.target.value
  label.textContent = selected + ' Selected ✅'
  console.log(selected) // "Samsung", "Apple", or "Xiaomi"
})
```

---

### 6.6 `mousemove` Event

> 📝 **Description:**
> Fires continuously as the mouse moves. `evt.clientX` and `evt.clientY` give the cursor's position in pixels from the top-left of the viewport. Used for custom cursors, parallax effects, drag-and-drop, and element-following-cursor animations.

**HTML:**

```html
<body style="overflow:hidden; height:100vh; background:#111; margin:0;">
  <div
    id="dot"
    style="width:20px;height:20px;background:red;border-radius:50%;
                        position:absolute;pointer-events:none;"
  ></div>
  <p id="coords" style="color:white; padding:20px;">Move your mouse</p>
</body>
```

**JS:**

```js
const dot = document.querySelector('#dot')
const coords = document.querySelector('#coords')

window.addEventListener('mousemove', function (evt) {
  dot.style.left = evt.clientX + 'px'
  dot.style.top = evt.clientY + 'px'
  coords.textContent = 'X: ' + evt.clientX + '  |  Y: ' + evt.clientY
})
```

---

### 6.7 `keydown` Event

> 📝 **Description:**
> Fires the instant any key is pressed. `evt.key` gives the key name: letters/numbers as characters, special keys by name (`"Enter"`, `"Backspace"`, `"ArrowUp"`, `" "` for space). `evt.code` gives the physical key position regardless of layout. Use `evt.shiftKey`, `evt.ctrlKey`, `evt.altKey` to detect modifier keys.

**HTML:**

```html
<body style="display:flex;justify-content:center;align-items:center;height:100vh;background:#000;">
  <h1 id="keyDisplay" style="color:white;font-size:80px;font-family:monospace;">Press any key</h1>
</body>
```

**JS:**

```js
const display = document.querySelector('#keyDisplay')

window.addEventListener('keydown', function (evt) {
  console.log('Key:', evt.key) // "a", "Enter", " ", "ArrowUp"
  console.log('Code:', evt.code) // "KeyA", "Enter", "Space"
  console.log('Shift:', evt.shiftKey) // true/false
  console.log('Ctrl:', evt.ctrlKey) // true/false

  if (evt.key === ' ') display.textContent = 'SPACE'
  else if (evt.key === 'Backspace') display.textContent = '⌫ Backspace'
  else if (evt.key === 'Enter') display.textContent = '↵ Enter'
  else display.textContent = evt.key
})
```

---

### 6.8 `removeEventListener`

> 📝 **Description:**
> Detaches a previously attached listener. Critical rule: you must pass the **exact same named function reference** used in `addEventListener`. Anonymous functions cannot be removed because each creates a new function object — the references never match. Always name your function if you plan to remove the listener.

**HTML:**

```html
<body>
  <button id="onceBtn">Click (works only once)</button>
  <p id="message"></p>
</body>
```

**JS:**

```js
const onceBtn = document.querySelector('#onceBtn')
const message = document.querySelector('#message')

function handleClick() {
  message.textContent = 'Clicked! Listener removed.'
  onceBtn.removeEventListener('click', handleClick) // Remove itself
  onceBtn.disabled = true
}

onceBtn.addEventListener('click', handleClick)

// Modern alternative: { once: true } auto-removes after first fire
onceBtn.addEventListener(
  'click',
  function () {
    console.log('Also fires once')
  },
  { once: true },
)

// ❌ WRONG — anonymous, cannot be removed:
// btn.addEventListener('click', function() { ... });
// btn.removeEventListener('click', function() { ... }); ← different object
```

---

## SECTION 7 — Event Object

> 📝 **Description:**
> Every event callback automatically receives an **Event Object** as its first argument. This object is a live snapshot of everything about the event — what type it was, which element triggered it, where the mouse was, which key was pressed, and methods to control the event's behaviour. Reading the Event Object is what separates beginner event handling from professional-level code.

---

### 7.1 `evt.target` — Which Element Triggered It?

> 📝 **Description:**
> `evt.target` always points to the **innermost element** the user actually interacted with — even when the listener is on a parent element. This is different from `this` inside a listener (which is the element the listener is attached to). `evt.target` is the foundation of event delegation.

**HTML:**

```html
<body>
  <ul id="menu">
    <li>Home</li>
    <li>About</li>
    <li>Contact</li>
  </ul>
</body>
```

**JS:**

```js
const menu = document.querySelector('#menu')

menu.addEventListener('click', function (evt) {
  console.log('Listener on:', this) // <ul> — where listener lives
  console.log('Clicked element:', evt.target) // <li>About</li> — what was clicked
  console.log('Text:', evt.target.textContent) // "About"
  console.log('Tag:', evt.target.tagName) // "LI"

  // Highlight the clicked item
  evt.target.style.backgroundColor = 'yellow'
})
```

---

### 7.2 `evt.type` — What Kind of Event?

> 📝 **Description:**
> `evt.type` is a string with the event name that fired. Most useful when one handler function is reused across multiple event types and needs to branch its behaviour.

**HTML:**

```html
<body>
  <div id="box" style="width:200px;height:200px;background:lightblue;cursor:pointer;">
    Hover or Click Me
  </div>
  <p id="log"></p>
</body>
```

**JS:**

```js
const box = document.querySelector('#box')
const log = document.querySelector('#log')

function handleEvent(evt) {
  log.textContent = 'Last event: ' + evt.type

  if (evt.type === 'click') box.style.background = 'salmon'
  else if (evt.type === 'mouseover') box.style.background = 'lightgreen'
  else if (evt.type === 'mouseout') box.style.background = 'lightblue'
}

box.addEventListener('click', handleEvent)
box.addEventListener('mouseover', handleEvent)
box.addEventListener('mouseout', handleEvent)
```

---

### 7.3 `evt.preventDefault()` — Stop Default Browser Behaviour

> 📝 **Description:**
> Some events have a default browser action: clicking a link navigates to `href`, submitting a form reloads the page, right-clicking opens a context menu. `preventDefault()` cancels that built-in action while still letting the event fire and bubble normally. The most critical use in web apps is preventing form page-reload so JavaScript can handle validation and submission.

**HTML:**

```html
<body>
  <form id="loginForm">
    <input type="text" id="username" placeholder="Username" />
    <input type="password" id="password" placeholder="Password" />
    <button type="submit">Login</button>
  </form>
  <p id="message"></p>

  <a href="https://google.com" id="fakeLink">Click (won't navigate)</a>
</body>
```

**JS:**

```js
const form = document.querySelector('#loginForm')
const message = document.querySelector('#message')

form.addEventListener('submit', function (evt) {
  evt.preventDefault() // ← page does NOT reload

  const user = document.querySelector('#username').value.trim()
  const pass = document.querySelector('#password').value.trim()

  if (!user || !pass) {
    message.style.color = 'red'
    message.textContent = 'Please fill all fields!'
    return
  }
  message.style.color = 'green'
  message.textContent = 'Welcome, ' + user + '!'
})

// Prevent link navigation
document.querySelector('#fakeLink').addEventListener('click', function (evt) {
  evt.preventDefault()
  console.log('Navigation prevented')
})
```

> ⚠️ **Remember:** `preventDefault()` stops the **default action**. `stopPropagation()` stops the **bubbling**. They are separate and can be used independently or together.

---

## SECTION 8 — Event Bubbling & Capturing

> 📝 **Description:**
> Events don't just fire on one element and stop. They travel through the DOM in two phases. Understanding this flow prevents a very common bug where clicking a child element unintentionally triggers parent listeners. It also unlocks event delegation — one of the most important performance patterns in frontend development.

---

### 8.1 Event Bubbling

> 📝 **Description:**
> **Bubbling** is the default. When you click a button, the event fires on the button first, then travels **up** through every ancestor — div, section, body, html, window — triggering any matching listeners along the way. This happens automatically with no extra code.

**HTML:**

```html
<body>
  <div id="grandparent" style="padding:40px;background:#f8d7da;">
    Grandparent
    <div id="parent" style="padding:30px;background:#d1ecf1;">
      Parent
      <button id="child" style="padding:10px 20px;">Click Me</button>
    </div>
  </div>
  <p id="log"></p>
</body>
```

**JS:**

```js
const log = document.querySelector('#log')

document.querySelector('#child').addEventListener('click', function () {
  log.textContent += '1. Child → '
})

document.querySelector('#parent').addEventListener('click', function () {
  log.textContent += '2. Parent → '
})

document.querySelector('#grandparent').addEventListener('click', function () {
  log.textContent += '3. Grandparent'
})

// Click the button → log shows: "1. Child → 2. Parent → 3. Grandparent"
// All three fire even though only the button was clicked
```

---

### 8.2 `stopPropagation` — Stop the Bubble

> 📝 **Description:**
> `evt.stopPropagation()` stops the event from traveling further up the DOM after the current element's listeners have run. The current element still handles the event — only parent listeners are blocked. Classic use: a modal where clicking inside should NOT close it, but clicking the background overlay should.

**HTML:**

```html
<body>
  <div id="outer" style="padding:40px;background:#eee;cursor:pointer;">
    Outer Div (closes modal)
    <div id="inner" style="padding:20px;background:white;margin:20px;">
      Inner Content (should NOT close modal)
    </div>
  </div>
  <p id="result"></p>
</body>
```

**JS:**

```js
const result = document.querySelector('#result')

document.querySelector('#inner').addEventListener('click', function (evt) {
  evt.stopPropagation() // Prevents #outer listener from firing
  result.textContent = 'Clicked inside — outer was NOT triggered.'
})

document.querySelector('#outer').addEventListener('click', function () {
  result.textContent = 'Clicked outside — modal closes!'
})
```

---

### 8.3 Event Capturing (Phase 1)

> 📝 **Description:**
> Events actually flow in two phases:
> **Phase 1 — Capture:** Event travels from `window` **down** to the target element.
> **Phase 2 — Bubble:** Event travels from target **up** back to `window`.
> By default listeners run in the Bubble phase. Pass `true` as the third argument to `addEventListener` to run in the Capture phase instead. Capture runs **before** the element is even reached — useful for intercepting events before they reach deeply nested children.

**HTML:**

```html
<body>
  <div id="A" style="padding:50px;background:#fdd;">
    A (capture listener)
    <div id="B" style="padding:30px;background:#dfd;">
      B
      <button id="btn">Click</button>
    </div>
  </div>
  <ol id="order"></ol>
</body>
```

**JS:**

```js
const order = document.querySelector('#order')
function log(text) {
  const li = document.createElement('li')
  li.textContent = text
  order.appendChild(li)
}

// Capture phase (true as 3rd argument)
document.querySelector('#A').addEventListener(
  'click',
  function () {
    log('A — CAPTURE (runs first, before target)')
  },
  true,
)

// Default bubble phase
document.querySelector('#btn').addEventListener('click', function () {
  log('Button — BUBBLE')
})

document.querySelector('#B').addEventListener('click', function () {
  log('B — BUBBLE')
})

// Click button → Order:
// 1. A — CAPTURE (runs first)
// 2. Button — BUBBLE
// 3. B — BUBBLE
```

> 💡 **Summary:**
>
> - Capture = top → down (opt-in, `true`)
> - Bubble = bottom → up (default)
> - For the same event, Capture always runs before Bubble

---

## SECTION 9 — Event Delegation

> 📝 **Description:**
> Event Delegation exploits Event Bubbling to handle events efficiently. Instead of attaching a listener to each child element (which is memory-heavy and breaks for dynamically added elements), you attach **one listener to the parent** and use `evt.target` to identify which child was interacted with. This is the standard pattern in React, Vue, Angular, and all major frameworks — they all use delegation under the hood.

---

### 9.1 Without Delegation — Bad Approach

> 📝 **Description:**
> Attaching separate listeners to each child has two critical problems: poor performance with many items, and no coverage for dynamically added elements.

**HTML:**

```html
<body>
  <ul id="list">
    <li>Task One</li>
    <li>Task Two</li>
    <li>Task Three</li>
  </ul>
</body>
```

**JS (avoid):**

```js
// 3 separate listeners — doesn't scale, breaks for new items
document.querySelectorAll('li').forEach(function (li) {
  li.addEventListener('click', function () {
    li.style.textDecoration = 'line-through'
  })
})

// New item added later — NO listener, clicking does nothing!
const newLi = document.createElement('li')
newLi.textContent = 'Task Four'
document.querySelector('#list').appendChild(newLi)
// Clicking "Task Four" = nothing happens
```

---

### 9.2 With Delegation — Correct Approach

> 📝 **Description:**
> One listener on the parent handles all current AND future children automatically. `evt.target.tagName` guards against clicking the parent background.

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
  <input type="text" id="newTask" placeholder="Add task..." />
  <button id="addBtn">Add</button>
</body>
```

**JS:**

```js
const taskList = document.querySelector('#taskList')
const addBtn = document.querySelector('#addBtn')
const newTask = document.querySelector('#newTask')

// ONE listener — covers all current and future <li> items
taskList.addEventListener('click', function (evt) {
  if (evt.target.tagName === 'LI') {
    // Guard: only act on <li> clicks
    evt.target.classList.toggle('done')
  }
})

// Dynamically added items automatically covered by the parent listener
addBtn.addEventListener('click', function () {
  const text = newTask.value.trim()
  if (!text) return

  const li = document.createElement('li')
  li.textContent = text
  taskList.appendChild(li) // ← immediately covered by delegation
  newTask.value = ''
})
```

> 💡 **Benefits of Delegation:**
>
> - 1 listener vs potentially hundreds → better memory & performance
> - New elements auto-covered → no re-attachment needed
> - Cleaner, scalable code

---

## SECTION 10 — Forms & Form Validation

> 📝 **Description:**
> Forms are the primary way users send data to your app. Without validation, users can submit empty forms, invalid emails, weak passwords, or malicious scripts. JavaScript gives you two validation layers: HTML5 attributes (fast, browser-enforced, styleable with CSS) and JavaScript validation (powerful, customizable, regex-powered, XSS-safe). Always use both together.

---

### 10.1 Reading Form Values

> 📝 **Description:**
> Every form element stores user input in `.value`. Always call `.trim()` on text input values to strip accidental whitespace. For selects, `.value` returns the `value` attribute of the chosen option.

**HTML:**

```html
<body>
  <form id="signupForm">
    <input type="text" id="fullName" placeholder="Full Name" required />
    <input type="email" id="email" placeholder="Email" required />
    <input type="password" id="password" placeholder="Password" required />
    <textarea id="bio" rows="3" placeholder="About you"></textarea>
    <select id="gender">
      <option value="" disabled selected>Select Gender</option>
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="other">Other</option>
    </select>
    <button type="submit">Sign Up</button>
  </form>
</body>
```

**JS:**

```js
document.querySelector('#signupForm').addEventListener('submit', function (evt) {
  evt.preventDefault() // Always first

  const name = document.querySelector('#fullName').value.trim()
  const email = document.querySelector('#email').value.trim()
  const password = document.querySelector('#password').value.trim()
  const bio = document.querySelector('#bio').value.trim()
  const gender = document.querySelector('#gender').value

  console.log({ name, email, password, bio, gender })
})
```

> ⚠️ **`.value` vs `.textContent`:** Use `.value` for form elements (input, textarea, select). Use `.textContent` for display elements (h1, p, div). Mixing these is a very common bug.

---

### 10.2 HTML Inline Validation

> 📝 **Description:**
> HTML5 attributes enforce basic rules before submit — no JS needed. Fast and accessible, but the error messages cannot be fully styled, and they can be bypassed via DevTools. Use as a first line of defence, always backed by JS validation.

**HTML:**

```html
<body>
  <form>
    <input type="text" required placeholder="Name (required)" />
    <input type="text" minlength="3" maxlength="20" placeholder="Username (3-20 chars)" />
    <input
      type="text"
      pattern="[a-zA-Z0-9_]{3,20}"
      title="Letters, numbers, underscore only"
      placeholder="Pattern validated"
    />
    <input type="email" required placeholder="Email" />
    <input type="number" min="18" max="100" placeholder="Age (18-100)" />
    <button type="submit">Submit</button>
  </form>
</body>
```

> ⚠️ Never rely only on client-side validation. Always validate on the server too.

---

### 10.3 JavaScript Validation with Error Messages

> 📝 **Description:**
> JS validation gives complete control: custom messages, styled error display, cross-field checks, conditional logic. Core pattern: prevent default → reset errors → check each field → show error and `return` on failure → proceed only when all pass.

**HTML:**

```html
<body>
  <form id="myForm">
    <input type="text" id="nameInput" placeholder="Your Name" />
    <small id="nameError" style="color:red;display:none;"
      >Name must be more than 2 characters.</small
    >
    <br /><br />
    <button type="submit">Submit</button>
    <p id="successMsg" style="color:green;"></p>
  </form>
</body>
```

**JS:**

```js
const form = document.querySelector('#myForm')
const nameError = document.querySelector('#nameError')
const successMsg = document.querySelector('#successMsg')

form.addEventListener('submit', function (evt) {
  evt.preventDefault()

  // Reset
  nameError.style.display = 'none'
  successMsg.textContent = ''

  const name = document.querySelector('#nameInput').value.trim()

  if (name.length <= 2) {
    nameError.style.display = 'block' // Show error
    return // Stop here
  }

  successMsg.textContent = '✅ Welcome, ' + name + '!'
})
```

---

### 10.4 Regex Validation

> 📝 **Description:**
> Regular expressions describe valid input patterns. `regex.test(string)` returns `true` (valid) or `false` (invalid). You don't memorize regex — you look them up or generate them with ChatGPT. The two most common: email and password strength.

**HTML:**

```html
<body>
  <form id="authForm">
    <input type="text" id="emailInput" placeholder="Email" />
    <small id="emailError" style="color:red;display:none;"></small>
    <input type="password" id="passInput" placeholder="Password" />
    <small id="passError" style="color:red;display:none;"></small>
    <button type="submit">Validate</button>
    <p id="result"></p>
  </form>
</body>
```

**JS:**

```js
const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
// passRegex: 8+ chars, 1 lowercase, 1 uppercase, 1 digit, 1 special char

const form = document.querySelector('#authForm')
const emailError = document.querySelector('#emailError')
const passError = document.querySelector('#passError')
const result = document.querySelector('#result')

form.addEventListener('submit', function (evt) {
  evt.preventDefault()
  emailError.style.display = 'none'
  passError.style.display = 'none'

  const email = document.querySelector('#emailInput').value.trim()
  const pass = document.querySelector('#passInput').value.trim()
  let valid = true

  if (!emailRegex.test(email)) {
    emailError.textContent = '❌ Invalid email format.'
    emailError.style.display = 'block'
    valid = false
  }
  if (!passRegex.test(pass)) {
    passError.textContent = '❌ Password: 8+ chars, uppercase, lowercase, number, special char.'
    passError.style.display = 'block'
    valid = false
  }

  if (valid) result.textContent = '✅ Valid! Proceeding...'
})

// Quick test:
console.log(emailRegex.test('user@example.com')) // true
console.log(passRegex.test('Abc@1234')) // true
console.log(passRegex.test('password')) // false
```

---

### 10.5 Radio Button Value

> 📝 **Description:**
> Radio buttons share the same `name` attribute. Loop through all of them, check `.checked`, and read `.value` from the selected one.

**HTML:**

```html
<body>
  <form id="priorityForm">
    <label><input type="radio" name="priority" value="emergency" /> 🚨 Emergency</label><br />
    <label><input type="radio" name="priority" value="urgent" /> ⚠️ Urgent</label><br />
    <label><input type="radio" name="priority" value="normal" /> ✅ Normal</label><br />
    <button type="submit">Submit</button>
    <p id="result"></p>
  </form>
</body>
```

**JS:**

```js
document.querySelector('#priorityForm').addEventListener('submit', function (evt) {
  evt.preventDefault()

  const radios = document.querySelectorAll('input[name="priority"]')
  let selected = null

  radios.forEach(function (radio) {
    if (radio.checked) selected = radio.value
  })

  const result = document.querySelector('#result')
  if (!selected) {
    result.textContent = '❌ Please select a priority!'
    return
  }
  result.textContent = '✅ Priority: ' + selected.toUpperCase()
})
```

---

## SECTION 11 — Timers & Intervals

> 📝 **Description:**
> JavaScript is single-threaded and synchronous by default — but `setTimeout` and `setInterval` let you **schedule** code to run in the future. They are asynchronous: code after them runs immediately without waiting. This is your first encounter with JS's event loop and async behaviour. Timers are used in countdowns, progress bars, polling, animations, debouncing, and auto-saving.

---

### 11.1 `setTimeout` — Run Once After Delay

> 📝 **Description:**
> Schedules a callback to run **once** after a specified delay in milliseconds. Returns a numeric timer ID that can be used to cancel it. 1000 ms = 1 second. Code after `setTimeout` does NOT wait — it executes immediately while the timer runs in the background.

**HTML:**

```html
<body>
  <div id="banner" style="background:#28a745;color:white;padding:15px;">
    ✅ Your changes have been saved!
  </div>
  <p id="status">Disappears in 3 seconds...</p>
</body>
```

**JS:**

```js
const banner = document.querySelector('#banner')
const status = document.querySelector('#status')

console.log('1. setTimeout scheduled') // Runs immediately

const timerId = setTimeout(function () {
  banner.style.display = 'none'
  status.textContent = 'Banner is now hidden.'
  console.log('3. Fired after 3 seconds')
}, 3000)

console.log('2. This runs BEFORE the timeout fires') // Runs immediately
```

---

### 11.2 `clearTimeout` — Cancel a Pending Timeout

> 📝 **Description:**
> Pass the timer ID returned by `setTimeout` to `clearTimeout()` to cancel it before it fires. If it has already fired, `clearTimeout` does nothing — no error.

**HTML:**

```html
<body>
  <button id="startBtn">Start 5s Timer</button>
  <button id="cancelBtn" disabled>Cancel Timer</button>
  <p id="log">No timer running.</p>
</body>
```

**JS:**

```js
const startBtn = document.querySelector('#startBtn')
const cancelBtn = document.querySelector('#cancelBtn')
const log = document.querySelector('#log')
let timerId = null

startBtn.addEventListener('click', function () {
  log.textContent = '⏳ Fires in 5 seconds...'
  cancelBtn.disabled = false

  timerId = setTimeout(function () {
    log.textContent = '🔔 Timer fired!'
    cancelBtn.disabled = true
  }, 5000)
})

cancelBtn.addEventListener('click', function () {
  clearTimeout(timerId)
  log.textContent = '🚫 Timer cancelled.'
  cancelBtn.disabled = true
})
```

---

### 11.3 `setInterval` — Run Repeatedly

> 📝 **Description:**
> Calls a callback repeatedly every `delay` milliseconds — forever, until stopped with `clearInterval`. Returns an interval ID. Used for clocks, polling APIs, animation loops, and any recurring task.

**HTML:**

```html
<body>
  <h1 id="clock" style="font-family:monospace;font-size:60px;text-align:center;">00:00:00</h1>
</body>
```

**JS:**

```js
const clock = document.querySelector('#clock')

setInterval(function () {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  clock.textContent = h + ':' + m + ':' + s
}, 1000)
```

---

### 11.4 `clearInterval` — Stop a Running Interval

> 📝 **Description:**
> Pass the interval ID to `clearInterval()` to stop it. Not calling `clearInterval` when done causes a **memory leak** — the interval keeps running even if the elements it references are removed from the page. Always store the ID and clear it when the feature is no longer needed.

**HTML:**

```html
<body>
  <button id="startCount">Start</button>
  <button id="stopCount" disabled>Stop</button>
  <h2 id="countDisplay">0</h2>
</body>
```

**JS:**

```js
const startBtn = document.querySelector('#startCount')
const stopBtn = document.querySelector('#stopCount')
const display = document.querySelector('#countDisplay')
let count = 0
let intervalId = null

startBtn.addEventListener('click', function () {
  startBtn.disabled = true
  stopBtn.disabled = false
  count = 0

  intervalId = setInterval(function () {
    count++
    display.textContent = count
  }, 500)
})

stopBtn.addEventListener('click', function () {
  clearInterval(intervalId) // Stop the loop
  stopBtn.disabled = true
  startBtn.disabled = false
})
```

---

### 11.5 Countdown Timer

> 📝 **Description:**
> Classic interview and project pattern. Check stop condition first so 0 is displayed before stopping. Turn red in the last 3 seconds for urgency. Always `clearInterval` when done.

**HTML:**

```html
<body style="text-align:center;padding:60px;">
  <h1 id="timer" style="font-size:100px;font-family:monospace;">10</h1>
  <p id="status" style="font-size:24px;"></p>
</body>
```

**JS:**

```js
let count = 10
const display = document.querySelector('#timer')
const status = document.querySelector('#status')

const interval = setInterval(function () {
  display.textContent = count

  if (count <= 3 && count > 0) display.style.color = 'red'

  if (count === 0) {
    clearInterval(interval)
    status.textContent = "⏰ Time's Up!"
    display.style.fontSize = '50px'
  }

  count--
}, 1000)
```

---

### 11.6 Download Progress Bar

> 📝 **Description:**
> Combines `setInterval` + `clearInterval` + DOM style. Formula: `(totalSeconds * 1000) / 100` gives the interval tick speed to complete in exactly `totalSeconds`.

**HTML:**

```html
<body style="display:flex;flex-direction:column;align-items:center;padding:40px;">
  <h2 id="label">Downloading... 0%</h2>
  <div style="width:400px;height:30px;background:#ddd;border-radius:15px;overflow:hidden;">
    <div
      id="bar"
      style="height:100%;width:0%;background:#28a745;
                          border-radius:15px;transition:width 0.1s;"
    ></div>
  </div>
</body>
```

**JS:**

```js
const bar = document.querySelector('#bar')
const label = document.querySelector('#label')
const seconds = 5
let pct = 0

const interval = setInterval(
  function () {
    if (pct <= 100) {
      bar.style.width = pct + '%'
      label.textContent = 'Downloading... ' + pct + '%'
      pct++
    } else {
      clearInterval(interval)
      label.textContent = '✅ Download Complete!'
      label.style.color = 'green'
    }
  },
  (seconds * 1000) / 100,
)
```

---

## SECTION 12 — Local Storage, Session Storage & Cookies

> 📝 **Description:**
> Browsers provide three built-in client-side storage mechanisms. Each has a different lifetime, capacity, and use case. Knowing when to use which is a frequently tested interview topic and an essential real-world skill for building apps that remember user preferences, sessions, carts, and settings.

---

### 12.1 Comparison Table

| Feature            | `localStorage`   | `sessionStorage`  | Cookies                        |
| ------------------ | ---------------- | ----------------- | ------------------------------ |
| **Limit**          | ~5 MB            | ~5 MB             | ~4 KB                          |
| **Tab close**      | ✅ Survives      | ❌ Wiped          | ✅ Survives                    |
| **Browser close**  | ✅ Survives      | ❌ Wiped          | ✅ (if expiry set)             |
| **Sent to server** | ❌ No            | ❌ No             | ✅ Yes — auto                  |
| **JS access**      | ✅ Full          | ✅ Full           | ✅ Partial (`HttpOnly` blocks) |
| **Best for**       | Persistent prefs | Temp session data | Auth tokens, server state      |

---

### 12.2 `localStorage` CRUD

> 📝 **Description:**
> `localStorage` is a persistent key-value store in the browser. Data survives page reloads, tab closes, and browser restarts. Every key and value is a string — objects/arrays must be JSON-stringified before saving.

**HTML:**

```html
<body>
  <input type="text" id="nameInput" placeholder="Enter name" />
  <button id="saveBtn">💾 Save</button>
  <button id="loadBtn">📂 Load</button>
  <button id="deleteBtn">🗑️ Delete</button>
  <button id="clearBtn">💣 Clear All</button>
  <p id="output"></p>
</body>
```

**JS:**

```js
const nameInput = document.querySelector('#nameInput')
const output = document.querySelector('#output')

document.querySelector('#saveBtn').addEventListener('click', function () {
  localStorage.setItem('username', nameInput.value.trim())
  output.textContent = '✅ Saved!'
})

document.querySelector('#loadBtn').addEventListener('click', function () {
  const saved = localStorage.getItem('username') // null if not found
  output.textContent = saved ? '📂 Loaded: ' + saved : '❌ Nothing saved.'
})

document.querySelector('#deleteBtn').addEventListener('click', function () {
  localStorage.removeItem('username')
  output.textContent = '🗑️ Deleted.'
})

document.querySelector('#clearBtn').addEventListener('click', function () {
  localStorage.clear()
  output.textContent = '💣 All cleared!'
})
```

---

### 12.3 Arrays & Objects in `localStorage`

> 📝 **Description:**
> `localStorage` only stores strings. Saving an object directly gives `"[object Object]"`. Solution: `JSON.stringify` converts to a JSON string before saving; `JSON.parse` converts back to the original structure after reading. This is the single most tested localStorage concept in interviews.

**HTML:**

```html
<body>
  <button id="saveArr">Save Array</button>
  <button id="loadArr">Load Array</button>
  <ul id="friendList"></ul>
</body>
```

**JS:**

```js
const friendList = document.querySelector('#friendList')

document.querySelector('#saveArr').addEventListener('click', function () {
  const friends = [
    { name: 'Akash', city: 'Delhi' },
    { name: 'Sumit', city: 'Mumbai' },
    { name: 'Priya', city: 'Pune' },
  ]

  // ❌ Wrong — saves "[object Object]"
  // localStorage.setItem('friends', friends);

  // ✅ Correct — convert to JSON string first
  localStorage.setItem('friends', JSON.stringify(friends))
})

document.querySelector('#loadArr').addEventListener('click', function () {
  const raw = localStorage.getItem('friends') // Still a string

  if (!raw) {
    friendList.innerHTML = '<li>Nothing saved.</li>'
    return
  }

  const friends = JSON.parse(raw) // Convert back to array of objects
  friendList.innerHTML = ''

  friends.forEach(function (f) {
    const li = document.createElement('li')
    li.textContent = f.name + ' — ' + f.city
    friendList.appendChild(li)
  })
})
```

> 💡 **Golden Rule:** Saving → `JSON.stringify()`. Reading → `JSON.parse()`.

---

### 12.4 `sessionStorage`

> 📝 **Description:**
> Identical API to `localStorage`. The only difference is lifetime: data is cleared the moment the tab is closed. Each tab has its own independent sessionStorage — opening a new tab does NOT share it. Used for temporary data like multi-step wizard state, in-progress form data, or one-time tokens.

**HTML:**

```html
<body>
  <button id="saveSession">Save to Session</button>
  <button id="loadSession">Load from Session</button>
  <p id="sessionOutput"></p>
  <small>Close tab and try loading — data will be gone!</small>
</body>
```

**JS:**

```js
const sessionOutput = document.querySelector('#sessionOutput')

document.querySelector('#saveSession').addEventListener('click', function () {
  sessionStorage.setItem('tempToken', 'eyJhbGciOiJIUzI1NiJ9.abc123')
  sessionStorage.setItem('step', '2')
  sessionOutput.textContent = '✅ Saved to session.'
})

document.querySelector('#loadSession').addEventListener('click', function () {
  const token = sessionStorage.getItem('tempToken')
  sessionOutput.textContent = token
    ? 'Token: ' + token
    : '❌ Nothing found (tab was closed or never saved).'
})
```

---

### 12.5 Cookies

> 📝 **Description:**
> Cookies are the original browser storage — designed to maintain state between HTTP requests. Unlike localStorage/sessionStorage, cookies are **automatically sent to the server** with every request. Much smaller capacity (~4 KB). Can have expiry dates, domain scoping, and security flags (`HttpOnly`, `Secure`). `HttpOnly` cookies are invisible to JavaScript — only the server can read them.

**HTML:**

```html
<body>
  <button id="setCookie">Set Cookies</button>
  <button id="readCookie">Read Cookies</button>
  <button id="deleteCookie">Delete Cookie</button>
  <p id="cookieOutput"></p>
</body>
```

**JS:**

```js
const cookieOutput = document.querySelector('#cookieOutput')

document.querySelector('#setCookie').addEventListener('click', function () {
  document.cookie = 'username=Mohammad Abdul'
  document.cookie = 'theme=dark; expires=Fri, 31 Dec 2025 23:59:59 GMT'

  const sevenDays = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()
  document.cookie = 'session=abc123; expires=' + sevenDays

  cookieOutput.textContent = '✅ Cookies set!'
})

document.querySelector('#readCookie').addEventListener('click', function () {
  // Returns all cookies as one semicolon-separated string
  cookieOutput.textContent = '🍪 ' + document.cookie
  // e.g.: "username=Mohammad Abdul; theme=dark; session=abc123"
})

document.querySelector('#deleteCookie').addEventListener('click', function () {
  // Delete by setting expiry to past date
  document.cookie = 'username=; expires=Thu, 01 Jan 1970 00:00:00 GMT'
  cookieOutput.textContent = '🗑️ username deleted.'
})
```

---

### 12.6 Theme Preference with `localStorage`

> 📝 **Description:**
> Complete real-world pattern: save preference to localStorage, restore on page load, respond to manual toggle, and respond to OS-level theme changes. This is exactly how GitHub, YouTube, and most modern sites implement dark mode.

**HTML:**

```html
<head>
  <style>
    body.light {
      background: #fff;
      color: #111;
    }
    body.dark {
      background: #1a1a1a;
      color: #f0f0f0;
    }
  </style>
</head>
<body class="light">
  <h1>My Website</h1>
  <button id="themeBtn">🌙 Switch to Dark Mode</button>
</body>
```

**JS:**

```js
const themeBtn = document.querySelector('#themeBtn')

function applyTheme(theme) {
  document.body.classList.remove('dark', 'light')
  document.body.classList.add(theme)
  localStorage.setItem('preferredTheme', theme)
  themeBtn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'
}

function initTheme() {
  const saved = localStorage.getItem('preferredTheme')
  if (saved) {
    applyTheme(saved)
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }
}

themeBtn.addEventListener('click', function () {
  const current = localStorage.getItem('preferredTheme') || 'light'
  applyTheme(current === 'dark' ? 'light' : 'dark')
})

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (evt) {
  if (!localStorage.getItem('preferredTheme')) {
    applyTheme(evt.matches ? 'dark' : 'light')
  }
})

initTheme()
```

---

## SECTION 13 — Interview Questions & Answers

> 📝 **Description:**
> These are the most frequently asked JavaScript DOM questions across fresher to 2-year experience interviews. Each answer is written in the precise, confident style that interviewers expect — not too long, technically accurate, and with examples where they add clarity.

---

### 13.1 DOM & Selection (Q1–Q8)

**Q1. What is the DOM and why does it exist?**
The DOM (Document Object Model) is a tree-structured, in-memory representation that the browser builds from an HTML file when the page loads. It exists because HTTP serves static HTML text files — but browsers need a live, programmable interface to make pages interactive. JavaScript uses `document` to read and modify this tree, and any change instantly reflects on screen without a page reload.

---

**Q2. What is the difference between `querySelector` and `getElementById`?**

|             | `querySelector`                          | `getElementById`        |
| ----------- | ---------------------------------------- | ----------------------- |
| Input       | Any CSS selector                         | ID string only (no `#`) |
| Flexibility | High — class, tag, ID, attribute, pseudo | Only ID                 |
| Returns     | First match or `null`                    | Element or `null`       |
| Era         | Modern — preferred                       | Legacy                  |

---

**Q3. Is a NodeList an array? What can and can't you do with it?**
No. A NodeList is array-like but NOT a true array. You CAN: access by index (`list[0]`), check `.length`, use `.forEach()`. You CANNOT: use `.map()`, `.filter()`, `.reduce()`, `.find()` directly. Convert with `Array.from(nodeList)` or `[...nodeList]` to unlock all array methods.

---

**Q4. What is the difference between `innerHTML`, `innerText`, and `textContent`?**

- `textContent` — raw text, no HTML rendering, fastest, safest. Always use for plain text.
- `innerText` — visible text only, respects CSS `display:none`, slightly slower.
- `innerHTML` — parses and renders HTML markup. Never use with user-provided content (XSS risk).

---

**Q5. What is the difference between `NodeList` and `HTMLCollection`?**

- `NodeList` — from `querySelectorAll`. **Static snapshot**. Has `.forEach()`.
- `HTMLCollection` — from `getElementsByClassName`/`getElementsByTagName`. **Live** (auto-updates when DOM changes). NO `.forEach()` — must convert with `Array.from()`.

---

**Q6. What is the difference between `setAttribute('href', url)` and `element.href = url`?**
Both work for standard attributes. `element.href` returns the **fully resolved URL** (`https://site.com/about`). `getAttribute('href')` returns exactly what is written in HTML (`/about`). For `data-*` custom attributes, you must use `getAttribute`/`setAttribute`.

---

**Q7. What does `console.dir(element)` do vs `console.log(element)`?**
`console.log` may show the element as an HTML tag (not always expandable in DevTools). `console.dir` always shows it as an expandable JavaScript object revealing every property and method — essential for exploring what you can change on any DOM element.

---

**Q8. What is the difference between `appendChild` and `prepend`?**
`appendChild(el)` adds `el` as the **last child**. `prepend(el)` adds it as the **first child**. Both **move** an element if it's already in the DOM — they don't duplicate. Use `cloneNode(true)` to duplicate.

---

### 13.2 Events (Q9–Q17)

**Q9. How is `addEventListener` different from `onclick`?**

- `addEventListener` allows **multiple** listeners for the same event. `onclick` allows only **one** — assigning it twice overwrites the first.
- `addEventListener` supports capture phase via 3rd argument. `onclick` does not.
- `addEventListener` can be removed with `removeEventListener`. `onclick` requires nullifying the property.

---

**Q10. What is the Event Object? Name 5 important properties.**
Automatically created and passed to every event callback. Contains everything about the event:

1. `evt.type` — event name (`"click"`, `"keydown"`)
2. `evt.target` — element that triggered the event
3. `evt.key` — which keyboard key was pressed
4. `evt.clientX / clientY` — mouse position in viewport
5. `evt.preventDefault()` — method to cancel default browser action

---

**Q11. What does `evt.preventDefault()` do? Give 3 examples.**
Cancels the browser's built-in action for that event, without stopping the event from firing or bubbling.

1. **Form submit** → stops page reload; JS handles the data
2. **Link click** → stops navigation to `href` (SPA routing, modal triggers)
3. **Right-click** → prevents the browser context menu (for custom context menus)

---

**Q12. What is Event Bubbling?**
When an event fires on a child element, it automatically travels **upward** through every ancestor in the DOM — div, section, body, html, window — triggering any matching listeners along the way. This is the default behaviour for all DOM events.

---

**Q13. What is `stopPropagation` and when do you use it?**
`evt.stopPropagation()` stops the event from bubbling further after the current element's listeners run. Use case: a modal close listener on an overlay — clicking inside the modal content should NOT trigger the overlay's close handler, so you `stopPropagation` on the modal content.

---

**Q14. What is the difference between Event Bubbling and Event Capturing?**

|           | Bubbling                | Capturing                         |
| --------- | ----------------------- | --------------------------------- |
| Direction | Child → Parent (upward) | Parent → Child (downward)         |
| Default   | ✅ Yes                  | ❌ No (opt-in: `true` as 3rd arg) |
| Runs      | After capture           | Before bubble                     |

For the same event, Capture **always** runs before Bubble.

---

**Q15. What is Event Delegation and why is it preferred over per-child listeners?**
Attaching one listener to a parent element to handle events from all children via `evt.target`. Preferred because:

1. Far fewer DOM listeners → better memory & performance
2. Dynamically added children auto-covered — no re-attachment
3. Simpler, scalable code

---

**Q16. What is the difference between the `input` and `change` events?**
`input` fires on **every value change** (every keystroke, paste, delete) — real-time. `change` fires only when focus **leaves** the field after a change. For `<select>` and checkboxes, `change` fires immediately. Use `input` for live search, counters, and real-time validation. Use `change` for final value decisions.

---

**Q17. Why can't you `removeEventListener` with an anonymous function?**
`removeEventListener` needs the **exact same function reference** passed to `addEventListener`. Every anonymous function expression creates a brand-new function object — the two function objects never match. Always use named functions if you need to remove a listener.

---

### 13.3 Storage (Q18–Q22)

**Q18. What are the differences between `localStorage`, `sessionStorage`, and cookies?**

|                     | localStorage | sessionStorage | Cookies          |
| ------------------- | ------------ | -------------- | ---------------- |
| Size                | ~5 MB        | ~5 MB          | ~4 KB            |
| After tab close     | ✅ Persists  | ❌ Gone        | ✅ Persists      |
| After browser close | ✅ Persists  | ❌ Gone        | ✅ (with expiry) |
| Sent to server      | ❌ No        | ❌ No          | ✅ Automatically |

---

**Q19. Why must you use `JSON.stringify` and `JSON.parse` with localStorage?**
`localStorage` can only store strings. Saving an array/object directly converts it to `"[object Object]"` — meaningless. `JSON.stringify` serialises the data to a JSON string for storage. `JSON.parse` deserialises the string back to the original structure when reading.

---

**Q20. What happens to `sessionStorage` when you open a new tab?**
Each tab gets its own **independent** `sessionStorage`. A new tab does NOT inherit the `sessionStorage` of the original tab — it starts empty. This is by design: different tabs = different sessions.

---

**Q21. When should you use cookies over localStorage?**
When data needs to be **sent to the server automatically** with every HTTP request (auth tokens, session IDs), when you need a specific **expiry date**, when you need domain or path scoping, or when you need the `Secure` (HTTPS only) or `HttpOnly` (JS-inaccessible) security flags.

---

**Q22. What is an `HttpOnly` cookie and why is it important for security?**
An `HttpOnly` cookie is invisible to JavaScript — `document.cookie` does not include it. The browser sends it to the server with every request, but client-side scripts cannot read or steal it. Even if an XSS attack runs malicious JS on your page, it cannot steal `HttpOnly` tokens. It is the most secure way to handle auth tokens.

---

### 13.4 Timers (Q23–Q26)

**Q23. What is the difference between `setTimeout` and `setInterval`?**

- `setTimeout(fn, ms)` — runs `fn` **once** after `ms` milliseconds
- `setInterval(fn, ms)` — runs `fn` **repeatedly** every `ms` milliseconds until cleared
  Both are asynchronous — code after them runs immediately while the timer operates in the background.

---

**Q24. How do you implement a self-stopping repeating timer?**
Use recursive `setTimeout` — schedule the next call inside the callback. This gives you the ability to conditionally stop and also ensures the next delay starts after the callback finishes (unlike `setInterval` which fires on a fixed clock regardless of execution time):

```js
function repeat() {
  doWork()
  if (shouldContinue) setTimeout(repeat, 1000)
}
setTimeout(repeat, 1000)
```

---

**Q25. What is a memory leak with `setInterval`?**
If `clearInterval` is never called, the interval continues firing even after the elements it references are removed from the DOM. The callback holds references to those elements preventing garbage collection. Always store the interval ID and call `clearInterval(id)` when the feature is unmounted or no longer needed.

---

**Q26. What does `setTimeout(fn, 0)` do? Does it run immediately?**
No. It queues `fn` in the event queue to run after the **current call stack is empty** — meaning after all synchronous code in the current execution finishes. Output of `console.log('A'); setTimeout(fn, 0); console.log('B')` is always: `A`, `B`, then `fn`. Used to defer code to the next event loop iteration.

---

### 13.5 Mixed / Tricky (Q27–Q35)

**Q27. `element.remove()` vs `parent.removeChild(element)` — difference?**
Both remove the element from the DOM. `.remove()` is modern — called directly on the target, no parent reference needed. `removeChild()` is legacy — requires a reference to the parent. Prefer `.remove()` in new code.

---

**Q28. What is `classList.toggle` and why is it better than add + remove?**
`toggle('name')` adds the class if absent, removes it if present — in one call. Using `add`/`remove` separately requires first calling `contains` to check the current state, then branching. `toggle` is the standard pattern for all binary UI states (dark mode, open/close, active/inactive).

---

**Q29. Why is `textContent` safer than `innerHTML` for user input?**
`textContent` treats everything as a plain string — HTML characters like `<` and `>` are escaped and displayed literally, never parsed. `innerHTML` parses its value as HTML, meaning a user could inject `<script>alert('XSS')</script>` and execute arbitrary code. Always use `textContent` for any content from users.

---

**Q30. 1000 `<li>` items — most efficient way to handle click on all of them?**
Event Delegation. One listener on the parent `<ul>`. When any `<li>` is clicked, it bubbles to `<ul>`. Check `evt.target.tagName === 'LI'` to confirm a list item triggered it. This uses 1 listener instead of 1000, uses less memory, and auto-covers future items.

---

**Q31. What is `JSON.stringify` and `JSON.parse`? When are they used?**

- `JSON.stringify(value)` — converts JS object/array to a JSON string. Use before saving to localStorage or sending to a server.
- `JSON.parse(string)` — converts a JSON string back to JS object/array. Use after reading from localStorage or receiving a JSON response.

---

**Q32. What is the difference between `evt.target` and `this` inside a listener?**

- `evt.target` — the element that **originally triggered** the event (the innermost clicked element)
- `this` — the element the **listener is attached to**

In event delegation: listener is on `<ul>` (`this`), but user clicked `<li>` (`evt.target`). They are different.

---

**Q33. What will this output and why?**

```js
console.log('Start')
setTimeout(function () {
  console.log('Timeout')
}, 0)
console.log('End')
```

**Output: `Start` → `End` → `Timeout`**
Reason: `setTimeout(fn, 0)` queues `fn` in the event queue. JavaScript is single-threaded and finishes all synchronous code first (`Start`, `End`) before checking the event queue. Only then does `Timeout` run.

---

**Q34. How do you make a button that can only be clicked once? (3 methods)**

```js
// Method 1: removeEventListener with named function
function once() {
  console.log('Clicked')
  btn.removeEventListener('click', once)
}
btn.addEventListener('click', once)

// Method 2: disable the button after click
btn.addEventListener('click', function () {
  console.log('Clicked')
  this.disabled = true
})

// Method 3: { once: true } option — auto-removes after first fire (modern)
btn.addEventListener(
  'click',
  function () {
    console.log('Clicked')
  },
  { once: true },
)
```

---

**Q35. `localStorage.clear()` vs `localStorage.removeItem(key)` — difference?**

- `removeItem(key)` — deletes only the named key-value pair, all other data intact
- `clear()` — wipes **every** key-value pair for the entire origin — your whole app's stored data. Use carefully and never call it when you only need to remove one item.

---

## SECTION 14 — Practice Tasks with Answers

---

### Level 1 — Basic

**Task 1:** Change the text of `#heading` to "Welcome to My Page".

**HTML:**

```html
<body>
  <h1 id="heading">Old Heading</h1>
</body>
```

**JS:**

```js
document.querySelector('#heading').textContent = 'Welcome to My Page'
```

---

**Task 2:** Print text of every `<li>` in the console.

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
document.querySelectorAll('li').forEach(function (item) {
  console.log(item.textContent)
})
// Output: Apple, Mango, Banana
```

---

**Task 3:** Update an `<a>` tag's `href` and visible text.

**HTML:**

```html
<body>
  <a href="" id="mainLink">Old Link</a>
</body>
```

**JS:**

```js
const link = document.querySelector('#mainLink')
link.setAttribute('href', 'https://google.com')
link.textContent = 'Visit Google'
```

---

**Task 4:** Change `<img>` src, remove its `alt`, add a `title`.

**HTML:**

```html
<body>
  <img id="hero" src="old.jpg" alt="Old Image" />
</body>
```

**JS:**

```js
const img = document.querySelector('#hero')
img.setAttribute('src', 'https://example.com/new.jpg')
img.removeAttribute('alt')
img.setAttribute('title', 'Hero Image')
```

---

**Task 5:** Use `getElementsByClassName` — count and print all `.card` elements.

**HTML:**

```html
<body>
  <div class="card">Card One</div>
  <div class="card">Card Two</div>
  <div class="card">Card Three</div>
</body>
```

**JS:**

```js
const cards = document.getElementsByClassName('card')
console.log('Total:', cards.length) // 3

Array.from(cards).forEach(function (card) {
  console.log(card.textContent)
})
```

---

### Level 2 — Intermediate

**Task 6:** Append a new `<li>` to end of list, and prepend another to the start.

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

const last = document.createElement('li')
last.textContent = 'Banana'
ul.appendChild(last) // Apple → Mango → Banana

const first = document.createElement('li')
first.textContent = 'Grapes'
ul.prepend(first) // Grapes → Apple → Mango → Banana
```

---

**Task 7:** Add `.highlight` to every even `<li>`.

**HTML:**

```html
<head>
  <style>
    .highlight {
      background: yellow;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <ul>
    <li>One</li>
    <li>Two</li>
    <li>Three</li>
    <li>Four</li>
    <li>Five</li>
    <li>Six</li>
  </ul>
</body>
```

**JS:**

```js
document.querySelectorAll('ul li:nth-child(2n)').forEach(function (item) {
  item.classList.add('highlight')
})
// Two, Four, Six get yellow background
```

---

**Task 8:** Change `fontSize` and `color` of all `<p>` elements.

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
  p.style.color = 'steelblue'
})
```

---

**Task 9:** Real-time character counter — max 200, turns red when over.

**HTML:**

```html
<body>
  <textarea id="msgBox" rows="5" cols="50" placeholder="Write..."></textarea>
  <p>Remaining: <span id="counter" style="font-weight:bold;">200</span></p>
</body>
```

**JS:**

```js
const msgBox = document.querySelector('#msgBox')
const counter = document.querySelector('#counter')

msgBox.addEventListener('input', function () {
  const remaining = 200 - msgBox.value.length
  counter.textContent = remaining
  counter.style.color = remaining < 0 ? 'red' : remaining < 20 ? 'orange' : 'black'
})
```

---

**Task 10:** Click counter with reset.

**HTML:**

```html
<body>
  <h2 id="display">0</h2>
  <button id="inc">Click to Count</button>
  <button id="reset">Reset</button>
</body>
```

**JS:**

```js
const display = document.querySelector('#display')
let count = 0

document.querySelector('#inc').addEventListener('click', function () {
  display.textContent = ++count
})

document.querySelector('#reset').addEventListener('click', function () {
  count = 0
  display.textContent = 0
})
```

---

### Level 3 — Advanced

**Task 11:** To-do list with event delegation + dynamic add.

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
  <input type="text" id="newTask" placeholder="New task..." />
  <button id="addBtn">Add</button>
</body>
```

**JS:**

```js
const todos = document.querySelector('#todos')
const newTask = document.querySelector('#newTask')
const addBtn = document.querySelector('#addBtn')

todos.addEventListener('click', function (evt) {
  if (evt.target.tagName === 'LI') evt.target.classList.toggle('done')
})

addBtn.addEventListener('click', function () {
  const text = newTask.value.trim()
  if (!text) return
  const li = document.createElement('li')
  li.textContent = text
  todos.appendChild(li)
  newTask.value = ''
})
```

---

**Task 12:** Email & password validator with regex and inline errors.

**HTML:**

```html
<body>
  <form id="authForm">
    <input type="text" id="emailInput" placeholder="Email" />
    <small id="emailError" style="color:red;display:none;"></small>
    <input type="password" id="passInput" placeholder="Password" />
    <small id="passError" style="color:red;display:none;"></small>
    <button type="submit">Login</button>
    <p id="result"></p>
  </form>
</body>
```

**JS:**

```js
const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/

document.querySelector('#authForm').addEventListener('submit', function (evt) {
  evt.preventDefault()

  const emailError = document.querySelector('#emailError')
  const passError = document.querySelector('#passError')
  const result = document.querySelector('#result')
  emailError.style.display = passError.style.display = 'none'
  result.textContent = ''

  const email = document.querySelector('#emailInput').value.trim()
  const pass = document.querySelector('#passInput').value.trim()
  let valid = true

  if (!emailRegex.test(email)) {
    emailError.textContent = '❌ Invalid email.'
    emailError.style.display = 'block'
    valid = false
  }
  if (!passRegex.test(pass)) {
    passError.textContent = '❌ Password: 8+ chars, upper, lower, number, special.'
    passError.style.display = 'block'
    valid = false
  }
  if (valid) {
    result.style.color = 'green'
    result.textContent = '✅ Login successful!'
  }
})
```

---

**Task 13:** Countdown from 10 to 0. Red at 3. "Time's Up!" at end.

**HTML:**

```html
<body style="text-align:center;padding:60px;">
  <h1 id="timer" style="font-size:100px;font-family:monospace;">10</h1>
  <p id="status" style="font-size:24px;"></p>
</body>
```

**JS:**

```js
let count = 10
const display = document.querySelector('#timer')
const status = document.querySelector('#status')

const interval = setInterval(function () {
  display.textContent = count
  if (count <= 3 && count > 0) display.style.color = 'red'
  if (count === 0) {
    clearInterval(interval)
    status.textContent = "⏰ Time's Up!"
    status.style.color = 'red'
  }
  count--
}, 1000)
```

---

**Task 14:** Save name + theme to localStorage. Restore on refresh.

**HTML:**

```html
<head>
  <style>
    body.light {
      background: #fff;
      color: #111;
    }
    body.dark {
      background: #1a1a1a;
      color: #eee;
    }
  </style>
</head>
<body class="light">
  <p id="greeting">Hello!</p>
  <input type="text" id="nameInput" placeholder="Your name" />
  <button id="saveBtn">Save</button>
  <button id="toggleTheme">Toggle Theme</button>
  <button id="clearBtn">Clear Data</button>
</body>
```

**JS:**

```js
window.addEventListener('load', function () {
  const raw = localStorage.getItem('userData')
  if (!raw) return
  const data = JSON.parse(raw)
  document.querySelector('#greeting').textContent = 'Welcome back, ' + data.name + '!'
  document.body.classList.remove('light', 'dark')
  document.body.classList.add(data.theme || 'light')
})

document.querySelector('#saveBtn').addEventListener('click', function () {
  const name = document.querySelector('#nameInput').value.trim()
  const theme = document.body.classList.contains('dark') ? 'dark' : 'light'
  if (!name) return
  localStorage.setItem('userData', JSON.stringify({ name, theme }))
  document.querySelector('#greeting').textContent = 'Saved! Hi, ' + name
})

document.querySelector('#toggleTheme').addEventListener('click', function () {
  document.body.classList.toggle('dark')
  document.body.classList.toggle('light')
  const raw = localStorage.getItem('userData')
  if (raw) {
    const data = JSON.parse(raw)
    data.theme = document.body.classList.contains('dark') ? 'dark' : 'light'
    localStorage.setItem('userData', JSON.stringify(data))
  }
})

document.querySelector('#clearBtn').addEventListener('click', function () {
  localStorage.clear()
  document.querySelector('#greeting').textContent = 'Hello!'
  document.querySelector('#nameInput').value = ''
  document.body.classList.remove('dark')
  document.body.classList.add('light')
})
```

---

**Task 15:** Real-time search filter — show matching user cards as you type.

**HTML:**

```html
<body style="padding:20px;">
  <input
    type="text"
    id="searchInput"
    placeholder="Search users..."
    style="padding:8px;width:250px;"
  />
  <p id="noResult" style="color:gray;display:none;">No users found.</p>
  <div id="cards" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;"></div>
</body>
```

**JS:**

```js
const users = [
  { name: 'Mohammad Abdul', city: 'Bhopal' },
  { name: 'Akash', city: 'Delhi' },
  { name: 'Anita', city: 'Pune' },
  { name: 'Sumit', city: 'Mumbai' },
  { name: 'Mohammad Abdulita', city: 'Indore' },
  { name: 'Priya', city: 'Kolkata' },
]

const container = document.querySelector('#cards')
const noResult = document.querySelector('#noResult')

function showUsers(arr) {
  container.innerHTML = ''
  noResult.style.display = arr.length === 0 ? 'block' : 'none'

  arr.forEach(function (user) {
    const card = document.createElement('div')
    card.style.cssText = 'border:1px solid #ccc;border-radius:8px;padding:12px;width:150px;'
    const nameEl = document.createElement('h4')
    nameEl.textContent = user.name
    nameEl.style.margin = '0 0 4px 0'
    const cityEl = document.createElement('p')
    cityEl.textContent = '📍 ' + user.city
    cityEl.style.cssText = 'margin:0;color:gray;font-size:13px;'
    card.appendChild(nameEl)
    card.appendChild(cityEl)
    container.appendChild(card)
  })
}

document.querySelector('#searchInput').addEventListener('input', function () {
  const q = this.value.trim().toLowerCase()
  const filtered = users.filter((u) => u.name.toLowerCase().startsWith(q))
  showUsers(filtered)
})

showUsers(users)
```

---

## SECTION 15 — Quick Reference Cheatsheet

```js
// ─── SELECTING ────────────────────────────────────────────────────
document.querySelector('h1') // First match
document.querySelectorAll('.card') // All matches → NodeList
document.getElementById('myId') // By ID (no #)
document.getElementsByClassName('item') // By class → HTMLCollection (live)

// ─── CONTENT ──────────────────────────────────────────────────────
el.textContent = 'text' // Set plain text (recommended)
el.innerHTML = '<b>bold</b>' // Set HTML markup
el.value // Read from input/textarea/select

// ─── ATTRIBUTES ───────────────────────────────────────────────────
el.getAttribute('href') // Read any attribute
el.setAttribute('href', 'url') // Write/update
el.removeAttribute('disabled') // Delete
el.hasAttribute('disabled') // true / false

// ─── CLASSES ──────────────────────────────────────────────────────
el.classList.add('active')
el.classList.remove('active')
el.classList.toggle('active') // Add if absent, remove if present
el.classList.contains('active') // true / false
el.classList.replace('old', 'new') // Swap

// ─── CREATE & INSERT ──────────────────────────────────────────────
const el = document.createElement('div') // Create in memory
parent.appendChild(el) // Add as last child
parent.prepend(el) // Add as first child
parent.insertBefore(newEl, refEl) // Insert before reference
el.remove() // Remove self (modern)
parent.removeChild(el) // Remove child (legacy)
el.cloneNode(true) // Deep clone

// ─── INLINE STYLES ───────────────────────────────────────────────
el.style.color = 'red'
el.style.backgroundColor = 'yellow' // camelCase — no hyphens
el.style.fontSize = '24px' // Value must be string + unit
el.style.color = '' // Reset to stylesheet default

// ─── TRAVERSAL ────────────────────────────────────────────────────
el.parentElement
el.children // HTMLCollection of child elements
el.firstElementChild / el.lastElementChild
el.nextElementSibling / el.previousElementSibling

// ─── EVENTS ───────────────────────────────────────────────────────
el.addEventListener('click', fn)
el.removeEventListener('click', fn) // Must be same named function ref
el.addEventListener('click', fn, true) // Capture phase
el.addEventListener('click', fn, { once: true }) // Auto-removes after first fire
evt.preventDefault() // Stop default browser action
evt.stopPropagation() // Stop bubbling
evt.target // What was clicked
evt.type // "click", "input", etc.
evt.key // "a", "Enter", "Backspace"
evt.clientX / evt.clientY // Mouse coordinates

// ─── TIMERS ───────────────────────────────────────────────────────
const tId = setTimeout(fn, 2000) // Once after 2s
clearTimeout(tId)
const iId = setInterval(fn, 1000) // Every 1s
clearInterval(iId) // Always clear when done!

// ─── LOCAL STORAGE ────────────────────────────────────────────────
localStorage.setItem('key', 'value')
localStorage.getItem('key') // null if missing
localStorage.removeItem('key')
localStorage.clear() // Wipes ALL keys!

// ─── SESSION STORAGE (same API, tab-scoped) ───────────────────────
sessionStorage.setItem('key', 'value')
sessionStorage.getItem('key')

// ─── JSON (required for objects/arrays in storage) ────────────────
JSON.stringify(obj) // Object/Array → string
JSON.parse(str) // string → Object/Array

// ─── COOKIES ──────────────────────────────────────────────────────
document.cookie = 'name=value'
document.cookie = 'name=val; expires=...'
// Delete: set expires to past
document.cookie = 'name=; expires=Thu, 01 Jan 1970 00:00:00 GMT'
```

---

_Notes compiled from Sheriyan's Coding School — JS Become Developer Part 2_
_Next: Part 3 — Asynchronous JavaScript, Promises, Fetch API_
