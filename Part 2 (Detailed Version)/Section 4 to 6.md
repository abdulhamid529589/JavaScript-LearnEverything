# JavaScript Part 2 — Sections 4 · 5 · 6

**Course:** Sheriyan's Coding School | **Part:** 2 of 4
**Covers:** Dynamic DOM Manipulation · CSS via JS · Events & Event Handling

---

## 📚 Table of Contents

| #     | Section                                                                            | Subsections                                                                                                                                                                                                                                                                                                                                                        |
| ----- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **4** | [Dynamic DOM Manipulation](#section-4--dynamic-dom-manipulation)                   | [4.1 createElement](#41-createelement) · [4.2 appendChild & prepend](#42-appendchild--prepend) · [4.3 insertBefore](#43-insertbefore) · [4.4 Complete Card Example](#44-complete-card-example) · [4.5 Removing Elements](#45-removing-elements)                                                                                                                    |
| **5** | [Style Updates — CSS via JavaScript](#section-5--style-updates-css-via-javascript) | [5.1 .style Direct Inline](#51-style----direct-inline-css) · [5.2 classList add/remove/toggle/contains](#52-classlist----add-remove-toggle-contains) · [5.3 Theme Toggle Example](#53-darklight-theme-toggle)                                                                                                                                                      |
| **6** | [Events & Event Handling](#section-6--events--event-handling)                      | [6.1 What is an Event?](#61-what-is-an-event) · [6.2 addEventListener](#62-addeventlistener-syntax) · [6.3 click](#63-click-event) · [6.4 input](#64-input-event----real-time-typing) · [6.5 change](#65-change-event----dropdowns) · [6.6 mousemove](#66-mousemove-event) · [6.7 keydown](#67-keydown-event) · [6.8 removeEventListener](#68-removeeventlistener) |

> 💡 **Quick Jump:** Click any subsection link in the table to jump directly to it.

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

> ⚠️ **Common Mistake:** If you `appendChild` an element already in the DOM, it is **moved**, not copied. Use `el.cloneNode(true)` to duplicate an element.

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

> ⚠️ **Remember:** CSS property names are **camelCase** in JS. `background-color` → `backgroundColor`. Values are always strings including units: `'24px'` not `24`.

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

> ⚠️ **Common Confusion:** `evt.data` gives only the single character just typed (or `null` on backspace). `element.value` gives the **full current string**. Use `.value` for processing the full input.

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

> ⚠️ **Will not work:** `btn.removeEventListener('click', function() {...})` — every anonymous function is a new object. The reference will never match. Always use a **named function** if you need to remove the listener.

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

---

_← Previous: JS_Part2_Sec1-3 | Next: JS_Part2_Sec7-9 — Event Object · Bubbling · Delegation →_
