# React State Task: Stateful vs Stateless

A small React app built with Vite that shows the difference between stateful and stateless components, plus a class-based version of the stateful one.

| Component | Kind | What it does |
| --- | --- | --- |
| [`StatefulCounter`](src/components/StatefulCounter.jsx) | Stateful, function | Holds `count` and `step` with `useState`, saves `count` to `localStorage` with `useEffect` |
| [`StatelessCounterDisplay`](src/components/StatelessCounterDisplay.jsx) | Stateless, function | Receives `title`, `count`, `step` as props and only renders them |
| [`ClassCounter`](src/components/ClassCounter.jsx) | Stateful, class (optional task) | Same behavior as `StatefulCounter`, built with `this.state` and `componentDidUpdate` |

Each counter lets you pick a step (×1, ×5, ×10), increment, decrement and reset. Values survive a page reload.

## Demo

**Live demo:** https://react-state-task-indol.vercel.app

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-state-task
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
react-state-task/
├── src/
│   ├── components/
│   │   ├── StatefulCounter.jsx
│   │   ├── StatelessCounterDisplay.jsx
│   │   └── ClassCounter.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## Class vs function components

**Ease of development.** The function version is shorter: state is one `useState` call per value, and handlers are plain functions. The class version needs a constructor, `this.state`, `this.setState` and handlers written as arrow-function fields so `this` stays bound. Hooks also make logic easy to move into a custom hook and reuse; classes would need a HOC or render props for that.

**Readability.** In `StatefulCounter` everything about saving the count lives in one `useEffect` next to the state it depends on. In `ClassCounter` the same logic is split between the constructor (reading) and `componentDidUpdate` (writing), with a manual `prevState.count !== this.state.count` check that the dependency array `[storageKey, count]` handles automatically.

**Lifecycle.** Classes have named methods: `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`. Function components cover the same cases with `useEffect`: an empty dependency array runs once after mount, a dependency list runs after the listed values change, and the returned cleanup function runs before the next effect and on unmount. Named methods are explicit but scatter related code; effects group code by what it does rather than by when it runs.

**Conclusion.** Function components with hooks are the recommended approach in modern React. Class components are still supported and worth being able to read in older code, and they are the only way to write error boundaries.

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-state-task`, keep the Vite preset (build `npm run build`, output `dist`).
