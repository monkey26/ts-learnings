# TypeScript Learnings

A simple CLI expense tracker built while learning TypeScript and Node.js.

## What it does

- Add, view, and delete expenses
- View totals and category summaries
- Filter expenses by date range
- View category totals up to a given date

## Requirements

- [Node.js](https://nodejs.org/) (v14+)

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

## Project structure

```
src/
  index.ts              # Entry point
  UI/menu.ts            # CLI menu (readline)
  services/expenseService.ts
  data/datastore.ts     # In-memory storage
  models/expense.ts     # Types
```

## Tech

- TypeScript
- Node.js (`readline` for CLI input)
- ts-node (run without compiling)
