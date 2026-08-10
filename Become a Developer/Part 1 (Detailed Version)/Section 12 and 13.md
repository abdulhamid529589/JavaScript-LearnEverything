# JavaScript Part 1 — Sections 12 · 13

**Course:** Sheryians Coding School | **Part:** 1 of 4
**Covers:** Arrays · Objects

[🏠 Master Index](JS_Part1_MASTER_INDEX.md) &nbsp;|&nbsp; [← File 4: Loops · Functions](JS_Part1_S10-11_Loops_Functions.md) &nbsp;|&nbsp; [Next → File 6: Interview Q&A · Tasks · Cheat Sheet](JS_Part1_S14-15_Interviews_Tasks_CheatSheet.md)

---

## 📚 Table of Contents

| #      | Section                         | Subsections                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------ | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **12** | [Arrays](#section-12--arrays)   | [12.1 Creating & Accessing](#121-creating--accessing) · [12.2 push / pop / shift / unshift](#122-push--pop--shift--unshift) · [12.3 splice vs slice](#123-splice-vs-slice) · [12.4 Searching Methods](#124-searching-methods) · [12.5 map](#125-map--transform-each-element) · [12.6 filter](#126-filter--keep-matching-elements) · [12.7 reduce](#127-reduce--combine-to-one-value) · [12.8 forEach](#128-foreach--iterate-for-side-effects) · [12.9 sort & reverse](#129-sort--reverse) · [12.10 flat / join / concat](#1210-flat--join--concat) · [12.11 Destructuring & Spread](#1211-array-destructuring--spread) |
| **13** | [Objects](#section-13--objects) | [13.1 Creating Objects](#131-creating-objects) · [13.2 Accessing & Modifying Properties](#132-accessing--modifying-properties) · [13.3 Optional Chaining & Nullish Coalescing](#133-optional-chaining--nullish-coalescing) · [13.4 Object.keys / values / entries](#134-objectkeys--values--entries) · [13.5 Object.assign & Object.freeze](#135-objectassign--objectfreeze) · [13.6 Object Destructuring & Spread](#136-object-destructuring--spread) · [13.7 Looping Over Objects](#137-looping-over-objects) · [13.8 Shallow vs Deep Clone](#138-shallow-vs-deep-clone)                                             |

---

## Section 12 — Arrays

> **📝 Note:** Arrays are the most-used data structure in JavaScript. They are ordered, dynamic (grow/shrink automatically), can hold mixed types, and come with dozens of powerful built-in methods. Mastering array methods — especially the functional trio `map`/`filter`/`reduce` — is essential for modern JavaScript.

> **💡 Description:** Think of an array as a numbered list. Each item has a position (index) starting from 0. Arrays in JavaScript are actually special objects with numeric keys — this is why `typeof []` returns `"object"`. Because arrays are reference types, assigning an array to another variable copies the reference, not the data.

### 12.1 Creating & Accessing

```js
// ── NOTE ──────────────────────────────────────────────────────
// Arrays use ZERO-BASED indexing — first element is at index 0.
// Accessing a non-existent index returns undefined (no error).
// Arrays are reference types — let b = a copies the address.
// ─────────────────────────────────────────────────────────────

// Array literal (preferred)
let fruits = ['apple', 'banana', 'mango']
//  index:     0         1          2

// Access by index
console.log(fruits[0]) // "apple"  — first
console.log(fruits[2]) // "mango"  — last
console.log(fruits[fruits.length - 1]) // "mango"  — always last (safe)
console.log(fruits[99]) // undefined — no error

// Properties
console.log(fruits.length) // 3

// Modify element
fruits[1] = 'grape'
console.log(fruits) // ["apple", "grape", "mango"]

// Mixed-type arrays (allowed in JS)
let mixed = [42, 'hello', true, null, { id: 1 }, [1, 2]]

// Destructive vs non-destructive — key distinction
// Destructive methods MODIFY the original array
// Non-destructive methods RETURN a new array (original unchanged)
```

### 12.2 push / pop / shift / unshift

> **📝 Note:** `push` and `pop` work at the **END** — O(1) performance (fast). `unshift` and `shift` work at the **BEGINNING** — O(n) performance (slow for large arrays — must re-index all elements). `push`/`unshift` return the new length; `pop`/`shift` return the removed element.

```js
let arr = [2, 3, 4]

// push — add to END → returns new length
let newLen = arr.push(5, 6)
console.log(newLen) // 5 (new length)
console.log(arr) // [2, 3, 4, 5, 6]

// pop — remove from END → returns removed element
let last = arr.pop()
console.log(last) // 6 (removed)
console.log(arr) // [2, 3, 4, 5]

// unshift — add to BEGINNING → returns new length
arr.unshift(0, 1)
console.log(arr) // [0, 1, 2, 3, 4, 5]

// shift — remove from BEGINNING → returns removed element
let first = arr.shift()
console.log(first) // 0 (removed)
console.log(arr) // [1, 2, 3, 4, 5]
```

### 12.3 splice vs slice

> **📝 Note:** These two are among the most confused methods in JavaScript. Memory trick: **splice** is the **destructive** one — it modifies the original (like surgery). **slice** is the **safe** one — it returns a copy and leaves the original untouched (like photocopying).

```js
// ── splice — DESTRUCTIVE — modifies original ──────────────────
// splice(startIndex, deleteCount, ...itemsToInsert)
let a = [1, 2, 3, 4, 5]

let removed = a.splice(1, 2) // start at index 1, remove 2
console.log(removed) // [2, 3] — the removed elements
console.log(a) // [1, 4, 5] — original MODIFIED

a.splice(1, 0, 10, 20) // insert 10, 20 at index 1 (remove 0)
console.log(a) // [1, 10, 20, 4, 5]

a.splice(2, 1, 99) // replace 1 element at index 2 with 99
console.log(a) // [1, 10, 99, 4, 5]

// ── slice — NON-DESTRUCTIVE — returns copy ─────────────────────
// slice(startIndex, endIndex) — endIndex is EXCLUSIVE
let b = [1, 2, 3, 4, 5]

console.log(b.slice(1, 4)) // [2, 3, 4] — indices 1,2,3 (4 excluded)
console.log(b.slice(-2)) // [4, 5] — last 2 elements
console.log(b.slice(1, -1)) // [2, 3, 4] — skip first and last
console.log(b) // [1, 2, 3, 4, 5] — UNCHANGED ✅
```

### 12.4 Searching Methods

```js
let nums = [10, 20, 30, 20, 50, 30]

// indexOf — FIRST occurrence index (-1 if not found)
console.log(nums.indexOf(20)) // 1 (first 20)
console.log(nums.indexOf(20, 2)) // 3 (search from index 2)
console.log(nums.indexOf(99)) // -1 (not found)

// lastIndexOf — LAST occurrence index
console.log(nums.lastIndexOf(30)) // 5 (last 30)

// includes — does value exist? → boolean
console.log(nums.includes(20)) // true
console.log(nums.includes(99)) // false

// find — first ELEMENT matching condition (or undefined)
console.log(nums.find((n) => n > 25)) // 30 (first number > 25)

// findIndex — index of first ELEMENT matching condition (or -1)
console.log(nums.findIndex((n) => n > 25)) // 2 (index of first 30)

// some — does ANY element match? → boolean
console.log(nums.some((n) => n > 40)) // true (50 > 40)

// every — do ALL elements match? → boolean
console.log(nums.every((n) => n > 5)) // true (all > 5)
console.log(nums.every((n) => n > 20)) // false (10 and 20 fail)
```

### 12.5 map — Transform Each Element

> **💡 Description:** `map` creates a **brand new array** by running a callback on every element. The new array is always the SAME LENGTH as the original. The original array is NEVER modified. Think of it as: "transform each item and collect results." It replaces the common pattern of `for` loop + `push`.

```js
// ── NOTE ──────────────────────────────────────────────────────
// map(callback(element, index, array))
// - Always returns new array of SAME length
// - Original array is NEVER changed
// - Callback return value becomes the new element
// - Skips empty slots in sparse arrays
// ─────────────────────────────────────────────────────────────

const nums = [1, 2, 3, 4, 5]

const doubled = nums.map((n) => n * 2)
console.log(doubled) // [2, 4, 6, 8, 10]
console.log(nums) // [1, 2, 3, 4, 5] — UNCHANGED ✅

const squared = nums.map((n) => n ** 2) // [1, 4, 9, 16, 25]
const asStrings = nums.map((n) => String(n)) // ["1","2","3","4","5"]

// Map over objects — most common real-world use
const users = [
  { id: 1, name: 'Harsh', age: 26 },
  { id: 2, name: 'Priya', age: 22 },
  { id: 3, name: 'Rahul', age: 30 },
]

const names = users.map((u) => u.name)
// ["Harsh", "Priya", "Rahul"]

const withGreeting = users.map((u) => ({
  ...u,
  greeting: `Hello, ${u.name}!`,
}))

// With index parameter
const indexed = nums.map((n, i) => `[${i}]: ${n}`)
// ["[0]: 1", "[1]: 2", "[2]: 3", "[3]: 4", "[4]: 5"]
```

### 12.6 filter — Keep Matching Elements

> **📝 Note:** `filter` returns a new array containing only elements for which the callback returns truthy. The new array is the SAME LENGTH or SHORTER than the original. The callback acts as a "test" — return true to keep, false to drop. Original array unchanged.

```js
// ── NOTE ──────────────────────────────────────────────────────
// filter(callback(element, index, array))
// - Returns new array of elements where callback returned truthy
// - New array is shorter than or equal to original length
// - Does NOT transform elements — just decides keep or drop
// ─────────────────────────────────────────────────────────────

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const evens = nums.filter((n) => n % 2 === 0) // [2, 4, 6, 8, 10]
const odds = nums.filter((n) => n % 2 !== 0) // [1, 3, 5, 7, 9]
const bigOnes = nums.filter((n) => n > 5) // [6, 7, 8, 9, 10]
console.log(nums) // [1..10] — UNCHANGED ✅

// Filter objects — most common real-world use
const students = [
  { name: 'Harsh', score: 92 },
  { name: 'Priya', score: 38 },
  { name: 'Rahul', score: 76 },
  { name: 'Anita', score: 45 },
]

const passed = students.filter((s) => s.score >= 40)
// [{ Harsh, 92 }, { Rahul, 76 }, { Anita, 45 }]

const topStudents = students.filter((s) => s.score >= 75)
// [{ Harsh, 92 }, { Rahul, 76 }]

// Search filter (simulating search bar)
const query = 'ra'
const results = students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
// [{ Rahul, 76 }]
```

### 12.7 reduce — Combine to One Value

> **📝 Note:** `reduce` is the most powerful and flexible array method. It processes every element and accumulates a single result. That result can be a number, string, object, array — anything. The accumulator starts with the `initialValue` argument, then gets updated by the callback on each iteration.

```js
// ── NOTE ──────────────────────────────────────────────────────
// reduce(callback(accumulator, current, index, array), initialValue)
// - accumulator: carries the running result between iterations
// - current: current element being processed
// - initialValue: starting value for accumulator (always provide!)
// - Returns: the final accumulated value (any type)
// ─────────────────────────────────────────────────────────────

const nums = [1, 2, 3, 4, 5]

// Sum all elements
const sum = nums.reduce((acc, n) => acc + n, 0)
console.log(sum) // 15

// Product of all elements
const product = nums.reduce((acc, n) => acc * n, 1)
console.log(product) // 120

// Find maximum
const max = nums.reduce((acc, n) => (n > acc ? n : acc), nums[0])
console.log(max) // 5

// Count occurrences — reduce to object
const words = ['apple', 'banana', 'apple', 'cherry', 'banana', 'apple']
const freq = words.reduce((acc, word) => {
  acc[word] = (acc[word] || 0) + 1
  return acc
}, {}) // { apple: 3, banana: 2, cherry: 1 }

// Group by property — reduce to object of arrays
const students = [
  { name: 'Harsh', grade: 'A' },
  { name: 'Priya', grade: 'B' },
  { name: 'Rahul', grade: 'A' },
]
const byGrade = students.reduce((acc, s) => {
  ;(acc[s.grade] = acc[s.grade] || []).push(s.name)
  return acc
}, {}) // { A: ["Harsh","Rahul"], B: ["Priya"] }

// ── Chaining map + filter + reduce ────────────────────────────
const result = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  .filter((n) => n % 2 === 0) // [2, 4, 6, 8, 10]
  .map((n) => n ** 2) // [4, 16, 36, 64, 100]
  .reduce((acc, n) => acc + n, 0) // 220
console.log(result) // 220
```

### 12.8 forEach — Iterate for Side Effects

> **📝 Note:** `forEach` iterates over an array and runs a callback for each element. It **always returns `undefined`** — it is NOT meant to produce a value. Use it for side effects only: logging, DOM updates, sending data. For transforming data, use `map`. Never try to use `forEach`'s return value.

```js
// ── NOTE ──────────────────────────────────────────────────────
// forEach always returns undefined — don't try to use its return value
// Use for: side effects (console.log, DOM update, sending to API)
// Don't use for: transforming data (use map), filtering (use filter)
// Cannot break out of forEach — use for...of with break if needed
// ─────────────────────────────────────────────────────────────

const fruits = ['apple', 'banana', 'mango']

// Basic forEach
fruits.forEach((fruit) => {
  console.log(fruit) // apple, banana, mango
})

// With index
fruits.forEach((fruit, index) => {
  console.log(`${index + 1}. ${fruit}`) // 1. apple, 2. banana, 3. mango
})

// ❌ Trying to use return value — doesn't work
const result = fruits.forEach((f) => f.toUpperCase())
console.log(result) // undefined — forEach always returns undefined

// ✅ Use map for transformation instead
const upper = fruits.map((f) => f.toUpperCase())
console.log(upper) // ["APPLE", "BANANA", "MANGO"]
```

### 12.9 sort & reverse

> **📝 Note:** `sort` and `reverse` are **destructive** — they modify the original array in place. `sort` by default converts elements to strings and sorts alphabetically, which gives WRONG results for numbers. Always provide a numeric comparator `(a, b) => a - b` when sorting numbers.

```js
// ── sort strings — default works ──────────────────────────────
const words = ['banana', 'apple', 'cherry', 'date']
words.sort()
console.log(words) // ["apple", "banana", "cherry", "date"] ✅

// ── sort numbers — MUST provide comparator ─────────────────────
const nums = [10, 2, 100, 21, 3]
nums.sort()
console.log(nums) // [10, 100, 2, 21, 3] ❌ alphabetical order!

nums.sort((a, b) => a - b) // ascending: a-b < 0 means a comes first
console.log(nums) // [2, 3, 10, 21, 100] ✅

nums.sort((a, b) => b - a) // descending: b-a > 0 means b comes first
console.log(nums) // [100, 21, 10, 3, 2] ✅

// ── Sort objects by property ───────────────────────────────────
const users = [
  { name: 'Rahul', age: 30 },
  { name: 'Priya', age: 22 },
  { name: 'Harsh', age: 26 },
]

users.sort((a, b) => a.age - b.age) // youngest first
console.log(users.map((u) => u.name)) // ["Priya", "Harsh", "Rahul"]

users.sort((a, b) => a.name.localeCompare(b.name)) // alphabetical by name
console.log(users.map((u) => u.name)) // ["Harsh", "Priya", "Rahul"]

// ── reverse — reverses array IN PLACE ─────────────────────────
const arr = [1, 2, 3, 4, 5]
arr.reverse()
console.log(arr) // [5, 4, 3, 2, 1] — original modified!

// Non-destructive reverse (create copy first)
const original = [1, 2, 3, 4, 5]
const reversed = [...original].reverse()
console.log(original) // [1, 2, 3, 4, 5] — unchanged ✅
console.log(reversed) // [5, 4, 3, 2, 1]
```

### 12.10 flat / join / concat

```js
// flat — flatten nested arrays
// ── NOTE ──────────────────────────────────────────────────────
// flat(depth) — default depth is 1
// flat(Infinity) — flatten all levels no matter how deep
// ─────────────────────────────────────────────────────────────
;[1, [2, 3], [4, [5, 6]]].flat() // [1, 2, 3, 4, [5, 6]] — 1 level
;[1, [2, 3], [4, [5, 6]]].flat(2) // [1, 2, 3, 4, 5, 6]   — 2 levels
;[1, [2, [3, [4, [5]]]]].flat(Infinity) // [1, 2, 3, 4, 5]       — all levels

// join — array to string
// ── NOTE: opposite of String.split() ─────────────────────────
;['H', 'a', 'r', 's', 'h'].join('') // "Harsh"
;['one', 'two', 'three'].join(', ') // "one, two, three"
;[2024, 1, 15].join('-') // "2024-1-15"
;[1, 2, 3].join(' | ') // "1 | 2 | 3"

// concat — merge arrays (non-destructive)
const a = [1, 2, 3]
const b = [4, 5, 6]
const merged = a.concat(b) // [1, 2, 3, 4, 5, 6]
console.log(a) // [1, 2, 3] — unchanged
// Spread is preferred modern alternative:
const merged2 = [...a, ...b] // same result
```

### 12.11 Array Destructuring & Spread

```js
// ── Array destructuring — extract by POSITION ─────────────────
const [first, second, ...rest] = [10, 20, 30, 40, 50]
console.log(first) // 10
console.log(second) // 20
console.log(rest) // [30, 40, 50]

// Skip elements with empty commas
const [a, , c] = [1, 2, 3] // skip index 1
console.log(a, c) // 1 3

// Default values (used when element is undefined)
const [x = 0, y = 0, z = 0] = [5, 10]
console.log(x, y, z) // 5 10 0

// Elegant variable swap — no temp variable needed
let p = 1,
  q = 2
;[p, q] = [q, p]
console.log(p, q) // 2 1

// Destructure function return value
function getCoords() {
  return [51.5, -0.09]
}
const [lat, lng] = getCoords()
console.log(lat, lng) // 51.5 -0.09

// ── Spread operator with arrays ───────────────────────────────
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

// Shallow copy — independent from original
const copy = [...arr1]
copy.push(99)
console.log(arr1) // [1, 2, 3] — unchanged ✅

// Merge arrays
const merged = [...arr1, ...arr2] // [1, 2, 3, 4, 5, 6]

// Add elements at specific positions
const withExtras = [0, ...arr1, 3.5, ...arr2] // [0,1,2,3,3.5,4,5,6]

// Spread into function arguments
console.log(Math.max(...arr1, ...arr2)) // 6
```

---

## Section 13 — Objects

> **📝 Note:** Objects are the foundation of JavaScript. Almost everything in the language is an object or behaves like one. Objects model real-world entities by grouping related data (properties) and behavior (methods) together. Understanding objects — including copying, iteration, and destructuring — is essential for every JavaScript developer.

> **💡 Description:** If arrays are for ordered lists of similar items (all users, all scores), objects are for representing ONE entity with multiple characteristics (one user with name, age, role). Objects map descriptive keys to values, making data self-documenting.

### 13.1 Creating Objects

> **📝 Note:** The object literal `{}` is the most common and cleanest syntax. ES6 introduced shorthand property names and method shorthand that eliminate repetition. Computed property names (using `[]` inside `{}`) allow dynamic key names.

```js
// Object literal — preferred
const user = {
  name: 'Harsh',
  age: 26,
  isAdmin: true,
  address: { city: 'Bhopal', country: 'India' }, // nested object
  hobbies: ['coding', 'chess'], // array value
  greet() {
    return `Hi, I'm ${this.name}`
  }, // method shorthand
}

