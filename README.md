# merge-project

Implements:

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

Returns a single array containing all elements from the three input
collections, sorted ascending — **without calling any built-in sort
function** (no `.sort()`, no library sort utilities).

## Preconditions
- `collection_1`: already sorted ascending (min → max)
- `collection_2`: already sorted descending (max → min)
- `collection_3`: already sorted ascending (min → max)

## How it works
A three-pointer k-way merge:
- `i` scans `collection_1` forward
- `j` scans `collection_2` **backward from the end** (since it's descending,
  its smallest unconsumed value is always at the tail)
- `k` scans `collection_3` forward

At each step, the three current candidate values are compared directly and
the smallest is appended to the result, advancing only that pointer.
Runs in **O(n)** time (n = total elements across all three collections)
and **O(n)** space for the output.

## Setup

Requires Node.js (v18+ recommended) and npm.

```bash
npm install
```

## Run

Build the TypeScript:
```bash
npm run build
```

Run the unit tests:
```bash
npm test
```

## Project structure
```
merge-project/
├── src/
│   └── merge.ts        # implementation
├── tests/
│   └── merge.test.ts   # Jest unit tests
├── package.json
├── tsconfig.json
└── jest.config.js
```
