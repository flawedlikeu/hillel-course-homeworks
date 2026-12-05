# React Components Task

A small React app built with Vite that shows two reusable functional components driven by props:

- **`Button`** (`src/components/Button.jsx`) takes `text`, `type` (`button` / `submit` / `reset`), `onClick` and `disabled`.
- **`Input`** (`src/components/Input.jsx`) takes `id`, `label`, `type` (`text` / `password` / …), `placeholder`, `value` and `onChange`.

`App.jsx` uses them in two places:

1. A sign-in form with a text input and a password input (controlled via `onChange`) and a `submit` button. The button stays disabled until both fields are filled. Submitting shows a greeting.
2. A standalone `button` with an `onClick` handler that counts clicks.

## Demo

**Live demo:** https://react-components-task-navy.vercel.app

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-components-task
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with HMR        |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Lint the code (oxlint, ESLint-compatible rules) |

## Project structure

```
react-components-task/
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   └── Input.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-components-task`, keep the Vite preset (build `npm run build`, output `dist`).