// Shorthand property names — when variable name === key name
let name = 'Harsh',
  age = 26
const person = { name, age } // same as { name: name, age: age }
console.log(person) // { name: "Harsh", age: 26 }

// Computed property names — dynamic keys
const field = 'score'
const data = {
  [field]: 92, // key is value of 'field' variable
  [`${field}Label`]: 'Score', // key = "scoreLabel"
}
console.log(data.score) // 92
console.log(data.scoreLabel) // "Score"
```

### 13.2 Accessing & Modifying Properties

> **💡 Description:** Dot notation is the standard — clean and readable. Bracket notation is required when: the key has special characters, the key is stored in a variable, or the key is computed dynamically. Knowing when to use which is a common interview question.

```js
const user = { name: 'Harsh', age: 26, 'first-name': 'Harsh' }

// Dot notation — most common, clean
console.log(user.name) // "Harsh"
console.log(user.age) // 26

// Bracket notation — required for special chars or dynamic keys
console.log(user['first-name']) // "Harsh" (hyphen needs brackets)

// Dynamic property access — only possible with bracket notation
const key = 'age'
console.log(user[key]) // 26 — uses value of variable 'key'
// user.key would look for a property literally named "key" — wrong!

// Nested access
console.log(user.address?.city) // safe nested access

// Add new property
user.phone = '9876543210'

