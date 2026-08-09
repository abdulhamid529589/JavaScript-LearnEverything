# JavaScript Promises, Callbacks & Async/Await

### Backend Course — Asynchronous JavaScript Complete Guide

**Topic:** Callbacks → Promises → Async/Await
**Level:** Beginner to Intermediate
**For:** Backend Developers, Full-Stack Students, Node.js Learners

---

## Table of Contents

1. [Synchronous vs Asynchronous Execution](#1-synchronous-vs-asynchronous-execution)
2. [The Problem — Blocking the Main Thread](#2-the-problem--blocking-the-main-thread)
3. [Callbacks — The First Solution](#3-callbacks--the-first-solution)
4. [Callback Hell — The Problem with Callbacks](#4-callback-hell--the-problem-with-callbacks)
5. [Error Handling with Callbacks](#5-error-handling-with-callbacks)
6. [Promises — The Modern Solution](#6-promises--the-modern-solution)
7. [Promise Chaining with .then()](#7-promise-chaining-with-then)
8. [Error Handling with Promises](#8-error-handling-with-promises)
9. [Async/Await — The Cleanest Syntax](#9-asyncawait--the-cleanest-syntax)
10. [Error Handling with Async/Await](#10-error-handling-with-asyncawait)
11. [Passing Data Between Functions](#11-passing-data-between-functions)
12. [Complete E-Commerce Order Flow Example](#12-complete-e-commerce-order-flow-example)
13. [When to Use What](#13-when-to-use-what)
14. [Lab Exercises](#14-lab-exercises)
15. [Interview Questions & Answers](#15-interview-questions--answers)
16. [Quick Reference Cheatsheet](#16-quick-reference-cheatsheet)

---

## 1. Synchronous vs Asynchronous Execution

### Synchronous Execution

Code runs **line by line**. The next line cannot start until the current line finishes.

```javascript
function main() {
  console.log('First')
  console.log('Second')
  console.log('Third')
  console.log('Fourth')
}

main()

// Output (always in this order):
// First
// Second
// Third
// Fourth
```

### How Synchronous Execution Works (Thread Model)

JavaScript is **single-threaded** — only one thing can run at a time on the main thread.

```
Main Thread (single lane):

[First log] → executes → done
[Second log] → executes → done
[Third log] → executes → done
[Fourth log] → executes → done

Rule: While one task is running, NOTHING else can run.
```

### Asynchronous Execution

Code does NOT wait for slow operations. It offloads them and continues.

```javascript
console.log('First')
setTimeout(() => console.log('Second - async'), 2000)
console.log('Third') // Runs BEFORE "Second" even though written after

// Output:
// First
// Third
// Second - async  (2 seconds later)
```

### Why Async Matters

```
Synchronous DB call:
Thread waits 5 seconds for database → 5 seconds of FROZEN app
No other user can be served during these 5 seconds

Asynchronous DB call:
Thread offloads DB call → continues other work
DB responds → thread handles the response
App never freezes, other users served normally
```

---

## 2. The Problem — Blocking the Main Thread

### Real-World Scenario: E-Commerce Order Processing

When a user places an order, multiple steps happen:

```javascript
function checkInventory() {
  console.log('Checking the inventory...')
}

function createOrder() {
  console.log('Creating an order...')
}

function chargePayment() {
  console.log('Charging the payment...')
}

function sendInvoice() {
  console.log('Sending the invoice...')
}

// Call them in order
checkInventory()
createOrder()
chargePayment()
sendInvoice()

// Synchronous output:
// Checking the inventory...
// Creating an order...
// Charging the payment...
// Sending the invoice...
```

This works! But these are real-world operations:

- `checkInventory` → database call (network I/O)
- `createOrder` → database write (network I/O)
- `chargePayment` → third-party payment gateway API call
- `sendInvoice` → email service API call

Each could take 1-5 seconds. If run synchronously → app freezes.

### What Happens with setTimeout (Simulating Async I/O)

```javascript
function checkInventory() {
  setTimeout(() => {
    console.log('Checking the inventory...')
  }, 2000) // Simulates 2-second DB call
}

function createOrder() {
  setTimeout(() => {
    console.log('Creating an order...')
  }, 1000) // Simulates 1-second DB write
}

checkInventory()
createOrder()

// Output (WRONG ORDER!):
// Creating an order...     (after 1 second)
// Checking the inventory...  (after 2 seconds)
```

**Problem:** Async operations complete based on time, not call order. We need to ensure inventory is checked BEFORE creating the order.

---

## 3. Callbacks — The First Solution

A **callback** is a function passed as an argument to another function, called when the work is complete.

```javascript
function checkInventory(callback) {
  setTimeout(() => {
    console.log('Checking the inventory...')
    callback() // "I'm done! Run the next thing."
  }, 2000)
}

// Call checkInventory, pass what to do AFTER it finishes
checkInventory(() => {
  console.log('Inventory done!')
})

// Output:
// Checking the inventory...  (after 2 seconds)
// Inventory done!
```

### Full Order Flow with Callbacks

```javascript
function checkInventory(callback) {
  setTimeout(() => {
    console.log('Checking the inventory...')
    callback()
  }, 2000)
}

function createOrder(callback) {
  setTimeout(() => {
    console.log('Creating an order...')
    callback()
  }, 1000)
}

function chargePayment(callback) {
  setTimeout(() => {
    console.log('Charging the payment...')
    callback()
  }, 1500)
}

function sendInvoice(callback) {
  setTimeout(() => {
    console.log('Sending the invoice...')
    callback()
  }, 500)
}

// Execute in correct order using callbacks
checkInventory(() => {
  createOrder(() => {
    chargePayment(() => {
      sendInvoice(() => {
        console.log('All done!')
      })
    })
  })
})

// Output (correct order!):
// Checking the inventory...
// Creating an order...
// Charging the payment...
// Sending the invoice...
// All done!
```

---

## 4. Callback Hell — The Problem with Callbacks

The nested structure above is **Callback Hell** (also called "Pyramid of Doom"):

```javascript
checkInventory(() => {
  // Level 1
  createOrder(() => {
    // Level 2
    chargePayment(() => {
      // Level 3
      sendInvoice(() => {
        // Level 4
        // Real logic here       // Level 5
        // More logic            // Level 6
        // And more...           // Getting worse...
      })
    })
  })
})
```

**Problems with Callback Hell:**

- Code reads right-to-left instead of top-to-bottom
- Extremely hard to debug
- Error handling becomes a nightmare
- Adding new steps requires restructuring everything
- Unmaintainable in large codebases

---

## 5. Error Handling with Callbacks

### Node.js Error-First Callback Convention

In Node.js, the **first parameter** of a callback is always the error:

```javascript
function createOrder(callback) {
  setTimeout(() => {
    const success = false // Simulate failure

    if (!success) {
      // First param = error
      callback(new Error('Order creation failed'), null)
      return
    }

    // First param = null (no error), second param = data
    callback(null, { orderId: '123' })
  }, 1000)
}

// Usage
createOrder((error, data) => {
  if (error) {
    console.log('Error:', error.message)
    return // Stop execution
  }
  console.log('Order created:', data.orderId)
})
```

### Error-First Pattern Rules

```javascript
// Always: (error, data) — error FIRST
callback(null, data) // Success: error is null
callback(new Error('msg'), null) // Failure: error has value

// Caller always checks error first
function myCallback(error, data) {
  if (error) {
    // Handle error, stop here
    return
  }
  // Use data safely — no error
}
```

### Passing Data Through Callbacks

```javascript
function chargePayment(amount, callback) {
  setTimeout(() => {
    const chargedAmount = amount * 1.18 // Add tax
    callback(null, chargedAmount) // Pass result back
  }, 1500)
}

chargePayment(100, (error, chargedAmount) => {
  if (error) return console.log('Payment failed:', error.message)
  console.log('Charged amount:', chargedAmount) // 118
})
```

---

## 6. Promises — The Modern Solution

A **Promise** is a JavaScript object representing the eventual completion (or failure) of an asynchronous operation.

### The Three States of a Promise

```
Promise States:

PENDING    → Operation in progress (initial state)
FULFILLED  → Operation completed successfully (resolve called)
REJECTED   → Operation failed (reject called)

Transitions:
PENDING → FULFILLED  (only once)
PENDING → REJECTED   (only once)
FULFILLED → (cannot change)
REJECTED  → (cannot change)
```

### Creating a Promise

```javascript
function checkInventory() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Checking the inventory...')

      const inStock = true

      if (inStock) {
        resolve({ item: 'Laptop', quantity: 5 }) // Success
      } else {
        reject(new Error('Item out of stock')) // Failure
      }
    }, 2000)
  })
}
```

### The Promise Constructor

```javascript
new Promise((resolve, reject) => {
  // Async work happens here

  // On success:
  resolve(data) // Fulfills the promise with data

  // On failure:
  reject(error) // Rejects the promise with error
})
```

---

## 7. Promise Chaining with .then()

### Basic .then() Usage

```javascript
checkInventory().then((data) => {
  // Called when promise is fulfilled
  console.log('Inventory checked:', data)
})
```

### Chaining Multiple Promises

Instead of nesting callbacks, we **chain** `.then()` calls:

```javascript
function checkInventory() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Checking the inventory...')
      resolve()
    }, 2000)
  })
}

function createOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Creating an order...')
      resolve()
    }, 1000)
  })
}

function chargePayment() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Charging the payment...')
      resolve()
    }, 1500)
  })
}

function sendInvoice() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Sending the invoice...')
      resolve()
    }, 500)
  })
}

// Clean chain — no nesting!
checkInventory()
  .then(createOrder) // Pass function reference, not call
  .then(chargePayment) // Runs after createOrder resolves
  .then(sendInvoice) // Runs after chargePayment resolves
  .then(() => {
    console.log('All done!')
  })

// Output (correct order):
// Checking the inventory...
// Creating an order...
// Charging the payment...
// Sending the invoice...
// All done!
```

### Why `.then(createOrder)` not `.then(createOrder())`?

```javascript
// CORRECT — pass function reference (called when previous resolves)
.then(createOrder)

// WRONG — immediately calls createOrder() and passes its RESULT
.then(createOrder())
```

---

## 8. Error Handling with Promises

### Single .catch() for Entire Chain

```javascript
checkInventory()
  .then(createOrder)
  .then(chargePayment)
  .then(sendInvoice)
  .catch((error) => {
    // Catches ANY error from ANY step above
    console.log('Error caught:', error.message)
  })
```

### Individual .catch() for Specific Steps

```javascript
checkInventory()
  .catch((error) => {
    console.log('Inventory error:', error.message)
    // Can return a value to continue the chain
    // Or throw to stop the chain
  })
  .then(createOrder)
  .catch((error) => {
    console.log('Order error:', error.message)
  })
  .then(chargePayment)
  .then(sendInvoice)
  .catch((error) => {
    console.log('Payment/Invoice error:', error.message)
  })
```

### .finally() — Always Runs

```javascript
checkInventory()
  .then(createOrder)
  .then(chargePayment)
  .then(sendInvoice)
  .catch((error) => {
    console.log('Error:', error.message)
  })
  .finally(() => {
    // Runs whether success or failure
    console.log('Order process complete (success or failure)')
    // Good for: hiding loading spinners, cleanup
  })
```

---

## 9. Async/Await — The Cleanest Syntax

**Async/Await** is **syntactic sugar** over Promises — it makes asynchronous code look synchronous, while still being non-blocking.

### The async Keyword

```javascript
// Regular function
function regularFn() {
  return 'hello'
}

// Async function — automatically returns a Promise
async function asyncFn() {
  return 'hello' // Wrapped in Promise.resolve("hello") automatically
}

asyncFn().then(console.log) // "hello"
```

### The await Keyword

```javascript
async function processOrder() {
  // await pauses THIS function until promise resolves
  // Main thread is NOT blocked — other code can run

  const inventory = await checkInventory() // Waits here
  const order = await createOrder() // Then waits here
  const payment = await chargePayment() // Then waits here
  await sendInvoice() // Then waits here

  console.log('All done!')
}

processOrder()
```

### Why Code Looks Synchronous but ISN'T

```javascript
async function processOrder() {
  console.log('Step 1: start')
  await checkInventory() // Pauses processOrder, NOT the main thread
  console.log('Step 2: after inventory')
  await createOrder() // Pauses processOrder again
  console.log('Step 3: after order')
}

console.log('Before processOrder')
processOrder() // Returns immediately (it's async)
console.log('After processOrder call') // Runs BEFORE steps inside

// Output:
// Before processOrder
// Step 1: start
// After processOrder call   ← Main thread runs this, not blocked!
// Step 2: after inventory   ← After 2 seconds
// Step 3: after order       ← After more time
```

### The Analogy

Think of `await` like this:

- You're in a queue at a government office
- You submit your form and the officer says "go wait in that room"
- You go wait in that room (offloaded from main queue)
- The main queue continues serving others
- When your work is done, you're called back

That's `await` — the function goes to "wait in that room" (event loop queue), freeing the main thread for other requests.

---

## 10. Error Handling with Async/Await

### try/catch for All Errors

```javascript
async function processOrder() {
  try {
    await checkInventory()
    await createOrder()
    await chargePayment()
    await sendInvoice()
    console.log('All done!')
  } catch (error) {
    // Catches any error from any await above
    console.log('Error:', error.message)
  }
}
```

### Individual try/catch for Specific Steps

```javascript
async function processOrder() {
  // Handle inventory separately
  try {
    await checkInventory()
  } catch (error) {
    console.log('Inventory error:', error.message)
    return // Stop if inventory fails
  }

  // Handle order creation separately
  try {
    await createOrder()
  } catch (error) {
    console.log('Order error:', error.message)
    // Maybe retry or fallback logic
    return
  }

  // Handle remaining steps together
  try {
    await chargePayment()
    await sendInvoice()
  } catch (error) {
    console.log('Payment/Invoice error:', error.message)
  }
}
```

### finally with Async/Await

```javascript
async function processOrder() {
  try {
    await checkInventory()
    await createOrder()
    await chargePayment()
    await sendInvoice()
  } catch (error) {
    console.log('Error:', error.message)
  } finally {
    console.log('Process finished') // Always runs
  }
}
```

---

## 11. Passing Data Between Functions

### With Promises (.then)

```javascript
function checkInventory() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ item: 'Laptop', quantity: 5 }) // Pass data
    }, 2000)
  })
}

function createOrder(inventoryData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`Creating order for: ${inventoryData.item}`)
      resolve({ orderId: 'ORD-001', item: inventoryData.item })
    }, 1000)
  })
}

// Data flows through the chain
checkInventory()
  .then((inventoryData) => createOrder(inventoryData))
  .then((orderData) => {
    console.log('Order ID:', orderData.orderId)
  })
```

### With Async/Await

```javascript
async function processOrder() {
  const inventoryData = await checkInventory()
  console.log('In stock:', inventoryData.quantity)

  const orderData = await createOrder(inventoryData)
  console.log('Order created:', orderData.orderId)

  const paymentData = await chargePayment(orderData)
  console.log('Payment:', paymentData.amount)

  await sendInvoice(orderData, paymentData)
  console.log('All done!')
}
```

---

## 12. Complete E-Commerce Order Flow Example

### Full Implementation with Async/Await

```javascript
// ─── Promise-returning functions ───────────────────────────────

function checkInventory(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Checking inventory...')

      const inventory = { 'LAPTOP-01': 5, 'PHONE-01': 0 }
      const quantity = inventory[productId] || 0

      if (quantity > 0) {
        resolve({ productId, quantity })
      } else {
        reject(new Error(`Product ${productId} is out of stock`))
      }
    }, 2000)
  })
}

function createOrder(inventoryData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Creating order...')

      if (!inventoryData) {
        reject(new Error('No inventory data provided'))
        return
      }

      resolve({
        orderId: `ORD-${Date.now()}`,
        productId: inventoryData.productId,
        status: 'created',
      })
    }, 1000)
  })
}

function chargePayment(orderData, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Processing payment...')

      const paymentSuccess = true // Simulate payment gateway

      if (!paymentSuccess) {
        reject(new Error('Payment declined'))
        return
      }

      resolve({
        paymentId: `PAY-${Date.now()}`,
        orderId: orderData.orderId,
        amount,
        status: 'paid',
      })
    }, 1500)
  })
}

function sendInvoice(orderData, paymentData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Sending invoice for order ${orderData.orderId}...`)
      resolve({ emailSent: true })
    }, 500)
  })
}

// ─── Main Order Flow ────────────────────────────────────────────

async function placeOrder(productId, amount) {
  console.log(`\nPlacing order for product: ${productId}`)
  console.log('─'.repeat(40))

  try {
    // Step 1: Check inventory
    const inventoryData = await checkInventory(productId)
    console.log(`✓ ${inventoryData.quantity} units available\n`)

    // Step 2: Create order
    const orderData = await createOrder(inventoryData)
    console.log(`✓ Order created: ${orderData.orderId}\n`)

    // Step 3: Charge payment
    const paymentData = await chargePayment(orderData, amount)
    console.log(`✓ Payment received: $${paymentData.amount}\n`)

    // Step 4: Send invoice
    await sendInvoice(orderData, paymentData)
    console.log(`✓ Invoice sent\n`)

    console.log('Order placed successfully!')
    return { success: true, orderId: orderData.orderId }
  } catch (error) {
    console.log(`✗ Order failed: ${error.message}`)
    return { success: false, error: error.message }
  }
}

// ─── Usage ──────────────────────────────────────────────────────

// Success case
placeOrder('LAPTOP-01', 999)

// Failure case (out of stock)
// placeOrder("PHONE-01", 599);
```

### Expected Output (Success)

```
Placing order for product: LAPTOP-01
────────────────────────────────────────
Checking inventory...
✓ 5 units available

Creating order...
✓ Order created: ORD-1703123456789

Processing payment...
✓ Payment received: $999

Sending invoice for order ORD-1703123456789...
✓ Invoice sent

Order placed successfully!
```

---

## 13. When to Use What

### Decision Guide

```
Which syntax to use?

Callbacks:
  ✓ Working with older Node.js libraries (fs, http)
  ✓ Simple one-off async operations
  ✗ Avoid for complex sequential operations

Promise .then():
  ✓ When you need to chain a few operations
  ✓ When using Promise.all(), Promise.race()
  ✗ Gets complex with error handling per step

Async/Await (RECOMMENDED):
  ✓ Most readable and maintainable
  ✓ Works naturally with try/catch
  ✓ Easiest to debug
  ✓ Default choice for new code
  ✗ Can't use at top level without wrapper (unless Node 14+ with ESM)
```

### When to Use Promise.all()

When multiple async operations can run **simultaneously** (don't depend on each other):

```javascript
// SLOW — sequential (each waits for previous)
const inventory = await checkInventory() // 2s
const userDetails = await fetchUserDetails() // 1s
const recommendations = await getRecommendations() // 1.5s
// Total: 4.5 seconds

// FAST — parallel (all run at same time)
const [inventory, userDetails, recommendations] = await Promise.all([
  checkInventory(), // All start
  fetchUserDetails(), // at the same
  getRecommendations(), // time
])
// Total: max(2s, 1s, 1.5s) = 2 seconds
```

**Use Promise.all when:** operations don't depend on each other.
**Use sequential await when:** each step needs the result of the previous step.

---

## 14. Lab Exercises

### Exercise 1 — Convert Callback to Promise

**Task:** Convert this callback-based function to return a Promise.

```javascript
// Callback version (convert this)
function fetchUser(userId, callback) {
  setTimeout(() => {
    if (!userId) {
      callback(new Error('userId is required'), null)
      return
    }
    callback(null, { id: userId, name: 'John Doe', email: 'john@example.com' })
  }, 1000)
}

// Your Promise version:
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    // Your code here
  })
}

// Test it:
fetchUser('123')
  .then((user) => console.log('User:', user))
  .catch((error) => console.log('Error:', error.message))
```

**Solution:**

```javascript
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) {
        reject(new Error('userId is required'))
        return
      }
      resolve({ id: userId, name: 'John Doe', email: 'john@example.com' })
    }, 1000)
  })
}
```

---

### Exercise 2 — Convert .then() Chain to Async/Await

**Task:** Convert this .then() chain to async/await.

```javascript
// .then() version (convert this)
fetchUser('123')
  .then((user) => fetchUserPosts(user.id))
  .then((posts) => filterPublishedPosts(posts))
  .then((published) => {
    console.log('Published posts:', published.length)
  })
  .catch((error) => {
    console.log('Error:', error.message)
  })

// Your async/await version:
async function getUserPublishedPosts(userId) {
  // Your code here
}
```

**Solution:**

```javascript
async function getUserPublishedPosts(userId) {
  try {
    const user = await fetchUser(userId)
    const posts = await fetchUserPosts(user.id)
    const published = await filterPublishedPosts(posts)
    console.log('Published posts:', published.length)
    return published
  } catch (error) {
    console.log('Error:', error.message)
  }
}
```

---

### Exercise 3 — Handle Multiple Async Operations

**Task:** Fetch user details, their posts, and their friends all at the same time (parallel), then display combined data.

```javascript
async function getUserDashboard(userId) {
  try {
    // Fetch all three in parallel
    const [user, posts, friends] = await Promise.all([
      fetchUser(userId),
      fetchUserPosts(userId),
      fetchUserFriends(userId),
    ])

    return {
      user,
      postCount: posts.length,
      friendCount: friends.length,
    }
  } catch (error) {
    console.log('Dashboard load failed:', error.message)
    return null
  }
}

getUserDashboard('123').then((dashboard) => console.log(dashboard))
```

---

### Exercise 4 — Real Express.js API Route

**Task:** Write a real Express.js route that uses async/await properly.

```javascript
const express = require('express')
const router = express.Router()

// GET /api/orders/:orderId
router.get('/orders/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params

    // These are database calls
    const order = await Order.findById(orderId)

    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    const user = await User.findById(order.userId)
    const items = await OrderItem.find({ orderId })

    res.json({
      order,
      customer: user.name,
      items,
      itemCount: items.length,
    })
  } catch (error) {
    console.error('Error fetching order:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})
```

---

### Exercise 5 — Implement Retry Logic

**Task:** Create a function that retries a failed async operation up to 3 times.

```javascript
async function withRetry(asyncFn, maxRetries = 3) {
  let lastError

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await asyncFn()
      return result // Success — return immediately
    } catch (error) {
      lastError = error
      console.log(`Attempt ${attempt} failed: ${error.message}`)

      if (attempt < maxRetries) {
        // Wait before retry (exponential backoff)
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000))
      }
    }
  }

  throw new Error(`All ${maxRetries} attempts failed. Last error: ${lastError.message}`)
}

