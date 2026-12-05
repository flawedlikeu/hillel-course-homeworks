# React use() Task

A small React 19 app built with Vite that reads data from a Promise with the new `use()` hook.

- [`fetchMessage`](src/api/fetchMessage.js) simulates a server request: it returns a Promise that resolves with a random message after 1.5 s, or rejects when called with `{ shouldFail: true }`.
- [`MessageComponent`](src/components/MessageComponent.jsx) receives that Promise as the `messagePromise` prop and unwraps it with `use(messagePromise)`. No `useEffect`, no loading flags.
- [`Suspense`](src/App.jsx) shows [`LoadingFallback`](src/components/LoadingFallback.jsx) (a spinner) while the Promise is pending.
- [`ErrorBoundary`](src/components/ErrorBoundary.jsx) catches a rejected Promise and shows the error with a **Try again** button. `use()` is never wrapped in `try/catch`.

In the UI, **Load new message** creates a new Promise and **Simulate error** creates one that rejects.

## Demo

**Live demo:** https://react-use-task.vercel.app

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-use-task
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
react-use-task/
├── src/
│   ├── api/
│   │   └── fetchMessage.js
│   ├── components/
│   │   ├── MessageComponent.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── LoadingFallback.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Notes

- The Promise is created **outside of render** (in `useState`'s initializer and in click handlers) and stored in state. Creating it during render would produce a new Promise on every render and suspend forever.
- `ErrorBoundary` gets `key={request.id}`, so every new request starts with a fresh boundary and an old error doesn't stick.
- In development React also logs errors caught by the boundary to the console. That is expected and doesn't happen in the production build.

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-use-task`, keep the Vite preset (build `npm run build`, output `dist`).