// Update existing property
user.age = 27

// Delete property
delete user.phone
console.log(user.phone) // undefined

// Check if property exists
console.log('name' in user) // true (own + inherited)
console.log(user.hasOwnProperty('name')) // true (own properties only)
console.log(user.hasOwnProperty('toString')) // false (inherited, not own)
```

### 13.3 Optional Chaining & Nullish Coalescing

> **📝 Note:** Optional chaining (`?.`) is an ES2020 feature that safely accesses deeply nested properties. Without it, accessing a property on `null` or `undefined` throws a `TypeError`. With `?.`, it returns `undefined` instead. Use it constantly when working with API responses where properties might not exist.

```js
// Without optional chaining — throws TypeError
const user = null
// user.profile.avatar // ❌ TypeError: Cannot read 'profile' of null

// With optional chaining — safe
console.log(user?.profile?.avatar) // undefined ✅ no error

// Works with methods
const obj = {
  greet() {
    return 'Hi!'
  },
}
console.log(obj?.greet?.()) // "Hi!" ✅
console.log(obj?.missing?.()) // undefined ✅ — missing not called

// Works with array indices
const arr = null
console.log(arr?.[0]) // undefined ✅

// ── Nullish coalescing (??) ───────────────────────────────────
// ── NOTE: || vs ?? ────────────────────────────────────────────
// || uses default for ANY falsy: false, 0, "", null, undefined, NaN
// ?? uses default ONLY for null or undefined
// Use ?? to preserve 0, "", false as valid values