// Usage
const result = await withRetry(() => unstableApiCall())
```

---

## 15. Interview Questions & Answers

### Q1: What is the difference between synchronous and asynchronous JavaScript?

**Synchronous:** Code executes line by line. Each line must finish before the next begins. The main thread is blocked during long operations.

**Asynchronous:** Long operations (I/O, network calls, timers) are offloaded from the main thread. The main thread continues other work. When the async operation completes, its callback/continuation runs. JavaScript is single-threaded but achieves concurrency through the event loop.

---

### Q2: What is Callback Hell and how do you avoid it?

**Callback Hell** is deeply nested callback functions that create an unreadable "pyramid of doom":

```javascript
doA(() => {
  doB(() => {
    doC(() => {
      doD(() => {
        /* ... */
      })
    })
  })
})
```

**Solutions:**

- Named functions instead of anonymous inline callbacks
- Promises with `.then()` chaining (flat, readable)
- **Async/Await** (best — looks synchronous, most readable)

---

### Q3: What are the three states of a Promise?

- **Pending:** Initial state, operation in progress
- **Fulfilled/Resolved:** Operation completed successfully (`resolve()` called)
- **Rejected:** Operation failed (`reject()` called)

Once settled (fulfilled or rejected), a Promise's state cannot change.

---

### Q4: What is the difference between .then() and async/await?

Both handle Promises. `async/await` is syntactic sugar over `.then()`:

```javascript
// .then() style
fetchData()
  .then((data) => processData(data))
  .then((result) => console.log(result))
  .catch((error) => console.log(error))

