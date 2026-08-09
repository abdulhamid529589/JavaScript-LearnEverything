# JavaScript Part 2 — Sections 7 · 8 · 9

**Course:** Sheriyan's Coding School | **Part:** 2 of 4
**Covers:** Event Object · Bubbling & Capturing · Event Delegation

---

## 📚 Table of Contents

| #     | Section                                                             | Subsections                                                                                                                                                                                             |
| ----- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **7** | [Event Object](#section-7--event-object)                            | [7.1 evt.target](#71-evttarget----which-element-triggered-it) · [7.2 evt.type](#72-evttype----what-kind-of-event) · [7.3 evt.preventDefault()](#73-evtpreventdefault----stop-default-browser-behaviour) |
| **8** | [Event Bubbling & Capturing](#section-8--event-bubbling--capturing) | [8.1 Bubbling](#81-event-bubbling) · [8.2 stopPropagation](#82-stoppropagation----stop-the-bubble) · [8.3 Capturing](#83-event-capturing-phase-1)                                                       |
| **9** | [Event Delegation](#section-9--event-delegation)                    | [9.1 Without Delegation](#91-without-delegation----bad-approach) · [9.2 With Delegation](#92-with-delegation----correct-approach)                                                                       |

> 💡 **Quick Jump:** Use the links above to jump directly to any subsection.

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

---

_← Previous: JS_Part2_Sec4-6 | Next: JS_Part2_Sec10-12 →_