const count = 0
console.log(count || 'no count') // "no count" ❌ — 0 is valid!
console.log(count ?? 'no count') // 0 ✅ — 0 is preserved

// Combine ?. and ?? for safe access with defaults
const city = user?.address?.city ?? 'Unknown city'
const phone = user?.contact?.phone ?? 'No phone provided'
```

### 13.4 Object.keys / values / entries

> **📝 Note:** These three static methods are the standard way to iterate over object data. They are called on `Object` (capital O) itself, not on the object instance. All three return arrays, which means you can chain array methods on top.

```js
const user = { name: 'Harsh', age: 26, city: 'Bhopal', isAdmin: true }

// Object.keys — array of property NAMES (strings)
console.log(Object.keys(user))
// ["name", "age", "city", "isAdmin"]

// Object.values — array of property VALUES
console.log(Object.values(user))
// ["Harsh", 26, "Bhopal", true]

// Object.entries — array of [key, value] PAIRS
console.log(Object.entries(user))
// [["name","Harsh"], ["age",26], ["city","Bhopal"], ["isAdmin",true]]

// ── Practical: iterate with forEach ───────────────────────────
Object.entries(user).forEach(([key, value]) => {
  console.log(`${key}: ${value}`)
})

// ── Practical: count properties ───────────────────────────────
console.log(Object.keys(user).length) // 4

