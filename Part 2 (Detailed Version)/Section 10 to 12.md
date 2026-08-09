# JavaScript Part 2 — Sections 10 · 11 · 12

**Course:** Sheriyan's Coding School | **Part:** 2 of 4
**Covers:** Forms & Validation · Timers & Intervals · LocalStorage, SessionStorage & Cookies

---

## 📚 Table of Contents

| #      | Section                                                        | Subsections                                                                                                                                                                                                                                                                                                                                               |
| ------ | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **10** | [Forms & Form Validation](#section-10--forms--form-validation) | [10.1 Reading Form Values](#101-reading-form-values) · [10.2 HTML Inline Validation](#102-html-inline-validation) · [10.3 JS Validation](#103-javascript-validation-with-error-messages) · [10.4 Regex Validation](#104-regex-validation) · [10.5 Radio Button Value](#105-radio-button-value)                                                            |
| **11** | [Timers & Intervals](#section-11--timers--intervals)           | [11.1 setTimeout](#111-settimeout----run-once-after-delay) · [11.2 clearTimeout](#112-cleartimeout----cancel-a-pending-timeout) · [11.3 setInterval](#113-setinterval----run-repeatedly) · [11.4 clearInterval](#114-clearinterval----stop-a-running-interval) · [11.5 Countdown](#115-countdown-timer) · [11.6 Progress Bar](#116-download-progress-bar) |
| **12** | [Storage](#section-12--local-storage-session-storage--cookies) | [12.1 Comparison Table](#121-comparison-table) · [12.2 localStorage CRUD](#122-localstorage-crud) · [12.3 Arrays & Objects](#123-arrays--objects-in-localstorage) · [12.4 sessionStorage](#124-sessionstorage) · [12.5 Cookies](#125-cookies) · [12.6 Theme Example](#126-theme-preference-with-localstorage)                                             |

> 💡 **Quick Jump:** Click any subsection link in the table to jump directly to it.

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

---

_← Previous: JS_Part2_Sec7-9 | Next: JS_Part2_Sec13-15 →_
