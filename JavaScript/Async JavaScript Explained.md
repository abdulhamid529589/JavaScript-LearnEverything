# JavaScript — How JS Works in the Browser: Sync, Async, Event Loop

> **Course:** Full Stack / JavaScript Fundamentals
> **Topic:** Call Stack · Web APIs · Task Queue · Microtask Queue · Event Loop
> **Importance:** Asked in ~99% of JavaScript interviews

---

## Table of Contents

1. [JavaScript is Single-Threaded](#1-javascript-is-single-threaded)
2. [Synchronous Execution — Line by Line](#2-synchronous-execution--line-by-line)
3. [setTimeout — First Async Example](#3-settimeout--first-async-example)
4. [The Browser Runtime — All Components](#4-the-browser-runtime--all-components)
5. [How setTimeout Works Behind the Scenes](#5-how-settimeout-works-behind-the-scenes)
6. [Why setTimeout(0) Still Runs Last](#6-why-settimeout0-still-runs-last)
7. [Promises — A Different Queue](#7-promises--a-different-queue)
8. [Two Queues — Microtask vs Macrotask](#8-two-queues--microtask-vs-macrotask)
9. [Priority — Microtask Always Wins](#9-priority--microtask-always-wins)
10. [Complete Execution Order Rules](#10-complete-execution-order-rules)
11. [What Goes in Each Queue](#11-what-goes-in-each-queue)
12. [Visual Walkthrough — Full Example](#12-visual-walkthrough--full-example)
13. [Interview Questions — Predict the Output](#13-interview-questions--predict-the-output)
14. [Interview Q&A](#14-interview-qa)

---

## 1. JavaScript is Single-Threaded

JavaScript has **one thread** — the main thread. This means only one piece of code runs at a time. There is no parallel execution within JavaScript itself.

But JavaScript applications need to:

- Fetch data from servers (takes time)
- Wait for timers
- Respond to user events (clicks, keyboard)

If JavaScript blocked the main thread for every operation, the page would freeze.

The solution: **asynchronous execution** — offload slow operations, keep the main thread free, handle results later.

---

## 2. Synchronous Execution — Line by Line

```javascript
console.log('before')
console.log('after')
```

**Output:**

```
before
after
```

JavaScript reads top to bottom. Each line completes before the next one starts. This is **synchronous** (sync) execution.

---

## 3. setTimeout — First Async Example

```javascript
console.log('before')

setTimeout(() => {
  console.log('from timeout')
}, 1000)

console.log('after')
```

**Expected (wrong thinking):**

```
before
from timeout    ← "it's in the middle, should run in middle"
after
```

**Actual output:**

```
before
after
from timeout    ← runs LAST, even though it's in the middle
```

**Now change to 0ms:**

```javascript
setTimeout(() => {
  console.log('from timeout')
}, 0) // ← zero delay!
```

**Actual output is still the same:**

```
before
after
from timeout    ← still runs last, even with 0 delay!
```

This is confusing until you understand what's happening behind the scenes.

---

## 4. The Browser Runtime — All Components

When JavaScript runs in a browser, there are 5 components working together:

```
┌─────────────────────────────────────────────────────────────┐
│                      BROWSER RUNTIME                         │
│                                                              │
│  ┌──────────────┐   ┌──────────────┐   ┌─────────────────┐  │
│  │  JavaScript  │   │   Web APIs   │   │   Task Queues   │  │
│  │   Engine     │   │              │   │                 │  │
│  │              │   │  - Timers    │   │ Microtask Queue │  │
│  │  Call Stack  │   │  - DOM       │   │ Macrotask Queue │  │
│  │  (executes   │   │  - Fetch     │   │                 │  │
│  │   all code)  │   │  - Events    │   │                 │  │
│  └──────────────┘   └──────────────┘   └─────────────────┘  │
│          ↑                                      ↓            │
│          └──────────── Event Loop ──────────────┘            │
│                    (moves tasks from                         │
│                     queues to call stack)                    │
└─────────────────────────────────────────────────────────────┘
```

### Component 1 — Call Stack

Where JavaScript code actually executes. Like a stack of plates — last in, first out. When a function is called, it's pushed onto the stack. When it returns, it's popped off.

### Component 2 — Web APIs

Browser-provided features that handle async work outside the main thread:

- **Timers** — `setTimeout`, `setInterval`
- **DOM events** — click, keypress, scroll
- **Fetch / XHR** — network requests
- **Geolocation, WebSockets, etc.**

These are NOT part of JavaScript itself — they are provided by the browser environment.

### Component 3 — Macrotask Queue (Task Queue / Callback Queue)

A queue of callbacks waiting to be executed. Web API operations put their callbacks here when done.

Examples that go here: `setTimeout`, `setInterval`, DOM events, `fetch` (the final callback)

### Component 4 — Microtask Queue (Job Queue)

A higher-priority queue. Processed completely before the macrotask queue.

Examples that go here: `Promise.then()`, `Promise.catch()`, `Promise.finally()`, `queueMicrotask()`, `MutationObserver`

### Component 5 — Event Loop

A loop that continuously checks:

1. Is the call stack empty?
2. Are there tasks in the queues?
3. If yes to both → pick the next task and push it to the call stack

---

## 5. How setTimeout Works Behind the Scenes

```javascript
console.log('before') // Line 1

setTimeout(() => {
  // Line 2
  console.log('from timeout')
}, 1000)

console.log('after') // Line 3
```

**Step-by-step execution:**

```
Step 1:
  Line 1 → pushed to Call Stack
  Call Stack: [console.log("before")]
  → executes → prints "before"
  → popped from Call Stack
  Call Stack: []

Step 2:
  Line 2 (setTimeout) → pushed to Call Stack
  Call Stack: [setTimeout(..., 1000)]
  → JavaScript engine sees "setTimeout" → async!
  → Hands the timer + callback to Web APIs
  → setTimeout is popped from Call Stack immediately
  Call Stack: []
  Web APIs: [Timer: 1000ms, callback: fn]

Step 3:
  Line 3 → pushed to Call Stack
  Call Stack: [console.log("after")]
  → executes → prints "after"
  → popped
  Call Stack: []

Step 4 (1 second later, in Web APIs):
  Timer completes
  Web APIs → moves callback to Macrotask Queue
  Macrotask Queue: [fn → console.log("from timeout")]

Step 5 (Event Loop):
  Event Loop sees: Call Stack is EMPTY ✓
                   Macrotask Queue has a task ✓
  → Moves callback to Call Stack
  Call Stack: [console.log("from timeout")]
  → executes → prints "from timeout"
  → popped
  Call Stack: []
```

**Final output:**

```
before
after
from timeout
```

---

## 6. Why setTimeout(0) Still Runs Last

Even with `0ms` delay, setTimeout goes through the same path:

```
Call Stack → Web APIs (timer: 0ms) → immediately expires →
Macrotask Queue → Event Loop checks (only when call stack is empty) →
Call Stack → executes
```

The key: **Web API callbacks can only enter the call stack through the event loop, and only when the call stack is completely empty.** All synchronous code runs first, no matter what.

```javascript
setTimeout(() => console.log('timeout'), 0)
console.log('sync')

// Output:
// sync      ← synchronous, runs first
// timeout   ← async, always waits for call stack to be empty
```

---

## 7. Promises — A Different Queue

```javascript
console.log('before')

setTimeout(() => console.log('from timeout'), 0)

Promise.resolve().then(() => console.log('from promise'))

console.log('after')
```

**Output:**

```
before
after
from promise    ← BEFORE timeout!
from timeout
```

Wait — both `setTimeout(0)` and `Promise.resolve()` are async. Why does the promise run before the timeout?

Answer: **They go into different queues with different priorities.**

---

## 8. Two Queues — Microtask vs Macrotask

```
┌─────────────────────────────────────────────────────────┐
│                    TASK QUEUES                           │
│                                                          │
│  ┌────────────────────────────────────────────────┐      │
│  │         MICROTASK QUEUE (Higher Priority)       │      │
│  │                                                 │      │
│  │  Promise.then() callbacks                       │      │
│  │  Promise.catch() callbacks                      │      │
│  │  Promise.finally() callbacks                    │      │
│  │  queueMicrotask()                               │      │
│  │  MutationObserver callbacks                     │      │
│  │  async/await (continuation after await)         │      │
│  └────────────────────────────────────────────────┘      │
│                                                          │
│  ┌────────────────────────────────────────────────┐      │
│  │         MACROTASK QUEUE (Lower Priority)        │      │
│  │                                                 │      │
│  │  setTimeout callbacks                           │      │
│  │  setInterval callbacks                          │      │
│  │  setImmediate (Node.js)                         │      │
│  │  DOM event callbacks (click, keypress, etc.)    │      │
│  │  MessageChannel                                 │      │
│  └────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────┘
```

---

## 9. Priority — Microtask Always Wins

**Event Loop priority rule:**

```
After each macrotask (or when call stack becomes empty):
  1. Run ALL microtasks first (drain the microtask queue completely)
  2. Then run ONE macrotask
  3. Then run ALL microtasks again
  4. Then run ONE macrotask
  5. Repeat
```

This means:

```javascript
setTimeout(() => console.log('timeout 1'), 0)
setTimeout(() => console.log('timeout 2'), 0)
Promise.resolve().then(() => console.log('promise 1'))
Promise.resolve().then(() => console.log('promise 2'))
Promise.resolve().then(() => console.log('promise 3'))

// Output:
// promise 1   ← all microtasks drain first
// promise 2
// promise 3
// timeout 1   ← then macrotasks run
// timeout 2
```

---

## 10. Complete Execution Order Rules

```
Rule 1: Synchronous code runs first, top to bottom
         (everything in the call stack)

Rule 2: The Event Loop only picks tasks when the call stack is EMPTY

Rule 3: Microtask queue has HIGHER priority than macrotask queue

Rule 4: ALL microtasks are drained before ANY macrotask runs

Rule 5: After running one macrotask, ALL microtasks are drained again

Rule 6: This cycle repeats: drain microtasks → one macrotask → drain microtasks → ...
```

### Execution order summary

```
1. All synchronous code
         ↓
2. All microtasks (Promises, etc.)
         ↓
3. One macrotask (setTimeout, etc.)
         ↓
4. All microtasks again
         ↓
5. Next macrotask
         ... and so on
```

---

## 11. What Goes in Each Queue

### Microtask Queue

| API                                | Category  |
| ---------------------------------- | --------- |
| `Promise.then()`                   | Microtask |
| `Promise.catch()`                  | Microtask |
| `Promise.finally()`                | Microtask |
| `async/await` (code after `await`) | Microtask |
| `queueMicrotask(fn)`               | Microtask |
| `MutationObserver` callback        | Microtask |

### Macrotask Queue

| API                               | Category                      |
| --------------------------------- | ----------------------------- |
| `setTimeout(fn, delay)`           | Macrotask                     |
| `setInterval(fn, delay)`          | Macrotask                     |
| `setImmediate(fn)` (Node.js)      | Macrotask                     |
| DOM events (click, keydown, etc.) | Macrotask                     |
| `fetch()` → network completes     | Macrotask (final callback)    |
| `XMLHttpRequest` callbacks        | Macrotask                     |
| `MessageChannel`                  | Macrotask                     |
| `requestAnimationFrame`           | Special (runs before repaint) |

---

## 12. Visual Walkthrough — Full Example

```javascript
console.log('before') // 1

setTimeout(() => console.log('timeout 1'), 0) // 2

Promise.resolve().then(() => console.log('promise 1')) // 3

setTimeout(() => console.log('timeout 2'), 0) // 4

Promise.resolve().then(() => console.log('promise 2')) // 5

console.log('after') // 6
```

**Step-by-step trace:**

```
[SYNC] Line 1: console.log("before")
  Call Stack: [log("before")]
  → prints "before"
  Call Stack: []

[SYNC] Line 2: setTimeout(cb, 0)
  Call Stack: [setTimeout]
  → handed to Web API → timer: 0ms
  → immediately expires
  → callback → Macrotask Queue: [cb1]
  Call Stack: []

[SYNC] Line 3: Promise.resolve().then(cb)
  → promise already resolved
  → .then callback → Microtask Queue: [cb2]

[SYNC] Line 4: setTimeout(cb, 0)
  → Web API → timer: 0ms → expires
  → Macrotask Queue: [cb1, cb3]

[SYNC] Line 5: Promise.resolve().then(cb)
  → Microtask Queue: [cb2, cb4]

[SYNC] Line 6: console.log("after")
  Call Stack: [log("after")]
  → prints "after"
  Call Stack: []

──── Synchronous code done. Call Stack is empty. ────

[EVENT LOOP]: Call Stack empty. Check microtask queue first.
  Microtask Queue: [cb2, cb4]

  → Pull cb2 → Call Stack: [log("promise 1")]
  → prints "promise 1"
  Call Stack: []

  → Microtask Queue still has items? YES → [cb4]
  → Pull cb4 → Call Stack: [log("promise 2")]
  → prints "promise 2"
  Call Stack: []

  → Microtask Queue empty? YES

[EVENT LOOP]: Microtask queue empty. Now run ONE macrotask.
  Macrotask Queue: [cb1, cb3]

  → Pull cb1 → Call Stack: [log("timeout 1")]
  → prints "timeout 1"
  Call Stack: []

  → Check microtask queue: empty

[EVENT LOOP]: Run next macrotask.
  → Pull cb3 → Call Stack: [log("timeout 2")]
  → prints "timeout 2"
  Call Stack: []
```

**Final output:**

```
before
after
promise 1
promise 2
timeout 1
timeout 2
```

---

## 13. Interview Questions — Predict the Output

### Question 1 (Basic)

```javascript
console.log('1')
setTimeout(() => console.log('2'), 0)
console.log('3')
```

**Answer:**

```
1
3
2
```

Reason: sync runs first (1, 3), then macrotask (2).

---

### Question 2 (Promise vs setTimeout)

```javascript
console.log('start')

setTimeout(() => console.log('timeout'), 0)

Promise.resolve().then(() => console.log('promise'))

console.log('end')
```

**Answer:**

```
start
end
promise
timeout
```

Reason: sync (start, end) → microtask (promise) → macrotask (timeout).

---

### Question 3 (Multiple promises)

```javascript
setTimeout(() => console.log('A'), 0)

Promise.resolve()
  .then(() => console.log('B'))
  .then(() => console.log('C'))

setTimeout(() => console.log('D'), 0)
```

**Answer:**

```
B
C
A
D
```

Reason: Both timeouts go to macrotask queue. Both `.then()` chains go to microtask queue. All microtasks drain first (B, then C — because C is queued after B runs). Then macrotasks (A, D).

---

### Question 4 (Tricky chained promises)

```javascript
console.log('1')

Promise.resolve()
  .then(() => {
    console.log('2')
    return Promise.resolve()
  })
  .then(() => console.log('3'))

setTimeout(() => console.log('4'), 0)

Promise.resolve().then(() => console.log('5'))
```

**Answer:**

```
1
2
5
3
4
```

Reason:

- Sync: 1
- Microtask queue initial: [fn→"2", fn→"5"]
- Run fn→"2": prints 2, returns Promise.resolve() → queues fn→"3" as new microtask
- Run fn→"5": prints 5
- Microtask queue now: [fn→"3"]
- Run fn→"3": prints 3
- Microtask queue empty → run macrotask: prints 4

---

### Question 5 (async/await)

```javascript
async function foo() {
  console.log('A')
  await Promise.resolve()
  console.log('B')
}

console.log('start')
foo()
console.log('end')
```

**Answer:**

```
start
A
end
B
```

Reason: `await` suspends the async function and the code after `await` is treated like a `.then()` callback (microtask). So "A" prints synchronously, then the function is suspended, "end" prints synchronously, then "B" runs as a microtask.

---

### Question 6 (Classic interview trap)

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0)
}
```

**Answer:**

```
3
3
3
```

(Not 0, 1, 2!)

Reason: `var` is function-scoped (not block-scoped). The loop finishes synchronously, making `i = 3`. Then all three setTimeout callbacks run and read the same `i`, which is now 3.

**Fix with `let`:**

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0)
}
// Output: 0, 1, 2
```

`let` creates a new binding per iteration.

---

## 14. Interview Q&A

---

**Q1: What is the Event Loop in JavaScript?**

**A:** The Event Loop is a continuously running mechanism that monitors the Call Stack and the task queues. Its job is to move callbacks from the queues into the Call Stack for execution. It checks: is the Call Stack empty? If yes, and if there are tasks in the queues, it takes the next task and pushes it onto the Call Stack. It processes all microtasks (Promise callbacks) before any macrotask (setTimeout callbacks), and after each macrotask it drains the microtask queue completely again.

---

**Q2: What is the difference between the Call Stack and the Task Queue?**

**A:** The Call Stack is where JavaScript code actually executes — it's where functions are pushed when called and popped when they return. Only one function runs at a time because the call stack is single-threaded. The Task Queue (macrotask queue) is a waiting area for callbacks from async operations like timers and events. Callbacks in the queue cannot run until the Call Stack is completely empty. The Event Loop moves tasks from the queue to the Call Stack.

---

**Q3: What is the difference between Microtask Queue and Macrotask Queue?**

**A:** The Microtask Queue holds higher-priority callbacks, primarily from Promises (`.then()`, `.catch()`, `.finally()`) and `queueMicrotask()`. The Macrotask Queue holds lower-priority callbacks from `setTimeout`, `setInterval`, and DOM events. The Event Loop always drains the entire Microtask Queue before picking even one task from the Macrotask Queue. This means no matter how many Promise callbacks are waiting, they all execute before any setTimeout callback gets a chance to run.

---

**Q4: Why does `setTimeout(fn, 0)` still run after synchronous code?**

**A:** Even with a 0ms delay, `setTimeout` is handed to the browser's Web API, which manages the timer. Once the timer expires (immediately for 0ms), the callback is placed in the Macrotask Queue. The Event Loop only pulls tasks from the queue when the Call Stack is completely empty. Since all synchronous code runs on the Call Stack first, the setTimeout callback must wait until all synchronous code finishes before it can be picked up from the queue and executed.

---

**Q5: What are Web APIs? Give examples.**

**A:** Web APIs are browser-provided features that operate outside the JavaScript engine. JavaScript itself doesn't have a built-in timer, network request system, or event system — those are all provided by the browser environment. When you call `setTimeout`, the JavaScript engine delegates the timer management to the Web API. When the timer completes, the Web API places the callback into the Macrotask Queue. Examples: `setTimeout`, `setInterval`, `fetch`, DOM event listeners (`addEventListener`), `XMLHttpRequest`, Geolocation API, WebSockets.

---

**Q6: What is the output order: sync code → Promise → setTimeout?**

**A:** The order is always:

1. All synchronous code (call stack)
2. All microtasks (Promises, async/await continuations)
3. One macrotask (setTimeout)
4. All microtasks again (if any were queued during step 3)
5. Repeat

---

**Q7: What happens to async/await in terms of the event loop?**

**A:** `async/await` is syntactic sugar over Promises. When an `async` function hits an `await`, it suspends at that point and the rest of the function body (after the `await`) is scheduled as a microtask — exactly like a `.then()` callback. The function returns control to its caller, synchronous code continues to run, and when the awaited value resolves, the continuation runs as a microtask (before any setTimeout callbacks).

---

**Q8: Can the microtask queue starve the macrotask queue?**

**A:** Yes. If microtasks continuously queue new microtasks, the macrotask queue will never get a chance to run. For example:

```javascript
function loop() {
  Promise.resolve().then(loop)
}
loop()
setTimeout(() => console.log('never runs'), 0)
```

The microtask queue continuously refills itself, the Event Loop never finishes draining it, and the setTimeout callback never executes. This is called **microtask starvation** of the macrotask queue.

---

## Summary

| Component           | Role                                                              |
| ------------------- | ----------------------------------------------------------------- |
| **Call Stack**      | Where code executes; single-threaded; one thing at a time         |
| **Web APIs**        | Browser features (timers, events, fetch) — work outside JS engine |
| **Macrotask Queue** | setTimeout, setInterval, DOM events — lower priority              |
| **Microtask Queue** | Promise.then, async/await — higher priority                       |
| **Event Loop**      | Moves tasks from queues to call stack when call stack is empty    |

**Priority order within Event Loop:**

```
Synchronous code
    → all microtasks
    → one macrotask
    → all microtasks
    → one macrotask
    → ...
```

> **Key insight:** JavaScript is single-threaded but non-blocking. Async operations are offloaded to the browser's Web APIs. The Event Loop and two-queue system allow JavaScript to handle async work without freezing the main thread — making responsive applications possible.
