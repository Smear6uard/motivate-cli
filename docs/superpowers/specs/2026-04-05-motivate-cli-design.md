# Motivate CLI — Design Spec

## Overview

A Node.js CLI tool that prints random motivational quotes to the terminal. Simple, fast, offline-first.

## Goals

- Instant execution (<100ms)
- Zero network dependencies
- Colorful, pleasant terminal output
- Installable via npm (`npx motivate` or `npm install -g motivate-cli`)

## Non-Goals

- No API integration
- No user accounts or persistence
- No interactive mode

## Architecture

### Project Structure

```
motivate-cli/
  src/
    index.ts         — CLI entry point, arg parsing, output formatting
    quotes.ts        — Quote loading, filtering, random selection
  data/
    quotes.json      — Curated quote dataset (~50 quotes)
  package.json       — npm config with bin entry
  tsconfig.json      — TypeScript config targeting Node.js
```

### Data Model

Each quote in `quotes.json`:

```json
{
  "text": "The only way to do great work is to love what you do.",
  "author": "Steve Jobs",
  "category": "work"
}
```

Categories: `work`, `perseverance`, `wisdom`, `courage`, `growth` (5 categories, ~10 quotes each).

### CLI Interface

| Command | Behavior |
|---------|----------|
| `motivate` | Print one random quote, colorized |
| `motivate --category <name>` | Random quote from specified category |
| `motivate --list` | Print available categories |
| `motivate --help` | Usage info |

### Output Format

```
  "The only way to do great work is to love what you do."

    — Steve Jobs
```

- Quote text in bold cyan
- Author in dim white, right-aligned with em dash prefix
- Wrapped in blank lines for breathing room

### Dependencies

| Package | Purpose |
|---------|---------|
| `chalk` | Terminal color output |
| `typescript` | Dev: compilation |

No other runtime dependencies. Arg parsing is hand-rolled (3 flags don't justify a library).

### Build & Distribution

- TypeScript compiled to `dist/`
- `package.json` `bin` field points to `dist/index.js`
- Shebang (`#!/usr/bin/env node`) at top of entry file
- `npm pack` / `npm publish` ready

## Error Handling

- Unknown category: print available categories and exit with code 1
- No args needed for default behavior — always works

## Testing Strategy

- Unit tests for quote selection logic (random, filtering by category)
- Snapshot test for output formatting
- Integration test: run the CLI binary, verify stdout contains a quote

## Success Criteria

- `npx motivate` prints a quote in <100ms
- `--category` filters correctly
- `--list` shows all 5 categories
- Clean exit codes (0 for success, 1 for errors)