// ── Practical: chain array methods on entries ─────────────────
const stringProps = Object.entries(user)
  .filter(([key, val]) => typeof val === 'string')
  .map(([key, val]) => `${key}=${val}`)
  .join(', ')
console.log(stringProps) // "name=Harsh, city=Bhopal"
```

### 13.5 Object.assign & Object.freeze

```js
// ── Object.assign(target, ...sources) ────────────────────────
// ── NOTE ──────────────────────────────────────────────────────
// Copies properties from source(s) into target — MUTATES target
// Later sources override earlier ones (right-to-left priority)
// Returns the target object
// Use {} as target for non-destructive merge
// ─────────────────────────────────────────────────────────────

const defaults = { theme: 'light', lang: 'en', fontSize: 14 }
const userPrefs = { theme: 'dark', fontSize: 16 }

// Non-destructive merge — use {} as empty target
const merged = Object.assign({}, defaults, userPrefs)
console.log(merged)
// { theme: "dark", lang: "en", fontSize: 16 } — userPrefs overrides defaults
console.log(defaults) // unchanged ✅

// Modern alternative (spread — preferred)
const merged2 = { ...defaults, ...userPrefs } // same result

// ── Object.freeze(obj) ────────────────────────────────────────
// ── NOTE ──────────────────────────────────────────────────────
// Prevents: adding new properties, deleting properties, modifying existing
// SHALLOW only — nested objects inside are still mutable!
// In strict mode, attempts throw TypeError. In non-strict, silently fail.
// ─────────────────────────────────────────────────────────────

