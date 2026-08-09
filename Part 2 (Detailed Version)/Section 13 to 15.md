# JavaScript Part 2 — Sections 13 · 14 · 15

**Course:** Sheriyan's Coding School | **Part:** 2 of 4
**Covers:** Interview Q&A · Practice Tasks · Quick Reference Cheatsheet

---

## 📚 Table of Contents

| #      | Section                                                                    | Subsections                                                                                                                                                                                                                                           |
| ------ | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **13** | [Interview Questions & Answers](#section-13--interview-questions--answers) | [13.1 DOM & Selection Q1–Q8](#131-dom--selection-q1q8) · [13.2 Events Q9–Q17](#132-events-q9q17) · [13.3 Storage Q18–Q22](#133-storage-q18q22) · [13.4 Timers Q23–Q26](#134-timers-q23q26) · [13.5 Mixed / Tricky Q27–Q35](#135-mixed--tricky-q27q35) |
| **14** | [Practice Tasks with Answers](#section-14--practice-tasks-with-answers)    | [Level 1 — Basic (Task 1–5)](#level-1--basic) · [Level 2 — Intermediate (Task 6–10)](#level-2--intermediate) · [Level 3 — Advanced (Task 11–15)](#level-3--advanced)                                                                                  |
| **15** | [Quick Reference Cheatsheet](#section-15--quick-reference-cheatsheet)      | Selecting · Content · Attributes · Classes · DOM · Styles · Events · Timers · Storage                                                                                                                                                                 |

> 💡 **Quick Jump:** Click any link in the table to jump directly to that section.

---

## SECTION 13 — Interview Questions & Answers

> 📝 **Description:**
> These are the most frequently asked JavaScript DOM questions across fresher to 2-year experience interviews. Each answer is written in the precise, confident style that interviewers expect — not too long, technically accurate, and with examples where they add clarity.

---

### 13.1 DOM & Selection (Q1–Q8)

> 📝 **Description:**
> Eight essential questions on the DOM tree, element selection methods, NodeList vs HTMLCollection, and attribute manipulation — asked in almost every front-end interview from fresher to 2-year level.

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

> 📝 **Description:**
> Nine questions covering event listeners, the event object, bubbling, capturing, delegation, and the `input` vs `change` distinction — the most tested topic area in DOM interviews.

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

> 📝 **Description:**
> Five questions on browser storage — localStorage vs sessionStorage vs cookies, JSON serialisation, `HttpOnly` security, and tab-scoping behaviour.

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

> 📝 **Description:**
> Four questions on setTimeout, setInterval, memory leaks from uncleaned intervals, and the classic `setTimeout(fn, 0)` trick question about the event loop.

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

> 📝 **Description:**
> Nine tricky cross-topic questions — output prediction, three ways to make a one-click button, `evt.target` vs `this`, `clear()` vs `removeItem()`, and more. These appear in mid-to-senior interviews to test depth of understanding.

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

> 📝 **Description:**
> Tasks 1–5. Fundamentals: selecting elements, reading and writing text/attributes, looping through NodeLists. Each task is 2–5 lines of JS. Complete these without referencing notes.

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

> 📝 **Description:**
> Tasks 6–10. DOM building, classList, style updates, character counters, and click counters. Require combining 2–3 concepts from earlier sections.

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

> 📝 **Description:**
> Tasks 11–15. Full mini-projects: to-do list with delegation, regex form validator, countdown timer, localStorage theme/name save, and real-time search filter. These are interview take-home task level.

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

> 📝 **Description:**
> A single-page lookup for every method, property, and pattern covered in Part 2. Bookmark this. During a project, when you forget the exact syntax for `classList.replace` or `JSON.stringify`, this is where you look — not Google.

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

---

_← Previous: JS_Part2_Sec10-12 | End of Part 2 — Next: Part 3 Async JS, Promises, Fetch API_
