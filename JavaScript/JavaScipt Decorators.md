# Backend Course — JavaScript/TypeScript Decorators

> **Course:** Backend Development
> **Topic:** Decorators — Concept, Implementation, Real-World Patterns
> **Language:** TypeScript (concepts apply to JavaScript with Babel)
> **Runtime:** Bun (recommended) or Node.js + tsc
> **Practical:** Build custom decorators from scratch, implement role-based auth decorator

---

## Table of Contents

1. [What Are Decorators?](#1-what-are-decorators)
2. [Why Do We Need Them? — The Problem](#2-why-do-we-need-them--the-problem)
3. [Decorator Syntax](#3-decorator-syntax)
4. [How Decorators Work Internally](#4-how-decorators-work-internally)
5. [Method Decorator — Step-by-Step Implementation](#5-method-decorator--step-by-step-implementation)
6. [Project Setup (TypeScript + Bun)](#6-project-setup-typescript--bun)
7. [Example 1: Logging Decorator (`@Log`)](#7-example-1-logging-decorator-log)
8. [Example 2: Authorization Decorator (`@Roles`)](#8-example-2-authorization-decorator-roles)
9. [Parameterized Decorators (Decorator Factories)](#9-parameterized-decorators-decorator-factories)
10. [Where Decorators Can Be Applied](#10-where-decorators-can-be-applied)
11. [Real-World Usage — NestJS Reference](#11-real-world-usage--nestjs-reference)
12. [TC39 Proposal — Current Status](#12-tc39-proposal--current-status)
13. [Common Patterns and Use Cases](#13-common-patterns-and-use-cases)
14. [Security Perspective: Decorator Abuse & Defense](#14-security-perspective-decorator-abuse--defense)
15. [Practical Lab Exercises](#15-practical-lab-exercises)
16. [Interview Questions & Answers](#16-interview-questions--answers)
17. [Quick Reference Cheat Sheet](#17-quick-reference-cheat-sheet)

---

## 1. What Are Decorators?

Decorators are a **design pattern** implemented as **functions** that add behavior to existing code — classes, methods, properties, or parameters — without modifying the code itself.

### The Core Idea

```
Normal Code:
function create() {
    // business logic
}

With Decorator:
@Log
function create() {
    // business logic — UNTOUCHED
}
// @Log adds logging AROUND create(), without touching create()
```

### The `@` Syntax

When you write `@SomeName` above a class or method, JavaScript/TypeScript calls the `SomeName` function and passes the target (class/method) to it as an argument.

```typescript
@Controller('/products') // ← Decorator on CLASS
class ProductController {
  @Post() // ← Decorator on METHOD
  @UseGuards(AuthGuard) // ← Multiple decorators on same method
  @Roles('admin') // ← Decorator with argument
  create(req, res) {
    // ...
  }
}
```

### What Decorators Can Do

- **Enrich** existing code with extra behavior
- **Modify** method behavior (wrap it in another function)
- **Register** metadata (NestJS uses this for routing)
- **Guard** methods (check auth before execution)
- **Log** method calls automatically
- **Validate** inputs before method runs
- **Cache** method results

---

## 2. Why Do We Need Them? — The Problem

### Without Decorators

Imagine you have a `ProductController` with multiple methods and you want to:

1. Log every method call
2. Check if the user is authorized before each method

```typescript
class ProductController {
  create(req) {
    // NOISE: auth check — repeated in EVERY method
    if (!req.user || req.user.role !== 'admin') {
      console.log('Not allowed')
      return
    }
    // NOISE: logging — repeated in EVERY method
    console.log('create method called')

    // Actual business logic
    console.log('Product has been created')
  }

  update(req) {
    // Same auth check AGAIN
    if (!req.user || req.user.role !== 'admin') {
      console.log('Not allowed')
      return
    }
    // Same logging AGAIN
    console.log('update method called')

    // Actual business logic
    console.log('Product has been updated')
  }

  delete(req) {
    // Same auth check AGAIN... copy-paste nightmare
    // ...
  }
}
```

**Problems:**

- Repeated boilerplate in every method
- Logic is mixed — business logic and cross-cutting concerns together
- Hard to maintain (change one thing → update every method)
- Hard to read (which line is actual business logic?)

### With Decorators

```typescript
class ProductController {
  @Log
  @Roles('admin')
  create(req) {
    console.log('Product has been created') // ONLY business logic
  }

  @Log
  @Roles('manager')
  update(req) {
    console.log('Product has been updated') // ONLY business logic
  }
}
```

**Benefits:**

- ✅ No repeated code
- ✅ Business logic is clean and isolated
- ✅ Behavior is **declarative** — readable as documentation
- ✅ Change logging logic in one place → affects all methods
- ✅ Easy to add/remove behavior per method

> **Key Insight:** Decorators separate **cross-cutting concerns** (logging, auth, validation, caching) from **business logic**.

---

## 3. Decorator Syntax

### Basic Usage

```typescript
// @DecoratorName — no arguments
@Log
create() { ... }

// @DecoratorName(args) — with arguments (Decorator Factory)
@Roles('admin', 'manager')
create() { ... }

// Multiple decorators — applied bottom to top (innermost first)
@UseGuards(AuthGuard)   // ← applied second
@Roles('admin')          // ← applied first (closest to method)
create() { ... }
```

### Multiple Decorators Execution Order

```typescript
@A
@B
@C
methodName() { ... }

// Application order: C → B → A (bottom to top)
// Execution order at runtime: A's wrapper → B's wrapper → C's wrapper → method
```

---

## 4. How Decorators Work Internally

### The Core Concept: Method Wrapping

```
BEFORE decorator:
ProductController.create = [original create function]

AFTER @Log decorator is applied:
ProductController.create = [wrapper function] {
    console.log('method called')       // added behavior
    originalCreate.apply(this, args)   // original function called inside
}
```

### Visualized

```
┌─────────────────────────────────────────┐
│         Wrapper Function (@Log)          │
│  ┌───────────────────────────────────┐  │
│  │ 1. console.log('method called')   │  │
│  │ 2. ┌────────────────────────┐     │  │
│  │    │  Original create()     │     │  │
│  │    │  (business logic)      │     │  │
│  │    └────────────────────────┘     │  │
│  │ 3. Return result                  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### The PropertyDescriptor

JavaScript's `Object.defineProperty` uses a **PropertyDescriptor** to describe how a property behaves. A method on a class is just a property with a function as its value.

```typescript
// What TypeScript/JS exposes inside a method decorator:
{
    value: [Function: create],   // ← the actual function
    writable: true,
    enumerable: false,
    configurable: true
}
```

A method decorator receives `descriptor.value` — the original function — and can **replace it** with a new wrapper function by setting `descriptor.value = newFunction`.

---

## 5. Method Decorator — Step-by-Step Implementation

### The Three Parameters

Every method decorator function receives exactly **three parameters**:

```typescript
function MyDecorator(
  target: any, // 1. The class prototype
  key: string, // 2. The method name ("create", "update")
  descriptor: PropertyDescriptor, // 3. The method descriptor
) {
  // ...
}
```

| Parameter    | What It Is                                          | Example                |
| ------------ | --------------------------------------------------- | ---------------------- |
| `target`     | The class prototype (`ProductController.prototype`) | Class itself           |
| `key`        | Name of the method this decorator is on             | `"create"`, `"update"` |
| `descriptor` | Object containing `.value` = the original function  | `{ value: fn, ... }`   |

### The Four Steps of Writing a Method Decorator

```
Step 1: Save reference to original method
Step 2: Create wrapper function
Step 3: Inside wrapper — run your extra logic (logging, auth check, etc.)
Step 4: Inside wrapper — call original method
Step 5: Replace descriptor.value with wrapper function
```

---

## 6. Project Setup (TypeScript + Bun)

### Option A: Bun (Recommended — Fastest)

```bash
# Install Bun (if not installed)
curl -fsSL https://bun.sh/install | bash

# Create project
mkdir decorators-demo && cd decorators-demo
bun init

# Install reflect-metadata (required for decorators)
bun add reflect-metadata
```

### tsconfig.json (Required Settings)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "experimentalDecorators": true, // ← REQUIRED
    "emitDecoratorMetadata": true, // ← REQUIRED
    "strict": true,
    "outDir": "./dist"
  }
}
```

> ⚠️ Both `experimentalDecorators` and `emitDecoratorMetadata` **must** be `true`. Without them, decorators won't work.

### index.ts — Entry File

```typescript
import 'reflect-metadata' // ← Must be imported at the top

// Your code here
```

### Run

```bash
# With Bun (handles TypeScript natively)
bun run index.ts

# OR with Node.js (compile first)
npx tsc && node dist/index.js
```

---

## 7. Example 1: Logging Decorator (`@Log`)

### Goal

Log the name of any method when it's called, without touching the method's own code.

### Complete Implementation

```typescript
import 'reflect-metadata'

// ─── DECORATOR DEFINITION ────────────────────────────────────────────────
function Log(target: any, key: string, descriptor: PropertyDescriptor): PropertyDescriptor {
  // Step 1: Save reference to the original method
  const originalMethod = descriptor.value

  // Step 2 & 3 & 4: Replace with wrapper that logs + calls original
  descriptor.value = function (...args: unknown[]) {
    // Extra behavior BEFORE original method
    console.log(`[LOG] The "${key}" method has been called`)

    // Call the original method with correct context and arguments
    const result = originalMethod.apply(this, args)

    // Extra behavior AFTER (optional)
    console.log(`[LOG] The "${key}" method has finished`)

    return result // Return whatever original method returned
  }

  return descriptor // Return modified descriptor
}

// ─── USAGE ───────────────────────────────────────────────────────────────
class ProductController {
  @Log
  create() {
    console.log('Product has been created')
  }

  @Log
  update() {
    console.log('Product has been updated')
  }

  // No decorator — no logging
  delete() {
    console.log('Product has been deleted')
  }
}

// ─── TEST ─────────────────────────────────────────────────────────────────
const product = new ProductController()
product.create()
// Output:
// [LOG] The "create" method has been called
// Product has been created
// [LOG] The "create" method has finished

product.update()
// Output:
// [LOG] The "update" method has been called
// Product has been updated
// [LOG] The "update" method has finished

product.delete()
// Output (no decorator, no logs):
// Product has been deleted
```

### Key Points

- `descriptor.value` is the **original function**
- We replace `descriptor.value` with a **new wrapper function**
- Inside the wrapper, we call `originalMethod.apply(this, args)` — the `this` context and all arguments are forwarded correctly
- Without `.apply(this, args)`, `this` would be wrong inside the original method (class instance methods need `this` to be the class instance)

---

## 8. Example 2: Authorization Decorator (`@Admin`)

### Goal

Check if the requesting user has the `admin` role before allowing a method to execute. If not, block execution.

### Implementation (Hardcoded Role)

```typescript
import 'reflect-metadata'

function Admin(target: any, key: string, descriptor: PropertyDescriptor): PropertyDescriptor {
  const originalMethod = descriptor.value

  descriptor.value = function (...args: unknown[]) {
    // args[0] is the request object (simulating Express.js req)
    const request = args[0] as { user: { role: string } }

    // Authorization check BEFORE calling original method
    if (!request?.user || request.user.role !== 'admin') {
      console.log('[AUTH] Not Allowed — Admin access required')
      return // Block original method from executing
    }

    // User is admin — allow method to run
    return originalMethod.apply(this, args)
  }

  return descriptor
}

// ─── USAGE ───────────────────────────────────────────────────────────────
class ProductController {
  @Admin
  create(req: { user: { role: string } }) {
    console.log('Product has been created')
  }
}

// ─── TEST ─────────────────────────────────────────────────────────────────
const controller = new ProductController()

// Guest user trying to create
const guestRequest = { user: { role: 'guest' } }
controller.create(guestRequest)
// Output: [AUTH] Not Allowed — Admin access required

// Admin user creating
const adminRequest = { user: { role: 'admin' } }
controller.create(adminRequest)
// Output: Product has been created
```

---

## 9. Parameterized Decorators (Decorator Factories)

### The Problem with Hardcoded Decorators

`@Admin` only works for admin. What about `@Manager`, `@Guest`, `@Teacher`? We'd need a separate decorator for each role — not scalable.

### Solution: Decorator Factory

A **decorator factory** is a function that **returns** a decorator. The outer function receives your parameters, the inner function is the actual decorator.

```
@Roles('admin', 'manager')
         ↑
These arguments go to the OUTER function (factory)
The outer function RETURNS the actual decorator function
```

### Implementation: `@Roles` Decorator

```typescript
import 'reflect-metadata'

// ─── DECORATOR FACTORY ────────────────────────────────────────────────────
function Roles(...allowedRoles: string[]) {
  // allowedRoles = ['admin', 'manager'] (whatever was passed in @Roles(...))

  // Return the ACTUAL decorator function
  return function (target: any, key: string, descriptor: PropertyDescriptor): PropertyDescriptor {
    const originalMethod = descriptor.value

    descriptor.value = function (...args: unknown[]) {
      const request = args[0] as { user: { role: string } }
      const userRole = request?.user?.role

      // Check if user's role is in the allowed roles array
      if (!allowedRoles.includes(userRole)) {
        console.log(`[AUTH] Not Allowed — requires one of: ${allowedRoles.join(', ')}`)
        return
      }

      return originalMethod.apply(this, args)
    }

    return descriptor
  }
}

// ─── USAGE ───────────────────────────────────────────────────────────────
class ProductController {
  @Roles('admin') // Only admin
  create(req: { user: { role: string } }) {
    console.log('Product has been created')
  }

  @Roles('admin', 'manager') // Admin OR manager
  update(req: { user: { role: string } }) {
    console.log('Product has been updated')
  }

  @Roles('admin', 'manager', 'staff') // Multiple roles
  getAll(req: { user: { role: string } }) {
    console.log('Returning all products')
  }
}

// ─── TEST ─────────────────────────────────────────────────────────────────
const controller = new ProductController()

const adminReq = { user: { role: 'admin' } }
const managerReq = { user: { role: 'manager' } }
const guestReq = { user: { role: 'guest' } }

controller.create(adminReq) // ✅ Product has been created
controller.create(managerReq) // ❌ [AUTH] Not Allowed — requires: admin
controller.create(guestReq) // ❌ [AUTH] Not Allowed — requires: admin

controller.update(adminReq) // ✅ Product has been updated
controller.update(managerReq) // ✅ Product has been updated
controller.update(guestReq) // ❌ [AUTH] Not Allowed — requires: admin, manager
```

### Pattern Comparison

```typescript
// Simple Decorator (no args)
function Log(target, key, descriptor) { ... }

// Used as:
@Log
method() { ... }

// ─────────────────────────────────────────────────────────

// Decorator Factory (with args)
function Roles(...allowedRoles: string[]) {
    return function(target, key, descriptor) { ... }
}

// Used as:
@Roles('admin', 'manager')
method() { ... }
```

---

## 10. Where Decorators Can Be Applied

### 1. Class Decorator

Applied to the **class itself** — can modify or replace the entire class.

```typescript
function Sealed(constructor: Function) {
    Object.seal(constructor);
    Object.seal(constructor.prototype);
}

@Sealed
class ProductController { ... }
```

### 2. Method Decorator (Most Common)

Applied to **class methods** — what we've been building.

```typescript
class ProductController {
    @Log
    @Roles('admin')
    create() { ... }
}
```

### 3. Property Decorator

Applied to **class properties** — can observe or modify property definitions.

```typescript
function Required(target: any, propertyKey: string) {
  // Mark this property as required in metadata
  Reflect.defineMetadata('required', true, target, propertyKey)
}

class User {
  @Required
  name: string

  @Required
  email: string

  age?: number // Optional — no decorator
}
```

### 4. Parameter Decorator

Applied to **method parameters** — NestJS uses this heavily (`@Body()`, `@Param()`, `@Query()`).

```typescript
function Body(target: any, key: string, parameterIndex: number) {
    // parameterIndex = which parameter (0-based)
    console.log(`@Body on parameter ${parameterIndex} of ${key}`);
}

class ProductController {
    create(@Body() createProductDto: any) { ... }
    //      ↑ Body is a parameter decorator
}
```

### 5. Accessor Decorator

Applied to **getters/setters** — can intercept property access.

```typescript
function Configurable(value: boolean) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    descriptor.configurable = value
  }
}

class Point {
  @Configurable(false)
  get x() {
    return this._x
  }
}
```

### Summary Table

| Decorator Type | Target            | Parameters                      |
| -------------- | ----------------- | ------------------------------- |
| Class          | Class constructor | `(constructor)`                 |
| Method         | Class method      | `(target, key, descriptor)`     |
| Property       | Class property    | `(target, propertyKey)`         |
| Parameter      | Method parameter  | `(target, key, parameterIndex)` |
| Accessor       | Getter/Setter     | `(target, key, descriptor)`     |

---

## 11. Real-World Usage — NestJS Reference

NestJS is built almost entirely on decorators. Here's what each decorator does internally:

```typescript
import { Controller, Get, Post, Delete, UseGuards, Roles, Body, Param } from '@nestjs/common'

@Controller('products') // ← CLASS decorator
//   Internally: registers route prefix 'products'
//   Sets up dependency injection metadata
class ProductController {
  @Post() // ← METHOD decorator
  //   Internally: registers POST /products route
  @UseGuards(AuthGuard) // ← METHOD decorator (multiple allowed)
  //   Internally: wraps method, checks auth first
  @Roles('admin') // ← METHOD decorator
  //   Internally: checks user.roles includes 'admin'
  create(
    @Body() dto: any, // ← PARAMETER decorator
    //   Internally: extracts req.body, injects as 'dto'
  ) {
    return this.service.create(dto)
  }

  @Get(':id') // ← METHOD decorator
  findOne(
    @Param('id') id: string, // ← PARAMETER decorator
    //   Extracts req.params.id
  ) {
    return this.service.findOne(id)
  }
}
```

### What NestJS Does Internally

```
When @Post() is applied:
1. Saves metadata: "this method handles HTTP POST"
2. When NestJS bootstraps, it reads this metadata
3. Registers Express route: app.post('/products', handler)
4. Wraps handler with middleware (guards, pipes, interceptors)

When @UseGuards(AuthGuard) is applied:
1. Same pattern as our @Admin decorator
2. Before the controller method runs, AuthGuard.canActivate() is called
3. If it returns false → 403 Forbidden
4. If it returns true → original method runs
```

---

## 12. TC39 Proposal — Current Status

### Decorator Proposal Status

JavaScript decorators are being standardized through the **TC39 process** (the committee that defines JavaScript/ECMAScript standards).

```
TC39 Stages:
Stage 0: Strawperson     — Just an idea
Stage 1: Proposal        — Champion assigned, problem defined
Stage 2: Draft           — Formal spec text written
Stage 3: Candidate       — Spec finalized, awaiting implementations
Stage 4: Finished        — Shipped in a major browser/engine

Decorators current status: Stage 3 ✅
→ Almost finalized, implementation in major engines underway
→ Expected in JavaScript natively in the next 1-2 years
```

### Current vs Future Syntax

```typescript
// CURRENT (legacy, what we used — requires experimentalDecorators: true)
function Log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value
  descriptor.value = function (...args: unknown[]) {
    console.log(`${key} called`)
    return original.apply(this, args)
  }
  return descriptor
}

// FUTURE (new proposal syntax — 2 params, simpler)
function Log(originalMethod: Function, context: ClassMethodDecoratorContext) {
  return function (...args: unknown[]) {
    console.log(`${context.name} called`)
    return originalMethod.apply(this, args)
  }
}
```

The concept is identical. Just the parameter signature changes. Once native support lands, `experimentalDecorators: true` in tsconfig will no longer be needed.

---

## 13. Common Patterns and Use Cases

### 1. Logging / Auditing

```typescript
function AuditLog(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value
  descriptor.value = async function (...args: unknown[]) {
    const start = Date.now()
    try {
      const result = await original.apply(this, args)
      console.log(`[AUDIT] ${key} succeeded in ${Date.now() - start}ms`)
      return result
    } catch (error) {
      console.error(`[AUDIT] ${key} FAILED in ${Date.now() - start}ms`, error)
      throw error
    }
  }
  return descriptor
}
```

### 2. Retry on Failure

```typescript
function Retry(maxAttempts: number = 3) {
  return function (target: any, key: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value
    descriptor.value = async function (...args: unknown[]) {
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          return await original.apply(this, args)
        } catch (error) {
          if (attempt === maxAttempts) throw error
          console.log(`[RETRY] ${key} failed, attempt ${attempt}/${maxAttempts}`)
          await new Promise((r) => setTimeout(r, 1000 * attempt))
        }
      }
    }
    return descriptor
  }
}

// Usage
class PaymentService {
  @Retry(3)
  async processPayment(data: any) {
    // Might fail due to network issues
    await gateway.charge(data)
  }
}
```

### 3. Caching / Memoization

```typescript
function Memoize(ttlSeconds: number = 60) {
  const cache = new Map<string, { value: any; expiry: number }>()

  return function (target: any, key: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value
    descriptor.value = function (...args: unknown[]) {
      const cacheKey = JSON.stringify(args)
      const now = Date.now()

      const cached = cache.get(cacheKey)
      if (cached && cached.expiry > now) {
        console.log(`[CACHE HIT] ${key}`)
        return cached.value
      }

      const result = original.apply(this, args)
      cache.set(cacheKey, { value: result, expiry: now + ttlSeconds * 1000 })
      return result
    }
    return descriptor
  }
}

// Usage
class ProductService {
  @Memoize(300) // Cache for 5 minutes
  getProductById(id: string) {
    // Expensive DB query
    return db.query(`SELECT * FROM products WHERE id = ?`, [id])
  }
}
```

### 4. Input Validation

```typescript
function ValidatePositive(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value
  descriptor.value = function (...args: unknown[]) {
    for (const arg of args) {
      if (typeof arg === 'number' && arg <= 0) {
        throw new Error(`${key}: All numeric arguments must be positive. Got: ${arg}`)
      }
    }
    return original.apply(this, args)
  }
  return descriptor
}

// Usage
class MathService {
  @ValidatePositive
  sqrt(n: number): number {
    return Math.sqrt(n)
  }
}

const math = new MathService()
math.sqrt(9) // ✅ Returns 3
math.sqrt(-4) // ❌ Throws: sqrt: All numeric arguments must be positive. Got: -4
```

### 5. Rate Limiting (Per Method)

```typescript
function RateLimit(maxCalls: number, windowMs: number) {
  const calls = new Map<string, number[]>()

  return function (target: any, key: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value
    descriptor.value = function (...args: unknown[]) {
      const now = Date.now()
      const windowStart = now - windowMs
      const callTimes = (calls.get(key) || []).filter((t) => t > windowStart)

      if (callTimes.length >= maxCalls) {
        throw new Error(`[RATE LIMIT] ${key}: exceeded ${maxCalls} calls per ${windowMs}ms`)
      }

      callTimes.push(now)
      calls.set(key, callTimes)
      return original.apply(this, args)
    }
    return descriptor
  }
}

// Usage
class ApiController {
  @RateLimit(10, 60000) // Max 10 calls per minute
  expensiveOperation() {
    // ...
  }
}
```

---

## 14. Security Perspective: Decorator Abuse & Defense

### 14.1 Authentication Bypass via Decorator Misconfiguration

```typescript
// VULNERABLE: guard can be bypassed if decorator order is wrong
@UseGuards(AuthGuard)  // ← applied first (outermost)
@IsPublic()            // ← if IsPublic() somehow disables the guard...
create() { ... }

// ALSO VULNERABLE: forgetting to add the decorator
update() {  // ← No @Roles or @UseGuards — ANYONE can call this
    deleteAllProducts();
}
```

**Defense:** Default-deny. Require every method to explicitly declare its access level. Use a global guard that blocks unless the method is explicitly whitelisted.

```typescript
// NestJS example: global auth guard with opt-in public routes
@Injectable()
export class GlobalAuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const isPublic = this.reflector.get('isPublic', context.getHandler());
        if (isPublic) return true;  // Explicitly marked public

        // Otherwise require auth
        return this.validateToken(context.switchToHttp().getRequest());
    }
}

// Must explicitly mark public routes
@Get('health')
@IsPublic()
healthCheck() { return 'ok'; }
```

### 14.2 Decorator Order Confusion

```typescript
// Order matters — decorators apply bottom-up, execute top-down
@A  // executes third (outermost wrapper)
@B  // executes second
@C  // executes first (innermost, closest to method)
method() { }

// If C grants access and A checks auth → auth check runs AFTER access is granted
// This is a logic bug that creates a security hole
```

**Defense:** Always put security guards as the **outermost** decorator (topmost in code = last applied = outermost wrapper = runs first on execution).

### 14.3 Bypassing Role Checks via `args` Manipulation

```typescript
// VULNERABLE: trusting args[0] as the request without validation
function Roles(...allowedRoles: string[]) {
  return function (target, key, descriptor) {
    const original = descriptor.value
    descriptor.value = function (...args: unknown[]) {
      const req = args[0] as any
      // If attacker can control args[0], they control role check
      if (!allowedRoles.includes(req.user.role)) return
      return original.apply(this, args)
    }
    return descriptor
  }
}
```

**Defense:** In real apps, the `user` object on `req` should come from a **verified JWT token** parsed by middleware, never from user-supplied input directly.

```typescript
// In Express middleware (before controller):
app.use((req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  req.user = verifyJWT(token) // Cryptographically verified
  next()
})
// Now req.user.role cannot be forged by the client
```

### 14.4 Decorator as an Attack Surface (Prototype Pollution)

```typescript
// DANGEROUS: if decorator modifies prototype carelessly
function BadDecorator(target: any, key: string, descriptor: PropertyDescriptor) {
  target[key] = function () {
    /* overwrite */
  } // ← Modifies prototype directly
  // This can cause prototype pollution in certain patterns
}
```

**Defense:** Always modify `descriptor.value` and return the descriptor. Never directly assign to `target[key]`.

### 14.5 Testing Your Decorator Security

```typescript
// Test file: security.test.ts
describe('Roles Decorator Security', () => {
  let controller: ProductController

  beforeEach(() => {
    controller = new ProductController()
  })

  test('blocks guest from admin-only method', () => {
    const guestReq = { user: { role: 'guest' } }
    const consoleSpy = jest.spyOn(console, 'log')
    controller.create(guestReq)
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Not Allowed'))
  })

  test('allows admin to access admin-only method', () => {
    const adminReq = { user: { role: 'admin' } }
    const consoleSpy = jest.spyOn(console, 'log')
    controller.create(adminReq)
    expect(consoleSpy).toHaveBeenCalledWith('Product has been created')
  })

  test('blocks request with no user object', () => {
    const noUserReq = {}
    expect(() => controller.create(noUserReq as any)).not.toThrow()
    // Should block, not crash
  })
})
```

---

## 15. Practical Lab Exercises

### Lab 1: Build a Timing Decorator

Create a `@Benchmark` decorator that measures and logs how long a method takes to execute.

```typescript
// Your task: implement this
function Benchmark(target: any, key: string, descriptor: PropertyDescriptor) {
  // TODO: measure time, log it, call original
}

class DataService {
  @Benchmark
  processLargeDataset(data: number[]) {
    // Simulate work
    return data.reduce((sum, n) => sum + n, 0)
  }
}

// Expected output:
// [BENCHMARK] processLargeDataset took 0.342ms
// Result: 15
```

**Solution:**

```typescript
function Benchmark(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value
  descriptor.value = function (...args: unknown[]) {
    const start = performance.now()
    const result = original.apply(this, args)
    const end = performance.now()
    console.log(`[BENCHMARK] ${key} took ${(end - start).toFixed(3)}ms`)
    return result
  }
  return descriptor
}
```

### Lab 2: Combine Multiple Decorators

Implement and combine `@Log` + `@Roles` on the same method. Verify both work together.

```typescript
class UserController {
  @Log
  @Roles('admin', 'manager')
  deleteUser(req: { user: { role: string } }, userId: string) {
    console.log(`User ${userId} has been deleted`)
  }
}

// Test: guest, admin, manager
// Verify: logging happens for all, but only admin/manager executes deletion
```

### Lab 3: `@Deprecated` Decorator

Build a decorator that logs a deprecation warning when a method is called, but still allows it to run.

```typescript
function Deprecated(message: string) {
  return function (target: any, key: string, descriptor: PropertyDescriptor) {
    // TODO: log deprecation warning, still call original
  }
}

class ApiService {
  @Deprecated('Use getProductV2() instead')
  getProduct(id: string) {
    return `Product ${id}`
  }
}

// Expected:
// [DEPRECATED] getProduct — Use getProductV2() instead
// Product 123
```

### Lab 4: `@ThrottleError` Decorator (Security Focused)

Build a decorator that blocks a method after N consecutive failures (to prevent brute force).

```typescript
function ThrottleOnError(maxErrors: number = 3, blockDurationMs: number = 30000) {
  const state = new Map<string, { errors: number; blockedUntil?: number }>()

  return function (target: any, key: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value
    descriptor.value = function (...args: unknown[]) {
      const entry = state.get(key) || { errors: 0 }

      if (entry.blockedUntil && Date.now() < entry.blockedUntil) {
        throw new Error(`[THROTTLE] ${key} is blocked — too many errors`)
      }

      try {
        const result = original.apply(this, args)
        state.set(key, { errors: 0 }) // Reset on success
        return result
      } catch (error) {
        entry.errors++
        if (entry.errors >= maxErrors) {
          entry.blockedUntil = Date.now() + blockDurationMs
          console.error(`[THROTTLE] ${key} blocked for ${blockDurationMs}ms`)
        }
        state.set(key, entry)
        throw error
      }
    }
    return descriptor
  }
}
```

---

## 16. Interview Questions & Answers

---

**Q1: What is a decorator in JavaScript/TypeScript?**

**A:** A decorator is a function that wraps another function (or class/property/parameter) to modify or extend its behavior. In TypeScript, they're applied using the `@` syntax above a class, method, property, or parameter. When a decorator is applied to a method, it receives the class prototype, the method name, and the property descriptor — allowing it to save the original function, wrap it in a new function that adds behavior, and replace the original with the wrapper.

---

**Q2: What is the difference between a Decorator and a Decorator Factory?**

**A:**

- A **Decorator** is a plain function applied as `@MyDecorator` — receives `(target, key, descriptor)` directly.
- A **Decorator Factory** is a function that **returns** a decorator. Used when you need to pass arguments: `@Roles('admin', 'manager')`. The outer function receives your arguments, the inner function is the actual decorator.

```typescript
// Decorator (no args)
function Log(target, key, descriptor) { ... }

// Decorator Factory (with args)
function Roles(...roles: string[]) {
    return function(target, key, descriptor) { ... }
}
```

---

**Q3: What are the three parameters of a method decorator?**

**A:**

1. `target` — The prototype of the class
2. `key` — The name of the method (`"create"`, `"update"`, etc.) as a string
3. `descriptor` — A `PropertyDescriptor` object. `descriptor.value` is the original method function. You replace this to wrap the method.

---

**Q4: Why do decorators need `descriptor.value` to wrap a method? Why not just modify `target[key]`?**

**A:** Modifying `descriptor.value` is the proper, non-destructive way. The PropertyDescriptor system in JavaScript provides `configurable`, `writable`, and `enumerable` flags along with the value. By modifying and returning the descriptor, you work within JavaScript's property system. Directly assigning `target[key]` modifies the prototype in a less controlled way and can cause prototype pollution issues. Always prefer working with the descriptor.

---

**Q5: What is the execution order when multiple decorators are on the same method?**

**A:** Decorators are **applied** bottom-to-top (evaluation order) but **executed** at runtime outermost-first (call order).

```typescript
@A   // Applied 2nd (outer wrapper), runs FIRST at call time
@B   // Applied 1st (inner wrapper), runs SECOND at call time
method() { }

// Runtime: A's wrapper → B's wrapper → original method
```

For security decorators, the outermost (topmost in code) runs first. Put authentication/authorization decorators at the top.

---

**Q6: How would you use decorators to implement role-based access control in a REST API?**

**A:** Create a `@Roles(...allowedRoles)` decorator factory. The outer function receives the allowed roles array. The inner decorator wraps the method: extract `req.user.role` from `args[0]`, check if it's in `allowedRoles`, block execution if not (return early or throw 403), allow if it is. Combine with a JWT middleware that verifies and populates `req.user` so the role cannot be forged by clients.

---

**Q7: What security concerns exist with decorator-based authentication?**

**A:** Three main concerns:

1. **Missing decorator** — a method without `@Roles` or `@UseGuards` is unprotected. Use default-deny: global guard that blocks unless explicitly marked public.
2. **Decorator order** — auth check must be outermost (topmost in code). If placed incorrectly, execution order may allow bypassing.
3. **Trusting unverified input** — `req.user` must come from a cryptographically verified JWT, never from raw client input.

---

**Q8: How do decorators relate to the higher-order function pattern?**

**A:** A method decorator is fundamentally a **higher-order function** — a function that takes a function (the original method) and returns a new function (the wrapper). The concept:

```
decorator(originalFn) → wrappedFn

wrappedFn:
    1. Do extra stuff before
    2. Call originalFn with correct args
    3. Do extra stuff after
    4. Return result
```

This is identical to middleware patterns in Express, HOCs in React, and function composition in functional programming. Decorators just give this pattern a clean, declarative syntax for class-based code.

---

## 17. Quick Reference Cheat Sheet

```
╔══════════════════════════════════════════════════════════════════════╗
║                  DECORATORS QUICK REFERENCE                          ║
╠══════════════════════════════════════════════════════════════════════╣
║ WHAT: A function that wraps another to add behavior                 ║
║ WHY:  Remove repetition, separate cross-cutting concerns            ║
║ HOW:  Replace descriptor.value with wrapper function                ║
╠══════════════════════════════════════════════════════════════════════╣
║ METHOD DECORATOR PARAMETERS:                                        ║
║   target     → Class prototype                                      ║
║   key        → Method name (string)                                 ║
║   descriptor → PropertyDescriptor { value: originalFn, ... }       ║
╠══════════════════════════════════════════════════════════════════════╣
║ THE PATTERN (always):                                               ║
║   const original = descriptor.value          // Save original       ║
║   descriptor.value = function(...args) {     // Replace with wrapper║
║       // Extra logic here                                           ║
║       return original.apply(this, args)      // Call original       ║
║   }                                                                 ║
║   return descriptor                          // Return modified      ║
╠══════════════════════════════════════════════════════════════════════╣
║ SIMPLE vs FACTORY:                                                  ║
║   @Log            → function Log(target, key, desc) { ... }        ║
║   @Roles('admin') → function Roles(...r) {                         ║
║                         return (target, key, desc) { ... }         ║
║                     }                                               ║
╠══════════════════════════════════════════════════════════════════════╣
║ APPLY LOCATIONS:                                                    ║
║   @D class Foo { }             → Class decorator                   ║
║   class Foo { @D method() }   → Method decorator                  ║
║   class Foo { @D prop: T }    → Property decorator                 ║
║   method(@D param) { }        → Parameter decorator               ║
╠══════════════════════════════════════════════════════════════════════╣
║ EXECUTION ORDER (multiple decorators):                              ║
║   @A              → runs FIRST (outermost)                         ║
║   @B              → runs SECOND                                    ║
║   @C              → runs THIRD (innermost, closest to method)      ║
║   method() { }    → runs LAST                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║ TSCONFIG REQUIREMENTS:                                              ║
║   "experimentalDecorators": true                                    ║
║   "emitDecoratorMetadata": true                                     ║
║   import 'reflect-metadata' at top of entry file                   ║
╠══════════════════════════════════════════════════════════════════════╣
║ RUN:                                                                ║
║   bun run index.ts                 (Bun — recommended)             ║
║   npx tsc && node dist/index.js    (Node.js — compile first)       ║
╠══════════════════════════════════════════════════════════════════════╣
║ NESTJS MAPPING:                                                     ║
║   @Controller(prefix)  → registers route prefix on class           ║
║   @Get/@Post/etc       → registers HTTP route on method            ║
║   @UseGuards(G)        → wraps method with guard check             ║
║   @Roles('admin')      → exactly what we built in this course      ║
║   @Body()/@Param()     → parameter decorators to extract req data  ║
╠══════════════════════════════════════════════════════════════════════╣
║ TC39 STATUS: Stage 3 → native JS support coming soon              ║
╠══════════════════════════════════════════════════════════════════════╣
║ SECURITY RULES:                                                     ║
║   ✅ Auth decorator = TOPMOST (outermost wrapper, runs first)       ║
║   ✅ Default deny — block unless explicitly marked public           ║
║   ✅ req.user comes from verified JWT middleware, not raw input     ║
║   ✅ Test: blocked roles cannot access, allowed roles can          ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

_Next topic in Backend Course: NestJS in-depth — Modules, Providers, Dependency Injection._
