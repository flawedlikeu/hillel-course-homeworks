# React MUI Task: Weekend Workshops

A one-page catalog of weekend frontend workshops built with React, Vite and **Material UI** (MUI v9). The interface uses MUI components and a custom MUI theme with light and dark color schemes.

## Demo

**Live demo:** https://react-mui-task-teal.vercel.app

## What it does

- **Header** with navigation and a light / dark theme switch. On phones the links move into a side **Drawer** opened by the menu button.
- **Workshops**: cards with level, description, duration, free seats and price. A **ToggleButtonGroup** filters them by level. A fully booked workshop shows a disabled "Fully booked" button.
- **Sign up** on a card scrolls to the form and preselects that workshop.
- **Form**: name, email, workshop (select), format (radio), comment and a consent checkbox. Errors are shown under the fields after submit and disappear as you fix them. After a valid submit a **Snackbar** confirms the sign-up, the entry appears in "Your sign-ups", and the form is reset.
- The chosen theme is remembered between visits.

## Components

| File | Responsibility | MUI components |
| --- | --- | --- |
| [`Header.jsx`](src/components/Header.jsx) | Top bar, navigation, mobile menu | `AppBar`, `Toolbar`, `Button`, `IconButton`, `Drawer`, `List` |
| [`ThemeToggle.jsx`](src/components/ThemeToggle.jsx) | Switch between light and dark scheme | `IconButton`, `Tooltip`, `useColorScheme` |
| [`Hero.jsx`](src/components/Hero.jsx) | Intro section with two actions | `Container`, `Typography`, `Stack`, `Button` |
| [`WorkshopList.jsx`](src/components/WorkshopList.jsx) | Filter state and the responsive grid of cards | `Grid`, `Stack`, `Typography` |
| [`LevelFilter.jsx`](src/components/LevelFilter.jsx) | Level filter | `ToggleButtonGroup`, `ToggleButton` |
| [`WorkshopCard.jsx`](src/components/WorkshopCard.jsx) | One workshop | `Card`, `CardContent`, `CardActions`, `Chip`, icons |
| [`SignUpForm.jsx`](src/components/SignUpForm.jsx) | Form, validation, saved sign-ups, confirmation | `TextField` (with `select`), `RadioGroup`, `Checkbox`, `FormHelperText`, `Paper`, `Snackbar`, `Alert` |
| [`Footer.jsx`](src/components/Footer.jsx) | Footer | `Divider`, `Typography` |

Components get their data through props (`title`, `links`, `workshops`, `levels`, `onSelect`, `workshopId`…). Workshop data lives in [`src/data/workshops.js`](src/data/workshops.js).

## Theme

[`src/theme.js`](src/theme.js) builds one theme with `createTheme`:

- `colorSchemes.light` and `colorSchemes.dark` with a warm paper palette and an ink-blue primary color;
- `cssVariables` with a `class` selector, so switching the scheme only changes CSS variables (no re-render of the whole tree) and `useColorScheme` saves the choice in `localStorage`;
- serif headings, buttons without uppercase, outlined cards and papers, a flat app bar with a bottom border — set once in `typography` and `components` instead of styling every component.

## Responsive layout

| Width | Layout |
| --- | --- |
| ≥ 900px | Navigation in the header, 3 cards per row, form next to its description |
| 600–899px | 2 cards per row, form under its description |
| < 600px | Menu button with a side drawer, 1 card per row, hero buttons stacked |

The breakpoints are MUI's own (`xs`, `sm`, `md`), used through `Grid`'s `size` prop and the `sx` prop.

## Accessibility

- Every field has a label; invalid fields get `aria-invalid` and their error text is linked with `aria-describedby` (including the consent checkbox).
- Icon-only buttons have `aria-label`s ("Open menu", "Switch to dark theme").
- The radio group is labelled with `aria-labelledby`, the filter with `aria-label`.
- Decorative icons are hidden from screen readers.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-mui-task
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server with HMR      |
| `npm run build`   | Build for production into `dist/`  |
| `npm run preview` | Serve the production build locally |
| `npm run lint`    | Lint the code (oxlint)             |

## Project structure

```
react-mui-task/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── Hero.jsx
│   │   ├── WorkshopList.jsx
│   │   ├── LevelFilter.jsx
│   │   ├── WorkshopCard.jsx
│   │   ├── SignUpForm.jsx
│   │   └── Footer.jsx
│   ├── data/workshops.js
│   ├── theme.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-mui-task`, keep the Vite preset (build `npm run build`, output `dist`).