const CONFIG = Object.freeze({
  API_URL: 'https://api.example.com',
  MAX_RETRIES: 3,
  settings: { debug: false }, // nested object — NOT frozen!
})

CONFIG.API_URL = 'hacked!' // silently fails — API_URL still original
CONFIG.newKey = 'x' // silently fails — not added
delete CONFIG.MAX_RETRIES // silently fails — not deleted

console.log(CONFIG.API_URL) // "https://api.example.com" ✅
CONFIG.settings.debug = true // WORKS — nested object is not frozen!
console.log(CONFIG.settings.debug) // true ← freeze is shallow
```

### 13.6 Object Destructuring & Spread

> **📝 Note:** Object destructuring extracts properties by **NAME** (unlike array destructuring which uses position). The order of destructured variables doesn't matter. You can rename, provide defaults, and use rest all in the same destructuring statement.

```js
const user = { name: 'Harsh', age: 26, city: 'Bhopal', country: 'India' }

// Basic destructuring — extract by key name
const { name, age } = user
console.log(name) // "Harsh"
console.log(age) // 26

// Rename while destructuring: { originalKey: newName }
const { name: firstName, city: hometown } = user
console.log(firstName) // "Harsh"
console.log(hometown) // "Bhopal"

// Default values (used when property is undefined)
const { phone = 'N/A', role = 'guest' } = user
console.log(phone) // "N/A" — user has no phone property
console.log(role) // "guest"

