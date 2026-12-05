# React Axios Task: DataFetcher

A small React app built with Vite that loads data from a server with **axios** inside `useEffect`.

- [`DataFetcher`](src/components/DataFetcher.jsx) takes a `userId` prop and, on first render and every time `userId` changes, loads that user and their latest 5 posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com). It keeps three separate state values — `loading`, `error`, `data` — and renders each case:
  - **loading:** «Завантаження даних...»
  - **error:** «Помилка завантаження: …» (for example `Server responded with 404`)
  - **success:** the user's profile and their posts
- [`usersApi.js`](src/api/usersApi.js) holds the request logic: an axios instance with `baseURL` and `timeout`, `fetchUserWithPosts()` (two requests in parallel with `Promise.all`) and `getErrorMessage()` for readable errors.
- [`UserSwitcher`](src/components/UserSwitcher.jsx) changes the user id (Prev / Next / select). User **#999** doesn't exist, so it shows the error state.

**Optional task (refetch):** `userId` is in the `useEffect` dependency array, so changing it starts a new request. The previous request is cancelled with `AbortController`, so a slow old response can't overwrite the new one.

## Demo

**Live demo:** https://react-axios-task-ecru.vercel.app

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-axios-task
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
react-axios-task/
├── src/
│   ├── api/
│   │   └── usersApi.js
│   ├── components/
│   │   ├── DataFetcher.jsx
│   │   └── UserSwitcher.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-axios-task`, keep the Vite preset (build `npm run build`, output `dist`).