// async/await style (same behavior)
async function run() {
  try {
    const data = await fetchData()
    const result = await processData(data)
    console.log(result)
  } catch (error) {
    console.log(error)
  }
}
```

`async/await` is preferred for readability and easier error handling.

---

### Q5: What is Promise.all() and when would you use it?

`Promise.all([p1, p2, p3])` runs multiple promises **in parallel** and waits for ALL to complete. Returns an array of results. If ANY promise rejects, the whole `Promise.all` rejects.

Use when: multiple async operations are **independent** and can run simultaneously.

```javascript
// Good use case: fetch user data, their posts, and preferences simultaneously
const [user, posts, prefs] = await Promise.all([
  fetchUser(id), // All three start
  fetchPosts(id), // at the same time
  fetchPrefs(id), // saving time
])
```

---

### Q6: What happens if you don't handle a rejected Promise?

In modern Node.js (v15+), an unhandled Promise rejection crashes the process. In browsers, it shows a console error. Always handle rejections with `.catch()` or `try/catch`.

---

### Q7: Can you use await outside an async function?

In older JavaScript: No, `await` can only be used inside `async` functions.

In modern JavaScript (ESM modules, Node.js 14.8+): Yes, **top-level await** is supported in ES modules (`.mjs` files or `"type": "module"` in package.json).

---

### Q8: What is the event loop?

The event loop is what allows JavaScript to perform non-blocking operations despite being single-threaded. It continuously checks:

1. Is the call stack empty?
2. Are there tasks in the callback queue or microtask queue?
3. Move the next task to the call stack to execute

Promises use the **microtask queue** (higher priority than setTimeout callbacks).

---

## 16. Quick Reference Cheatsheet

### Creating a Promise

```javascript
const promise = new Promise((resolve, reject) => {
  // async work
  resolve(data) // success
  reject(error) // failure
})
```

### Consuming a Promise

```javascript
// .then/.catch
promise
  .then((data) => console.log(data))
  .catch((error) => console.log(error))
  .finally(() => console.log('done'))

