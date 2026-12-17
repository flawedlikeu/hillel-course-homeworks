# React Memo Task: Memoization in React

A React + Vite app that shows what `useMemo`, `useCallback` and `React.memo` change in practice. The page has two copies of the same product list (500 products, each with a deliberately slow "score"). The left panel has no memoization, the right one uses all three tools. Live counters above each list show how many times the panel rendered, how many times the slow calculation ran, how long it took and how many rows were rendered.

Demo: https://react-memo-task.vercel.app

## How to see the difference

| Action | Without memoization | With memoization |
| --- | --- | --- |
| Type in **Notes** (state of `App`, not used by the list) | the panel renders again, the slow calculation runs again (~170 ms), all 500 rows render again | nothing happens: the panel is skipped |
| Star a product (state of the panel) | the slow calculation runs again and all 500 rows render again (~225 ms) | the calculation is reused and only 1 row renders again (~7 ms) |
| Change **Search** or **Sort by** | recalculated | recalculated too: this is a real change of the data |
| **Reset counters** | both panels start from zero | |

Numbers are from the dev server on a laptop; your numbers will differ, the ratio stays.

## Where memoization is used

All of it is in [`src/components/MemoPanel.jsx`](src/components/MemoPanel.jsx) and [`src/components/MemoProductRow.jsx`](src/components/MemoProductRow.jsx). [`src/components/PlainPanel.jsx`](src/components/PlainPanel.jsx) is the same panel without them, for comparison.

### `useMemo`: the slow calculation

```jsx
const { items, stats } = useMemo(
  () => store.measureCalculation(() => analyzeProducts(products, { query, sortBy })),
  [store, query, sortBy],
)
```

[`analyzeProducts`](src/utils/analyzeProducts.js) filters, scores and sorts the products and counts the average price. Scoring is slow on purpose (a loop of 20 000 steps per product). With `useMemo` the result is kept until `query` or `sortBy` changes, so starring a product or typing a note does not repeat it. `PlainPanel` calls the same function on every render.

### `useCallback`: the callback passed to rows

```jsx
const toggleFavorite = useCallback((id) => setFavoriteIds((prev) => toggleId(prev, id)), [])
```

Every row receives `onToggleFavorite`. Without `useCallback` it is a new function on every render, so a memoized row would still see a changed prop and render again. The function uses the updater form of `setState` (`prev => ...`), so it needs no dependencies and stays the same for the whole life of the panel.

### `React.memo`: rows and the panel

- [`MemoProductRow`](src/components/MemoProductRow.jsx) is `memo(ProductRow)`. A row renders again only if its props change: its `product`, its `isFavorite` flag or the callback. When one product is starred, only that row gets a new `isFavorite`, so only that row renders.
- `MemoPanel` itself is exported as `memo(MemoPanel)`. Typing in Notes renders `App` again, but the panel gets the same `query` and `sortBy`, so React skips it entirely.

The three tools only work together: `React.memo` on the rows is useless without `useCallback` (the callback prop would change every time), and the rows would also change if `items` were rebuilt on every render without `useMemo`.

## How the counters work

[`src/utils/metricsStore.js`](src/utils/metricsStore.js) keeps the numbers of one panel outside React state, so counting does not cause extra renders. Rows report themselves in `useLayoutEffect`, which runs only for rows that really rendered; the panel then writes the numbers straight into the board in its own `useLayoutEffect`. `StrictMode` is not used in [`main.jsx`](src/main.jsx), because in development it renders every component twice on purpose and would double all counters.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-memo-task
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Lint the code (oxlint) |

## Project structure

```
react-memo-task/
├── src/
│   ├── components/
│   │   ├── Controls.jsx         search, sort, notes, reset
│   │   ├── PlainPanel.jsx       list without memoization
│   │   ├── MemoPanel.jsx        list with useMemo, useCallback, React.memo
│   │   ├── PanelLayout.jsx      shared panel markup
│   │   ├── ProductRow.jsx       one product
│   │   ├── MemoProductRow.jsx   memo(ProductRow)
│   │   └── MetricsBoard.jsx     the counters
│   ├── data/products.js         500 generated products
│   ├── utils/
│   │   ├── analyzeProducts.js   the slow calculation
│   │   ├── metricsStore.js      render and calculation counters
│   │   └── toggleId.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Deployment

Vercel: import the GitHub repository, set **Root Directory** to `react-memo-task`, keep the Vite preset (build `npm run build`, output `dist`).
