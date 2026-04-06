# what is ts
- ts stands for typescripts.
- We can say typescript is superset or advanced veriosn of js. 
- We can define data type through the variables which is very helpful for dev.
- Only defined data typed value will be acceptable.



**Before working with TypeScript, make sure you have:**

- Node.js
- TypeScript Compiler (tsc)

---

## Installation

### 1. Install Globally
```bash
npm install -g typescript
```

### 2. Install in a Project (Recommended)
```bash
npm install typescript --save-dev
```

---

## Compile & Run TypeScript

> Note: `tsc` stands for TypeScript Compiler

### Compile a TypeScript file
```bash
npx tsc <file-name>.ts
```

This generates a corresponding `.js` file.

### Auto Compile on Changes (Watch Mode)
```bash
npx tsc --watch
```

---

## TypeScript Data Types

###  1. Primitive Types

#### number
```ts
let age: number = 25;
```

#### string
```ts
let username: string = "John Doe";
```

#### boolean
```ts
let isDone: boolean = true;
```

#### null
```ts
let empty: null = null;
```

#### undefined
```ts
let notAssigned: undefined = undefined;
```

#### bigint
```ts
let largeNumber: bigint = 9007199254740991n;
```

#### symbol
```ts
const sym: symbol = Symbol("key");
```

---

###  2. Object Types

#### Array
```ts
let list: number[] = [1, 2, 3, 4, 5];
```

#### Tuple
```ts
let user: [number, string] = [1, "Alice"];
```

#### Object
```ts
let person: { name: string; age: number } = {
  name: "Bob",
  age: 30,
};
```

---

###  3. Special Types

#### any (Avoid if possible)
```ts
let random: any = "Hello";
random = 10;
```

#### unknown (Safer alternative)
```ts
let value: unknown = "Secret";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

#### void
```ts
function logMessage(): void {
  console.log("No return value");
}
```

#### never
```ts
function throwError(msg: string): never {
  throw new Error(msg);
}
```

---

## Advanced Types

### Union
```ts
let id: number | string;
id = 10;
id = "abc";
```

### Intersection
```ts
type A = { name: string };
type B = { age: number };

type Person = A & B;
```

### Type Alias
```ts
type User = {
  name: string;
  age: number;
};
```

### Enum
```ts
enum Role {
  Admin,
  User,
  Guest,
}
```

### Literal Types
```ts
let direction: "left" | "right";
direction = "left";
```

---

## Function Types

### Basic Function
```ts
function add(a: number, b: number): number {
  return a + b;
}
```

### Optional Parameter
```ts
function greet(name?: string): void {
  console.log(name || "Guest");
}
```

### Default Parameter
```ts
function greetUser(name: string = "Guest"): void {
  console.log(name);
}
```

### Arrow Function
```ts
const multiply = (a: number, b: number): number => a * b;
```