// async/await
async function fn() {
  try {
    const data = await promise
    console.log(data)
  } catch (error) {
    console.log(error)
  } finally {
    console.log('done')
  }
}
```

### Sequential vs Parallel

```javascript
// Sequential (each waits for previous)
const a = await fetchA()
const b = await fetchB(a.id) // needs A's result

// Parallel (all run at once, don't depend on each other)
const [a, b, c] = await Promise.all([fetchA(), fetchB(), fetchC()])
```

### Promisify a Callback Function

```javascript
// Callback version
fs.readFile("file.txt", (error, data) => { ... });

// Promisified
const readFile = (path) => new Promise((resolve, reject) => {
  fs.readFile(path, (error, data) => {
    if (error) reject(error);
    else resolve(data);
  });
});

// Or use util.promisify (Node.js built-in)
const { promisify } = require("util");
const readFileAsync = promisify(fs.readFile);
const data = await readFileAsync("file.txt");
```

### Promise Utility Methods

```javascript
Promise.all([p1, p2, p3]) // All must resolve, fail fast on any reject
Promise.allSettled([p1, p2]) // Wait for all, collect all results (success or fail)
Promise.race([p1, p2]) // First to settle (resolve or reject) wins
Promise.any([p1, p2]) // First to RESOLVE wins (ignores rejects)
Promise.resolve(value) // Create pre-resolved promise
Promise.reject(error) // Create pre-rejected promise
```

### Error Handling Patterns

```javascript
// Global catch for entire chain
promise.then(a).then(b).then(c).catch(handleAnyError)

// Individual catches
promise
  .catch(handleAError) // handles promise's error
  .then(b)
  .catch(handleBError) // handles b's error
  .then(c)

// Async/await try/catch
async function fn() {
  try {
    await riskyOp()
  } catch (e) {
    handle(e)
  }
}
```

---

_Backend Course — JavaScript Asynchronous Programming Module_
_Next: HTTP module, Express.js middleware, MongoDB with Mongoose (all use async/await)_
