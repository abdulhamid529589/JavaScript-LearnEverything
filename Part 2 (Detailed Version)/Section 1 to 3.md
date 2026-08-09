# JavaScript Part 2 — Sections 1 · 2 · 3

**Course:** Sheriyan's Coding School | **Part:** 2 of 4
**Covers:** DOM · Selecting Elements · Text, HTML & Attribute Manipulation

---

## 📚 Table of Contents

| #     | Section                                                                                          | Subsections                                                                                                                                                                                                                                                                                                                                                                                     |
| ----- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | [DOM — Document Object Model](#section-1--dom-document-object-model)                             | [1.1 What is the DOM?](#11-what-is-the-dom) · [1.2 Types of Nodes](#12-types-of-nodes) · [1.3 What is DOM Manipulation?](#13-what-is-dom-manipulation)                                                                                                                                                                                                                                          |
| **2** | [Selecting Elements](#section-2--selecting-elements)                                             | [2.1 Methods Overview](#21-methods-overview-table) · [2.2 querySelector](#22-queryselector----select-the-first-match) · [2.3 querySelectorAll](#23-queryselectorall----select-all-matches) · [2.4 getElementById](#24-getelementbyid----legacy-method) · [2.5 getElementsByClassName](#25-getelementsbyclassname----legacy-method) · [2.6 console.dir](#26-inspecting-elements-with-consoledir) |
| **3** | [DOM Manipulation — Text, HTML & Attributes](#section-3--dom-manipulation-text-html--attributes) | [3.1 textContent vs innerText vs innerHTML](#31-textcontent-vs-innertext-vs-innerhtml) · [3.2 getAttribute](#32-getattribute----read-an-attribute) · [3.3 setAttribute](#33-setattribute----set-or-update-an-attribute) · [3.4 removeAttribute](#34-removeattribute----remove-an-attribute) · [3.5 Direct Property Shorthand](#35-direct-property-shorthand)                                    |

> 💡 **Quick Jump:** Click any subsection link in the table to jump directly to it.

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

---

_Next: JS_Part2_Sec4-6 — Dynamic DOM · Styles · Events →_
