# GymMás: Design

Approved on 2026-12-28 (proposal C). Visual reference in Figma: <https://www.figma.com/design/3dWkfseiy9bpUudXR9JKph>. If Figma and this file disagree, this file wins. The executor does not need to open Figma.

## Idea

One exercise at a time, large controls near the thumb, and a barbell that gains a plate with each set. The rest stays quiet.

## Colors

Use only these names, never fixed values. Each one changes by itself between light and dark.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#e9f1fb` | `#172848` | Page |
| `surface` | `#ffffff` | `#21365e` | Cards and navigation bar |
| `soft` | `#d5e4f7` | `#2e4676` | Secondary buttons, selected tab, dividers |
| `content` | `#14284b` | `#f0f5ff` | Main text |
| `muted` | `#4b6087` | `#b0c2e2` | Secondary text and icons |
| `primary` | `#1f5fd1` | `#8db9ff` | Main action, active tab, finished sets |
| `on-primary` | `#ffffff` | `#10213f` | Text on `primary` |
| `highlight` | `#ffc83d` | `#ffd261` | What is happening now: current set, suggested routine |
| `on-highlight` | `#14284b` | `#14284b` | Text on `highlight` |

`highlight` marks one thing per screen. Never use it for decoration, or as a text color on `background`. The plates of the barbell in the suggested routine are part of that one thing.

## Type

Lexend, installed with the app so it works offline.

| Use | Classes |
| --- | --- |
| Screen title (`h1`) | `text-3xl font-semibold` |
| Exercise title in the active workout (`h1`) | `text-2xl font-semibold` |
| Section title (`h2`) | `text-lg font-semibold` |
| Text | `text-base` |
| Secondary text | `text-sm text-muted` |
| Weight and reps in the active workout | `text-5xl font-semibold` |

Nothing smaller than 12 px. Sentence case, no all caps.

## Shape and space

- Screen padding `p-5`. `gap-3` between cards, `gap-5` between sections.
- Cards: `rounded-3xl bg-surface p-4`. No shadows and no borders.
- Buttons `rounded-3xl`. Icon buttons, filters and segmented controls `rounded-full`.
- Every control is at least 48 px high; the main action of a screen, 64 px.
- Lists live inside a card, separated by `border-soft`.
- A list the user can reorder has one column on every screen, and a handle on the left of each row. Dragging starts only from the handle, so the rest of the row scrolls and opens as always.
- Dialogs have three uses: picking from a long list without leaving a form, full screen on the phone; confirming something hard to undo; and editing one set. The last two are a card in the center over `backdrop:bg-black/50`, the one fixed color allowed. The safe button goes first.

## Components

Before writing a control, look in `apps/web/src/components/`. If something is missing, say so in the report instead of creating a variant.

## Writing

- Short, plain Spanish, speaking to the user as "tú". A button says what it does: "Empezar Empuje", not "Continuar".
- An empty screen says what to do next and has the button to do it.
- An error says what happened and how to fix it.
- Weights as "62.5 kg". Sets as "62.5 × 9".

## Accessibility

- An icon-only button has an `aria-label`.
- Color is never the only signal.
- Visible keyboard focus. Do not remove the browser outline.

## Desktop

From `lg` (1024 px), the bar becomes a side menu on the left, and the content grows to `max-w-5xl`, with lists, form fields and settings in two columns. List and detail side by side come in M2. The active workout keeps one column.