// Rest in destructuring — collect remaining props
const { city, ...othersWithoutCity } = user
console.log(othersWithoutCity) // { name:"Harsh", age:26, country:"India" }

// Nested object destructuring
const {
  address: { city: homeCity, zip = 'N/A' },
} = {
  address: { city: 'Bhopal' },
}
console.log(homeCity) // "Bhopal"
console.log(zip) // "N/A" — default applied

// Function parameter destructuring — very common in React
function displayCard({ title, description = 'No description', author }) {
  return `${title} by ${author}: ${description}`
}
displayCard({ title: 'JS Notes', author: 'Harsh' })

// ── Object spread ──────────────────────────────────────────────
const base = { a: 1, b: 2 }
const extra = { c: 3, d: 4 }

const copy = { ...base } // shallow copy
const merged = { ...base, ...extra } // { a:1, b:2, c:3, d:4 }
const updated = { ...base, b: 99 } // { a:1, b:99 } — override b
```

### 13.7 Looping Over Objects

```js
const scores = { Math: 92, Science: 85, English: 76, History: 88 }

// for...in — iterates own AND inherited enumerable keys
for (let subject in scores) {
  console.log(`${subject}: ${scores[subject]}`)
}

// Object.entries + forEach (modern, preferred)
Object.entries(scores).forEach(([subject, score]) => {
  const grade = score >= 90 ? 'A' : score >= 75 ? 'B' : 'C'
  console.log(`${subject}: ${score} (${grade})`)
})

