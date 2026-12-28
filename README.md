# GymMás

An installable web app to log workouts and body weight, and to see progress. It works offline inside the gym.

- Product and architecture: [docs/spec.md](docs/spec.md)
- How we work: [AGENTS.md](AGENTS.md)

## Requirements

- Node 26.15.1
- pnpm 12.31.0 (`npm install -g pnpm@12.31.0`)

## Start

```sh
pnpm install
pnpm dev
```

## Commands

| Command       | Does                                            |
| ------------- | ----------------------------------------------- |
| `pnpm dev`    | Runs the web app                                |
| `pnpm check`  | Format check, lint, types, unit tests and build |
| `pnpm format` | Formats every file                              |

## Structure

| Path            | Content                                      |
| --------------- | -------------------------------------------- |
| `apps/web`      | React app                                    |
| `packages/core` | Shared schemas and calculations, with no I/O |
