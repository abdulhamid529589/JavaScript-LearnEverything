# JavaScript — Complete Array Methods Reference

> **Course:** JavaScript / Full-Stack Development
> **Topic:** `filter()`, `find()`, `findIndex()`, `some()`, `every()`, `includes()`, `indexOf()`, `flat()`, `flatMap()`, `forEach()`, `sort()`, `slice()`, `splice()`
> **Companion files:** `map()` deep dive · `reduce()` deep dive

---

## 📑 Table of Contents

1. [`filter()` — Select a Subset](#1-filter--select-a-subset)
2. [`find()` — Get the First Match](#2-find--get-the-first-match)
3. [`findIndex()` — Get the Index of the First Match](#3-findindex--get-the-index-of-the-first-match)
4. [`some()` — Does ANY Element Match?](#4-some--does-any-element-match)
5. [`every()` — Does EVERY Element Match?](#5-every--does-every-element-match)
6. [`includes()` — Is This Value in the Array?](#6-includes--is-this-value-in-the-array)
7. [`indexOf()` — Where Is This Value?](#7-indexof--where-is-this-value)
8. [`flat()` — Flatten Nested Arrays](#8-flat--flatten-nested-arrays)
9. [`flatMap()` — Map Then Flatten](#9-flatmap--map-then-flatten)
10. [`forEach()` — Iterate for Side Effects](#10-foreach--iterate-for-side-effects)
11. [`sort()` — Sort an Array](#11-sort--sort-an-array)
12. [`slice()` — Copy a Portion](#12-slice--copy-a-portion)
13. [`splice()` — Insert or Remove In-Place](#13-splice--insert-or-remove-in-place)
14. [Method Chaining — Combining Methods](#14-method-chaining--combining-methods)
15. [Security & Backend Contexts](#15-security--backend-contexts)
16. [Complete Methods Comparison Table](#16-complete-methods-comparison-table)
17. [Interview Questions & Answers](#17-interview-questions--answers)
18. [Quick Reference Cheat Sheet](#18-quick-reference-cheat-sheet)

---

## 1. `filter()` — Select a Subset

### What it does

`filter()` returns a **new array** containing only the elements for which the callback returns `true`. Elements where the callback returns `false` are excluded.

```
Input:  [1, 2, 3, 4, 5, 6]
Filter: keep only even numbers
Output: [2, 4, 6]

Input length:  6
Output length: 3  ← can be LESS than input (or equal, never more)
```

### Syntax

```javascript
const newArray = array.filter(function (currentItem, index, originalArray) {
  return true // keep this element
  return false // discard this element
})
```

### Basic Examples

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Keep only even numbers:
const evens = numbers.filter((n) => n % 2 === 0)
console.log(evens) // [2, 4, 6, 8, 10]

// Keep numbers greater than 5:
const big = numbers.filter((n) => n > 5)
console.log(big) // [6, 7, 8, 9, 10]
```

### Real-World Examples

```javascript
const products = [
  { id: 1, name: 'Laptop', price: 1000, inStock: true, category: 'Electronics' },
  { id: 2, name: 'T-Shirt', price: 20, inStock: false, category: 'Clothing' },
  { id: 3, name: 'Phone', price: 700, inStock: true, category: 'Electronics' },
  { id: 4, name: 'Jeans', price: 50, inStock: true, category: 'Clothing' },
  { id: 5, name: 'Tablet', price: 400, inStock: false, category: 'Electronics' },
]

// Filter: only in-stock items
const available = products.filter((p) => p.inStock)
// [Laptop, Phone, Jeans]

// Filter: electronics under ₹800
const affordableElec = products.filter((p) => p.category === 'Electronics' && p.price < 800)
// [Phone, Tablet]

// Filter: in-stock electronics
const readyElec = products.filter((p) => p.inStock && p.category === 'Electronics')
// [Laptop, Phone]

// Filter: remove an item by ID (used in delete operations in React state):
const removeId = 3
const updated = products.filter((p) => p.id !== removeId)
// Returns all products EXCEPT Phone — common pattern in React!
```

### Removing an Item from State (React Pattern)

```jsx
// ❌ Never mutate state directly
const [cart, setCart] = useState([...]);

// ✅ Use filter() to create new array without the removed item
function removeFromCart(productId) {
  setCart(prev => prev.filter(item => item.id !== productId));
}
```

### `filter()` vs `find()`

```
filter() → Returns ALL matches as an array  (can be empty [])
find()   → Returns FIRST match as a value   (or undefined)

Use filter() when: you expect multiple matches
Use find()   when: you want exactly one match
```

### Key Facts

- Returns a **new array** — original unchanged
- Callback must return a **truthy** or **falsy** value
- If no elements match → returns empty array `[]`
- If all elements match → returns a copy of the full array
- Same length or SHORTER than original, never longer

---

## 2. `find()` — Get the First Match

### What it does

`find()` returns the **first element** for which the callback returns `true`. Once found, it **stops searching**. If nothing matches, it returns `undefined`.

```
Input:  [{ id:1 }, { id:2 }, { id:3 }]
Find:   element with id === 2
Output: { id: 2 }   ← the actual element, not an array
```

### Syntax

```javascript
const element = array.find(function (currentItem, index, originalArray) {
  return true // stop here, return this element
  return false // keep searching
})
```

### Basic Examples

```javascript
const users = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob', role: 'editor' },
  { id: 3, name: 'Carol', role: 'viewer' },
]

// Find user by ID:
const user = users.find((u) => u.id === 2)
console.log(user) // { id: 2, name: 'Bob', role: 'editor' }

// Find user by role:
const admin = users.find((u) => u.role === 'admin')
console.log(admin) // { id: 1, name: 'Alice', role: 'admin' }

// No match → undefined:
const ghost = users.find((u) => u.id === 999)
console.log(ghost) // undefined
```

### Always Handle `undefined`

```javascript
const product = products.find((p) => p.id === searchId)

// ❌ Dangerous — crashes if not found:
console.log(product.name) // TypeError: Cannot read properties of undefined

// ✅ Safe:
if (product) {
  console.log(product.name)
} else {
  console.log('Product not found')
}

// ✅ Modern optional chaining:
console.log(product?.name ?? 'Not found')
```

### `find()` vs `filter()` vs `reduce()` for lookup

```javascript
const data = [{ id: 1 }, { id: 2 }, { id: 3 }]

// find() — returns FIRST element, stops early, returns undefined if not found:
data.find((x) => x.id === 2) // { id: 2 }

// filter() — returns ALL matches as array, scans entire array:
data.filter((x) => x.id === 2) // [{ id: 2 }]   ← wrapped in array

// reduce() index map — build once, then O(1) lookups forever:
const index = data.reduce((acc, x) => {
  acc[x.id] = x
  return acc
}, {})
index[2] // { id: 2 }
```

**Performance note:** `find()` stops at the first match — it's efficient for single lookups. For repeated lookups on a large array, build an index map with `reduce()`.

---

## 3. `findIndex()` — Get the Index of the First Match

### What it does

`findIndex()` is exactly like `find()`, but returns the **index** of the first matching element instead of the element itself. Returns `-1` if not found.

```
Input:  ['a', 'b', 'c', 'd']
Find:   index where value === 'c'
Output: 2
```

### Syntax

```javascript
const index = array.findIndex(callback)
```

### Examples

```javascript
const products = [
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Mouse' },
  { id: 3, name: 'Tablet' },
]

const idx = products.findIndex((p) => p.id === 2)
console.log(idx) // 1  (zero-based index)

const notFound = products.findIndex((p) => p.id === 999)
console.log(notFound) // -1
```

### When to Use `findIndex()`

The main use case is when you need the **position** to update or replace an element in an array (common React state update pattern):

```javascript
// React: Update a specific item in an array state
function updateCartQuantity(cart, productId, newQty) {
  const idx = cart.findIndex((item) => item.id === productId)

  if (idx === -1) return cart // not found, return unchanged

  const updatedCart = [...cart] // copy array (don't mutate)
  updatedCart[idx] = {
    ...updatedCart[idx], // spread existing props
    quantity: newQty, // override quantity
  }
  return updatedCart
}

// Usage:
setCart((prev) => updateCartQuantity(prev, productId, 3))
```

### `find()` vs `findIndex()`

```
find()       → Returns the ELEMENT itself  (or undefined)
findIndex()  → Returns the INDEX of element (or -1)

Use find()      when: you need to work WITH the element
Use findIndex() when: you need to know WHERE the element is (to update/replace it)
```

---

## 4. `some()` — Does ANY Element Match?

### What it does

`some()` checks if **at least one element** in the array satisfies the condition. Returns `true` or `false`. **Stops as soon as it finds a match.**

```
[1, 2, 3, 4, 5].some(n => n > 3)    → true   (4 satisfies it)
[1, 2, 3].some(n => n > 10)         → false  (none satisfy it)
[].some(n => n > 0)                  → false  (empty array)
```

### Syntax

```javascript
const result = array.some(callback) // returns boolean
```

### Examples

```javascript
const cart = [
  { name: 'Laptop', price: 1000, inStock: true },
  { name: 'Mouse', price: 25, inStock: false },
  { name: 'Pad', price: 100, inStock: true },
]

// Is any item out of stock?
const hasOutOfStock = cart.some((item) => !item.inStock)
console.log(hasOutOfStock) // true

// Is there any item over ₹500?
const hasExpensive = cart.some((item) => item.price > 500)
console.log(hasExpensive) // true

// Is there any item over ₹2000?
const hasSuperExpensive = cart.some((item) => item.price > 2000)
console.log(hasSuperExpensive) // false
```

### React Usage

```jsx
function CartWarning({ cart }) {
  const hasOutOfStock = cart.some((item) => !item.inStock)

  return (
    <div>
      {hasOutOfStock && <p className="warning">⚠️ Some items in your cart are out of stock!</p>}
    </div>
  )
}
```

### `some()` vs `every()`

```
some()   → OR logic  → at least ONE must be true → "any"
every()  → AND logic → ALL must be true           → "all"

Analogy:
  some()  = "Does anyone in the class know the answer?" (at least 1)
  every() = "Does everyone in the class know the answer?" (all)
```

---

## 5. `every()` — Does EVERY Element Match?

### What it does

`every()` checks if **ALL elements** satisfy the condition. Returns `true` only if every single element passes. Returns `false` as soon as it finds one that doesn't. Returns `true` for empty arrays (vacuous truth).

```
[2, 4, 6, 8].every(n => n % 2 === 0)   → true  (all are even)
[2, 4, 5, 8].every(n => n % 2 === 0)   → false (5 is not even)
[].every(n => n > 0)                    → true  (empty → vacuously true)
```

### Syntax

```javascript
const result = array.every(callback) // returns boolean
```

### Examples

```javascript
const users = [
  { name: 'Alice', verified: true, age: 25 },
  { name: 'Bob', verified: true, age: 30 },
  { name: 'Carol', verified: false, age: 22 },
]

// Are ALL users verified?
const allVerified = users.every((u) => u.verified)
console.log(allVerified) // false (Carol is not)

// Are ALL users over 18?
const allAdults = users.every((u) => u.age >= 18)
console.log(allAdults) // true

// Form validation — are all required fields filled?
const formFields = [
  { name: 'username', value: 'alice' },
  { name: 'email', value: 'alice@example.com' },
  { name: 'password', value: '' }, // empty!
]

const isFormValid = formFields.every((field) => field.value.trim() !== '')
console.log(isFormValid) // false (password is empty)
```

### React Form Validation

```jsx
function CheckoutButton({ cart }) {
  // Allow checkout only if ALL items are in stock
  const canCheckout = cart.every((item) => item.inStock)

  return (
    <button disabled={!canCheckout}>
      {canCheckout ? 'Proceed to Checkout' : 'Some items unavailable'}
    </button>
  )
}
```

### Short-Circuit Behavior

Both `some()` and `every()` stop early:

```javascript
// some() stops at FIRST true:
;[1, 2, 100, 4, 5].some((n) => {
  console.log('checking', n)
  return n > 50
})
// Logs: checking 1, checking 2, checking 100
// Stops after 100 (first match) — never checks 4 and 5

// every() stops at FIRST false:
;[2, 4, 5, 6].every((n) => {
  console.log('checking', n)
  return n % 2 === 0
})
// Logs: checking 2, checking 4, checking 5
// Stops after 5 (first failure) — never checks 6
```

---

## 6. `includes()` — Is This Value in the Array?

### What it does

`includes()` checks if a specific value exists anywhere in the array. Returns `true` or `false`. Uses strict equality (`===`) for comparison.

```
[1, 2, 3].includes(2)        → true
[1, 2, 3].includes(5)        → false
['a', 'b', 'c'].includes('b')→ true
```

### Syntax

```javascript
array.includes(valueToFind, fromIndex?)
//                           optional: start searching from this index
```

### Examples

```javascript
const roles = ['admin', 'editor', 'viewer']

roles.includes('admin') // true
roles.includes('manager') // false

// Practical: check if user has permission
const userRole = 'editor'
const allowedRoles = ['admin', 'editor']

if (allowedRoles.includes(userRole)) {
  console.log('Access granted')
} else {
  console.log('Access denied')
}

// With fromIndex — search starting at position 2:
;[1, 2, 3, 1, 2]
  .includes(1, 2) // true (finds 1 at index 3)
  [(1, 2, 3, 1, 2)].includes(1, 4) // false (only index 4 which is 2)
```

### `includes()` vs `indexOf()`

```
includes()  → returns boolean (true/false)   → use when: existence check
indexOf()   → returns number (index or -1)   → use when: you need the position

// Modern code uses includes() for readability:
if (arr.includes('admin')) ...          // ✅ clear
if (arr.indexOf('admin') !== -1) ...    // works but verbose
```

### Important: Reference Types

`includes()` uses `===` — for objects, this means reference equality, not deep equality:

```javascript
const obj = { id: 1 }
const arr = [{ id: 1 }, { id: 2 }]

arr.includes(obj) // false! Different object in memory
arr.includes(arr[0]) // true! Same reference

// For objects, use some() instead:
arr.some((item) => item.id === 1) // true ✅
```

---

## 7. `indexOf()` — Where Is This Value?

### What it does

`indexOf()` returns the **index** of the first occurrence of a value. Returns `-1` if not found. Uses strict equality.

```
['a', 'b', 'c', 'b'].indexOf('b')   → 1  (first occurrence)
['a', 'b', 'c'].indexOf('z')        → -1 (not found)
```

### Syntax

```javascript
array.indexOf(valueToFind, fromIndex?)
```

### Examples

```javascript
const fruits = ['apple', 'banana', 'cherry', 'banana']

fruits.indexOf('banana') // 1
fruits.indexOf('banana', 2) // 3 (search from index 2)
fruits.indexOf('grape') // -1

// Check if value exists (older pattern):
if (fruits.indexOf('cherry') !== -1) {
  console.log('Found!')
}

// Modern equivalent:
if (fruits.includes('cherry')) {
  console.log('Found!')
}
```

### `indexOf()` vs `findIndex()`

```
indexOf()    → finds a PRIMITIVE value (string, number)  → exact equality
findIndex()  → finds by CONDITION/CALLBACK               → any logic

// Simple value search:
['a', 'b', 'c'].indexOf('b')            // 1 ✅

// Object search or complex condition:
users.findIndex(u => u.id === 42)        // use findIndex() ✅
users.indexOf({ id: 42 })               // -1 ❌ (reference equality fails)
```

---

## 8. `flat()` — Flatten Nested Arrays

### What it does

`flat()` creates a new array with all sub-array elements "flattened" — merged into the parent array. You can control how many levels deep to flatten.

```
[[1, 2], [3, 4]].flat()           → [1, 2, 3, 4]   (1 level, default)
[1, [2, [3, [4]]]].flat()         → [1, 2, [3, [4]]] (only 1 level)
[1, [2, [3, [4]]]].flat(2)        → [1, 2, 3, [4]]   (2 levels)
[1, [2, [3, [4]]]].flat(Infinity) → [1, 2, 3, 4]     (all levels)
```

### Syntax

```javascript
const flattened = array.flat(depth)
// depth: how many levels to flatten (default: 1)
// Infinity: flatten all levels
```

### Examples

```javascript
// 1 level (default):
const nested1 = [
  [1, 2],
  [3, 4],
  [5, 6],
]
nested1.flat() // [1, 2, 3, 4, 5, 6]

// 2 levels:
const nested2 = [1, [2, [3, [4]]]]
nested2.flat(1) // [1, 2, [3, [4]]]
nested2.flat(2) // [1, 2, 3, [4]]
nested2.flat(Infinity) // [1, 2, 3, 4]

// Remove empty slots:
;[1, , 3].flat() // [1, 3]  ← removes holes
```

### Real-World Use Case

```javascript
// API returns categories, each with a list of products:
const categories = [
  { name: 'Electronics', products: ['Laptop', 'Phone', 'Tablet'] },
  { name: 'Clothing', products: ['Shirt', 'Jeans'] },
]

// Get all products in a flat list:
const allProducts = categories
  .map((cat) => cat.products) // [['Laptop', 'Phone', 'Tablet'], ['Shirt', 'Jeans']]
  .flat() // ['Laptop', 'Phone', 'Tablet', 'Shirt', 'Jeans']

// Shorter with flatMap():
const allProducts2 = categories.flatMap((cat) => cat.products)
// same result
```

---

## 9. `flatMap()` — Map Then Flatten

### What it does

`flatMap()` is a combination of `map()` followed by `flat(1)`. It maps each element and then flattens the result by one level. More efficient than calling `.map().flat()` separately.

```
[1, 2, 3].flatMap(n => [n, n * 2])
= map:     [[1, 2], [2, 4], [3, 6]]
= flat(1): [1, 2, 2, 4, 3, 6]
```

### Syntax

```javascript
const result = array.flatMap(callback)
```

### Examples

```javascript
// Expand each number into a pair [n, n*2]:
;[1, 2, 3].flatMap((n) => [n, n * 2])
// [1, 2, 2, 4, 3, 6]

// Split sentences into words:
const sentences = ['Hello World', 'Good Morning']
const words = sentences.flatMap((s) => s.split(' '))
// ['Hello', 'World', 'Good', 'Morning']

// Get all tags from all posts:
const posts = [
  { title: 'Post 1', tags: ['js', 'react'] },
  { title: 'Post 2', tags: ['css', 'html', 'js'] },
]
const allTags = posts.flatMap((post) => post.tags)
// ['js', 'react', 'css', 'html', 'js']

// Remove duplicates too:
const uniqueTags = [...new Set(posts.flatMap((p) => p.tags))]
// ['js', 'react', 'css', 'html']
```

### `map()` + `flat()` vs `flatMap()`

```javascript
// These are equivalent:
arr.map(fn).flat() // two passes
arr.flatMap(fn) // one pass (more efficient)

// flatMap only flattens ONE level — same as flat(1)
```

---

## 10. `forEach()` — Iterate for Side Effects

### What it does

`forEach()` loops over every element and runs a callback. It **always returns `undefined`**. Use it when you need to perform a side effect for each element but **don't need a transformed array**.

```javascript
const result = [1, 2, 3].forEach((n) => n * 2)
console.log(result) // undefined — forEach returns nothing!
```

### Syntax

```javascript
array.forEach(function (currentItem, index, originalArray) {
  // do something — side effect
  // no need to return anything
})
```

### Examples

```javascript
const users = ['Alice', 'Bob', 'Carol']

// Log each user:
users.forEach((user) => {
  console.log(`Hello, ${user}!`)
})
// Hello, Alice!
// Hello, Bob!
// Hello, Carol!

// Send email to each (simulated):
users.forEach((user) => {
  sendEmail(user, 'Welcome!') // side effect — not collecting return values
})

// Push to external array (unusual but works):
const results = []
;[1, 2, 3].forEach((n) => results.push(n * 2))
console.log(results) // [2, 4, 6]
// But just use map() for this: [1,2,3].map(n => n * 2)
```

### When to Use `forEach()` vs `map()`

```
forEach()  → For SIDE EFFECTS (logging, API calls, DOM updates)
             Returns undefined — you DON'T want the result
             Cannot be chained

map()      → For TRANSFORMATION — you WANT a new array
             Returns a new array — can be chained

// ❌ Wrong tool — using forEach when you need map:
const doubled = [];
[1,2,3].forEach(n => doubled.push(n * 2));   // verbose

// ✅ Right tool:
const doubled = [1,2,3].map(n => n * 2);     // clean

// ✅ Right tool — forEach for side effect:
[1,2,3].forEach(n => console.log(n));        // just logging
```

### `forEach()` cannot be stopped early

```javascript
// You CANNOT break out of forEach:
[1, 2, 3, 4, 5].forEach(n => {
  if (n === 3) break;   // ❌ SyntaxError — break doesn't work in forEach
  console.log(n);
});

// Use for...of if you need to break early:
for (const n of [1, 2, 3, 4, 5]) {
  if (n === 3) break;   // ✅ works
  console.log(n);
}

// Or use find()/some() for early-exit searches
```

---

## 11. `sort()` — Sort an Array

### What it does

`sort()` **mutates the original array** (rare exception among array methods!) and sorts elements in-place. By default, it converts elements to strings and sorts lexicographically (alphabetically).

```
⚠️ IMPORTANT: sort() MUTATES the original array!
```

### Syntax

```javascript
array.sort(compareFunction)
// compareFunction(a, b):
//   return negative → a comes first
//   return positive → b comes first
//   return 0        → order unchanged
```

### Default Sort (Strings)

```javascript
const fruits = ['banana', 'apple', 'cherry', 'date']
fruits.sort()
console.log(fruits) // ['apple', 'banana', 'cherry', 'date']
// Note: original array is MUTATED
```

### Sorting Numbers — The Trap

```javascript
// ❌ Default sort is WRONG for numbers:
;[10, 1, 5, 100, 2]
  .sort()
  [
    // [1, 10, 100, 2, 5]  ← sorted as strings!

    // ✅ Correct — use a compare function:
    (10, 1, 5, 100, 2)
  ].sort((a, b) => a - b)
  [
    // [1, 2, 5, 10, 100]  ← ascending

    (10, 1, 5, 100, 2)
  ].sort((a, b) => b - a)
// [100, 10, 5, 2, 1]  ← descending
```

### Sorting Objects

```javascript
const products = [
  { name: 'Laptop', price: 1000 },
  { name: 'Mouse', price: 25 },
  { name: 'Monitor', price: 300 },
]

// Sort by price ascending:
products.sort((a, b) => a.price - b.price)
// [Mouse(25), Monitor(300), Laptop(1000)]

// Sort by price descending:
products.sort((a, b) => b.price - a.price)
// [Laptop(1000), Monitor(300), Mouse(25)]

// Sort by name alphabetically:
products.sort((a, b) => a.name.localeCompare(b.name))
// [Laptop, Monitor, Mouse]
```

### Avoiding Mutation — Sort a Copy

```javascript
// ✅ Sort without mutating original:
const sorted = [...products].sort((a, b) => a.price - b.price)
// or:
const sorted = products.slice().sort((a, b) => a.price - b.price)

// Original products array is unchanged
```

### Compare Function Logic

```
(a, b) => a - b   → ascending  (negative means a comes first)
(a, b) => b - a   → descending (negative means b comes first)

How it works:
  If a=1, b=2: a - b = -1 (negative) → a (1) comes first → [1, 2] ✅
  If a=2, b=1: a - b = +1 (positive) → b (1) comes first → [1, 2] ✅
  If a=1, b=1: a - b = 0             → order unchanged
```

---

## 12. `slice()` — Copy a Portion

### What it does

`slice()` returns a **new array** containing a portion of the original array. Does NOT mutate the original.

```javascript
array.slice(startIndex, endIndex)
// startIndex: inclusive
// endIndex:   exclusive (not included)
// both are optional
```

### Examples

```javascript
const arr = ['a', 'b', 'c', 'd', 'e']
//            0    1    2    3    4

arr.slice(1, 3) // ['b', 'c']  (index 1 and 2, not 3)
arr.slice(2) // ['c', 'd', 'e']  (from index 2 to end)
arr.slice(-2) // ['d', 'e']  (last 2 elements)
arr.slice() // ['a', 'b', 'c', 'd', 'e']  (full copy)

// Original untouched:
console.log(arr) // ['a', 'b', 'c', 'd', 'e']
```

### Common Use Cases

```javascript
// Paginate an array (page 2, 5 items per page):
const page = 2
const perPage = 5
const pageData = allItems.slice((page - 1) * perPage, page * perPage)

// Get first N items:
const firstThree = arr.slice(0, 3)

// Create a safe copy before sorting (avoids mutation):
const safeCopy = arr.slice()
safeCopy.sort()

// Remove first element without mutating (alternative to shift):
const withoutFirst = arr.slice(1)
```

---

## 13. `splice()` — Insert or Remove In-Place

### What it does

`splice()` **mutates the original array**. It can remove, insert, or replace elements. Returns an array of removed elements.

```javascript
array.splice(startIndex, deleteCount, ...itemsToInsert)
```

### Examples

```javascript
const arr = ['a', 'b', 'c', 'd', 'e']

// Remove 2 elements starting at index 1:
const removed = arr.splice(1, 2)
console.log(removed) // ['b', 'c']
console.log(arr) // ['a', 'd', 'e']  ← MUTATED

// Insert without removing (deleteCount = 0):
arr.splice(1, 0, 'X', 'Y')
console.log(arr) // ['a', 'X', 'Y', 'd', 'e']

// Replace 1 element at index 2:
arr.splice(2, 1, 'Z')
console.log(arr) // ['a', 'X', 'Z', 'd', 'e']
```

### `splice()` vs `slice()`

```
slice()  → NON-MUTATING → returns a COPY of a portion
splice() → MUTATING     → changes original, returns removed elements

Memory trick: spli[c]e = [c]opy (non-mutating)
             spli[c+1]e = mutations (mutating) 😅

Simpler: slice = safe (no mutation), splice = surgical (mutates)
```

---

## 14. Method Chaining — Combining Methods

Array methods that return arrays can be chained. This is one of the most powerful patterns in JavaScript.

```javascript
const orders = [
  { id: 1, user: 'Alice', amount: 500, status: 'delivered', category: 'Electronics' },
  { id: 2, user: 'Bob', amount: 20, status: 'pending', category: 'Clothing' },
  { id: 3, user: 'Alice', amount: 1000, status: 'delivered', category: 'Electronics' },
  { id: 4, user: 'Bob', amount: 150, status: 'cancelled', category: 'Clothing' },
  { id: 5, user: 'Carol', amount: 300, status: 'delivered', category: 'Electronics' },
]

// Total revenue from delivered Electronics orders, sorted descending:
const result = orders
  .filter((o) => o.status === 'delivered') // keep only delivered
  .filter((o) => o.category === 'Electronics') // keep only Electronics
  .sort((a, b) => b.amount - a.amount) // sort by amount desc
  .map((o) => ({
    // reshape for display
    orderId: o.id,
    customer: o.user,
    revenue: `₹${o.amount}`,
  }))

console.log(result)
// [
//   { orderId: 3, customer: 'Alice', revenue: '₹1000' },
//   { orderId: 1, customer: 'Alice', revenue: '₹500'  },
//   { orderId: 5, customer: 'Carol', revenue: '₹300'  }
// ]

// Total of delivered orders:
const total = orders.filter((o) => o.status === 'delivered').reduce((acc, o) => acc + o.amount, 0)
// 1800
```

### Chaining Rules

```
Methods that RETURN an array (can chain more methods after):
  map(), filter(), slice(), flat(), flatMap(), sort(), concat()

Methods that RETURN a non-array (end of chain):
  reduce() → any type
  find()   → element or undefined
  some()   → boolean
  every()  → boolean
  includes()→ boolean
  indexOf() → number
  forEach() → undefined (cannot chain)
```

---

## 15. Security & Backend Contexts

### Input Validation — Filter Dangerous Values

```javascript
// MERN/PERN API: validate incoming array fields
app.post('/api/users/bulk-create', (req, res) => {
  const { users } = req.body

  // Filter out entries with missing required fields:
  const valid = users.filter(
    (u) => u.username && u.email && u.password && u.username.length >= 3 && u.email.includes('@'),
  )

  // Flag invalid entries:
  const invalid = users.filter((u) => !u.username || !u.email || !u.password)

  if (invalid.length > 0) {
    return res.status(400).json({
      error: `${invalid.length} entries failed validation`,
      invalid,
    })
  }

  // Process only valid entries
  db.insertMany(
    'users',
    valid.map((u) => ({
      username: u.username.trim().toLowerCase(),
      email: u.email.trim().toLowerCase(),
      password: bcrypt.hashSync(u.password, 12),
    })),
  )
})
```

### RBAC — Role-Based Access Control

```javascript
const ROLE_PERMISSIONS = {
  admin: ['read', 'write', 'delete', 'admin'],
  editor: ['read', 'write'],
  viewer: ['read'],
}

function checkPermission(userRole, requiredPermission) {
  const perms = ROLE_PERMISSIONS[userRole] || []
  return perms.includes(requiredPermission) // uses includes()
}

// Middleware:
function requirePermission(permission) {
  return (req, res, next) => {
    if (!checkPermission(req.user.role, permission)) {
      return res.status(403).json({ error: 'Insufficient permissions' })
    }
    next()
  }
}

app.delete('/api/posts/:id', requirePermission('delete'), deletePost)
```

### Log Analysis (Pentest / DFIR)

```javascript
const logs = [
  { timestamp: '10:00', ip: '192.168.1.50', event: 'login_fail', user: 'admin' },
  { timestamp: '10:01', ip: '10.0.0.5', event: 'login_success', user: 'alice' },
  { timestamp: '10:02', ip: '192.168.1.50', event: 'login_fail', user: 'admin' },
  { timestamp: '10:03', ip: '192.168.1.50', event: 'login_fail', user: 'admin' },
  { timestamp: '10:04', ip: '172.16.0.10', event: 'file_access', user: 'alice' },
  { timestamp: '10:05', ip: '192.168.1.50', event: 'login_fail', user: 'root' },
]

// Find failed logins:
const failures = logs.filter((l) => l.event === 'login_fail')

// IPs with more than 2 failures (brute force indicator):
const failsByIP = failures.reduce((acc, l) => {
  acc[l.ip] = (acc[l.ip] || 0) + 1
  return acc
}, {})

const bruteForceIPs = Object.entries(failsByIP)
  .filter(([ip, count]) => count > 2)
  .map(([ip]) => ip)

console.log('Suspicious IPs:', bruteForceIPs)
// ['192.168.1.50']

// Was admin targeted?
const adminAttacked = failures.some((l) => l.user === 'admin')
console.log('Admin targeted:', adminAttacked) // true

// Were ALL failures from same IP?
const sameIP = failures.every((l) => l.ip === failures[0].ip)
console.log('All from same IP:', sameIP) // false
```

### Metasploitable Port Data

```javascript
const openPorts = [21, 22, 23, 25, 80, 139, 445, 3306, 5432, 8180]

const CRITICAL_PORTS = [21, 23, 3306, 5432, 445]
const EXPLOIT_DB = {
  21: { service: 'FTP', exploit: 'vsftpd_234_backdoor' },
  23: { service: 'Telnet', exploit: 'cleartext_credentials' },
  3306: { service: 'MySQL', exploit: 'no_root_password' },
  5432: { service: 'PostgreSQL', exploit: 'default_credentials' },
  445: { service: 'SMB', exploit: 'usermap_script' },
}

// Are any critical ports open?
const hasCritical = openPorts.some((p) => CRITICAL_PORTS.includes(p))
console.log('Critical ports open:', hasCritical) // true

// Which critical ports are open?
const exposedCritical = openPorts.filter((p) => CRITICAL_PORTS.includes(p))
console.log('Exposed critical:', exposedCritical) // [21, 23, 3306, 5432, 445]

// Map to exploit info:
const exploitTargets = exposedCritical
  .filter((p) => EXPLOIT_DB[p])
  .map((p) => ({ port: p, ...EXPLOIT_DB[p] }))

console.log('Exploit targets:', exploitTargets)
// [
//   { port: 21,   service: 'FTP',        exploit: 'vsftpd_234_backdoor' },
//   { port: 23,   service: 'Telnet',     exploit: 'cleartext_credentials' },
//   ...
// ]
```

---

## 16. Complete Methods Comparison Table

```
┌─────────────────┬──────────────────────────────┬──────────────────┬─────────────────────┐
│ Method          │ Returns                       │ Mutates?         │ When to Use         │
├─────────────────┼──────────────────────────────┼──────────────────┼─────────────────────┤
│ map()           │ New array (same length)       │ No               │ Transform each item │
│ filter()        │ New array (same or shorter)   │ No               │ Select a subset     │
│ reduce()        │ Any single value              │ No               │ Aggregate / convert │
│ find()          │ Element or undefined          │ No               │ First match         │
│ findIndex()     │ Index number or -1            │ No               │ Position of match   │
│ some()          │ Boolean                       │ No               │ Any element matches?│
│ every()         │ Boolean                       │ No               │ All elements match? │
│ includes()      │ Boolean                       │ No               │ Value exists?       │
│ indexOf()       │ Index or -1                   │ No               │ Index of value      │
│ flat()          │ New flattened array           │ No               │ Flatten nested      │
│ flatMap()       │ New flattened array           │ No               │ Map + flatten       │
│ forEach()       │ undefined                     │ No               │ Side effects only   │
│ sort()          │ Same array (sorted)           │ ⚠️ YES           │ Sort in place       │
│ slice()         │ New partial array             │ No               │ Copy a portion      │
│ splice()        │ Array of removed elements     │ ⚠️ YES           │ Insert/remove items │
└─────────────────┴──────────────────────────────┴──────────────────┴─────────────────────┘

MUTATING METHODS (modify original): sort(), splice(), push(), pop(), shift(), unshift(), reverse()
NON-MUTATING (return new):          map(), filter(), reduce(), find(), findIndex(), some(),
                                    every(), includes(), indexOf(), flat(), flatMap(), slice()
```

---

## 17. Interview Questions & Answers

---

**Q1. What is the difference between `filter()` and `find()`?**

**A:** Both search through an array using a callback, but they differ in return type and behavior:

`filter()` scans the **entire array** and returns a **new array** containing all elements where the callback returns true. Even if only one element matches, you get an array with one element. If nothing matches, you get `[]`.

`find()` returns the **first element** where the callback returns true and then **stops scanning**. If nothing matches, it returns `undefined`, not an array.

Use `filter()` when you expect multiple matches. Use `find()` when you want exactly one record — like looking up a user by ID.

---

**Q2. What is the difference between `some()` and `every()`?**

**A:** Both return booleans, but with opposite logic:

`some()` returns `true` if **at least one** element satisfies the condition (OR logic). It stops as soon as it finds the first match.

`every()` returns `true` only if **all** elements satisfy the condition (AND logic). It stops as soon as it finds the first failure.

Example: checking if a cart has any out-of-stock items → `some()`. Checking if all items in the cart are in stock before checkout → `every()`. Both are efficient because they short-circuit (stop early) rather than always scanning the full array.

---

**Q3. Which array methods mutate the original array? Why does it matter?**

**A:** The mutating methods are `sort()`, `splice()`, `push()`, `pop()`, `shift()`, `unshift()`, and `reverse()`. Most other array methods (`map`, `filter`, `reduce`, `find`, `slice`, etc.) do NOT mutate — they return a new array or value.

It matters critically in React because React state must not be mutated directly — React won't detect the change and won't re-render. For example, calling `state.sort()` directly modifies the array in place, but React won't see it as a new value. The fix is to sort a copy: `[...state].sort(compareFunction)`.

It also matters for functional programming principles — pure functions with no side effects make code more predictable and testable.

---

**Q4. What's the difference between `slice()` and `splice()`?**

**A:** Both deal with portions of an array but are quite different:

`slice(start, end)` is **non-mutating** — it returns a new array containing elements from `start` (inclusive) to `end` (exclusive). The original is unchanged. Use it to copy a portion.

`splice(start, deleteCount, ...items)` **mutates the original array**. It removes `deleteCount` elements starting at `start`, optionally inserts new elements in their place, and returns the removed elements. Use it to insert, remove, or replace elements in-place.

Memory trick: `slice` = safe (no mutation), `splice` = surgical (mutates).

---

**Q5. Why can't you use a `for` loop or `forEach` inside JSX to render a list?**

**A:** JSX expressions must produce a value. A `for` loop is a **statement** — it doesn't return anything, so you can't embed it inside JSX curly braces `{}`.

`forEach()` is a method call (an expression), so it can go inside JSX curly braces — but it always returns `undefined`. React can't render `undefined` as a list.

`map()` is the correct tool because it's a method call that returns a **new array** of elements. React knows how to render an array of JSX elements. That's why `array.map(item => <div key={item.id}>{item.name}</div>)` works perfectly in JSX.

---

**Q6. What is `flatMap()` and when would you use it over `map().flat()`?**

**A:** `flatMap()` applies a callback to each element (like `map()`) and then flattens the result by exactly one level. It's functionally equivalent to `.map().flat(1)` but more efficient because it only makes one pass through the array.

Use `flatMap()` when your `map()` callback returns an array and you want the results merged into a single flat array. Common examples: splitting sentences into words, expanding each item into multiple items, or extracting nested arrays from objects.

Use `.map().flat(depth)` when you need to flatten more than one level deep, since `flatMap()` always flattens by exactly one level.

---

**Q7. What is the difference between `indexOf()` and `findIndex()`?**

**A:** Both return the index of the first match (or -1 if not found), but they work differently:

`indexOf(value)` searches for a **specific primitive value** using strict equality (`===`). It's simple and fast for strings and numbers but fails for objects (since objects are compared by reference, not value).

`findIndex(callback)` uses a **callback function** that can contain any logic. You can search by any condition, making it suitable for objects and complex comparisons.

```javascript
// Simple values → indexOf works:
;['a', 'b', 'c'].indexOf('b') // 1 ✅

// Objects → findIndex required:
users.findIndex((u) => u.email === 'x@x.com') // works ✅
users.indexOf({ email: 'x@x.com' }) // -1 ❌ (reference mismatch)
```

---

**Q8. What does short-circuit evaluation mean in the context of `some()` and `every()`?**

**A:** Short-circuit means the method stops iterating as soon as the final answer is determined, rather than always processing the entire array.

For `some()`: as soon as one element returns `true`, the result is definitely `true` — no need to check the remaining elements. It stops there.

For `every()`: as soon as one element returns `false`, the result is definitely `false` — no need to check further. It stops there.

This is a performance optimization. If you have 10,000 elements and the first one satisfies `some()`, you avoid 9,999 unnecessary iterations. By contrast, `forEach()` and `map()` always process every element.

---

**Q9. How would you remove an item from a React state array?**

**A:** Use `filter()` to create a new array without the item, then update state with `setItems`:

```javascript
function removeItem(id) {
  setItems((prev) => prev.filter((item) => item.id !== id))
}
```

Never use `splice()` on the state array directly — that mutates the original array, which breaks React's immutability requirement and won't trigger a re-render.

---

**Q10. What is the difference between `includes()` and `some()` for checking existence?**

**A:** `includes(value)` checks if a specific **primitive value** exists using strict equality. It's concise and readable for strings and numbers.

`some(callback)` uses a callback and works with any condition, including object properties.

```javascript
const roles = ['admin', 'editor']

// Primitive — includes() is cleaner:
roles.includes('admin') // true ✅ (preferred)
roles.some((r) => r === 'admin') // true ✅ (works but verbose)

// Objects — some() is required:
users.some((u) => u.role === 'admin') // true ✅
users.includes({ role: 'admin' }) // false ❌ (reference mismatch)
```

---

## 18. Quick Reference Cheat Sheet

```
JAVASCRIPT ARRAY METHODS — QUICK REFERENCE
─────────────────────────────────────────────────────────────────────────

SELECTION & SEARCH:
  filter(fn)       → new array of elements where fn returns true
  find(fn)         → first element where fn returns true  (or undefined)
  findIndex(fn)    → index of first match                 (or -1)
  includes(val)    → boolean: is val in array?            (strict ===)
  indexOf(val)     → index of first val                   (or -1)

BOOLEAN CHECKS:
  some(fn)         → true if ANY element passes fn  (stops at first true)
  every(fn)        → true if ALL elements pass fn   (stops at first false)

TRANSFORMATION:
  map(fn)          → new array, same length, each element transformed
  flat(depth)      → new flattened array (default depth: 1)
  flatMap(fn)      → map then flat(1) in one pass
  sort(fn)         → ⚠️ MUTATES original — use [...arr].sort(fn)

ITERATION (side effects):
  forEach(fn)      → undefined — loop without collecting result

AGGREGATION:
  reduce(fn, init) → any single value from the entire array

PARTIAL ARRAYS:
  slice(s, e)      → new array, s inclusive to e exclusive (non-mutating)
  splice(s, n, ...)→ ⚠️ MUTATES — removes n items at s, inserts new items

─────────────────────────────────────────────────────────────────────────

DECISION GUIDE:
  Need each element transformed?           → map()
  Need to keep only some elements?         → filter()
  Need ONE specific element?               → find()
  Need WHERE an element is?                → findIndex()
  Need a YES/NO if value exists?           → includes() or some()
  Need to check ALL elements match?        → every()
  Need to accumulate into one value?       → reduce()
  Need to run code for each (no return)?   → forEach()
  Need to flatten nested arrays?           → flat() or flatMap()
  Need to sort?                            → [...arr].sort(compareFn)
  Need a copy of a portion?               → slice()
  Need to insert/remove in-place?          → splice() (⚠️ mutates)

─────────────────────────────────────────────────────────────────────────

CHAINING (all non-mutating methods can chain):
  arr
    .filter(p => p.inStock)
    .sort((a,b) => a.price - b.price)
    .map(p => p.name)
    .slice(0, 5)

REACT STATE PATTERNS:
  Remove:  setItems(prev => prev.filter(i => i.id !== id))
  Update:  setItems(prev => prev.map(i => i.id === id ? {...i, qty:2} : i))
  Add:     setItems(prev => [...prev, newItem])
  Sort:    setItems(prev => [...prev].sort(compareFn))   ← copy first!
─────────────────────────────────────────────────────────────────────────
```

---

_Notes compiled independently from JavaScript course content and real-world patterns. Covers `filter()`, `find()`, `findIndex()`, `some()`, `every()`, `includes()`, `indexOf()`, `flat()`, `flatMap()`, `forEach()`, `sort()`, `slice()`, and `splice()` with practical examples, security contexts, React patterns, and interview preparation. Companion to `map()` and `reduce()` deep dive files._