// Object.keys + map (transform to array of results)
const labels = Object.keys(scores).map((k) => `${k}: ${scores[k]}`)
console.log(labels.join(', '))
// "Math: 92, Science: 85, English: 76, History: 88"

// Object.values + reduce (aggregate)
const average = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length
console.log(average.toFixed(2)) // "85.25"
```

### 13.8 Shallow vs Deep Clone

> **📝 Note:** This is one of the most important and most frequently asked JavaScript topics. Spread (`{...obj}`) creates a SHALLOW copy — top-level properties are independent, but nested objects/arrays still share references. Changing nested data in the copy AFFECTS the original. Deep clone creates fully independent copies at every level.

```js
const original = {
  name: 'Harsh',
  prefs: { theme: 'dark', fontSize: 14 }, // nested — will be shared!
  tags: ['js', 'css'], // nested — will be shared!
}

// ── Shallow clone (spread) ─────────────────────────────────────
const shallow = { ...original }
shallow.name = 'Sharma' // top-level ✅ — independent
shallow.prefs.theme = 'light' // nested ❌ — changes original too!
shallow.tags.push('html') // nested ❌ — changes original too!
console.log(original.name) // "Harsh" ✅ — top-level independent
console.log(original.prefs.theme) // "light" ❌ — nested was shared!

// ── Deep clone — JSON method ───────────────────────────────────
const original2 = { name: 'Harsh', prefs: { theme: 'dark' } }
const deep = JSON.parse(JSON.stringify(original2))

deep.prefs.theme = 'blue'
console.log(original2.prefs.theme) // "dark" ✅ — fully independent!

// ── NOTE: JSON method limitations ─────────────────────────────
// ❌ Drops: functions, undefined values, Symbol keys
// ❌ Converts: Date objects to strings, NaN/Infinity to null
// ✅ Works for: plain data objects with strings, numbers, booleans, arrays

// ── structuredClone — modern, recommended ─────────────────────
const original3 = { data: [1, 2, 3], info: { count: 3 } }
const deepClone = structuredClone(original3)
deepClone.data.push(4)
deepClone.info.count = 99
console.log(original3.data) // [1, 2, 3] ✅ — unchanged
console.log(original3.info.count) // 3 ✅ — unchanged
// structuredClone handles: arrays, nested objects, Dates, Maps, Sets
```

---

_[🏠 Back to Master Index](JS_Part1_MASTER_INDEX.md) | [← File 4: Loops · Functions](JS_Part1_S10-11_Loops_Functions.md) | [Next → File 6: Interview Q&A · Tasks · Cheat Sheet](JS_Part1_S14-15_Interviews_Tasks_CheatSheet.md)_
