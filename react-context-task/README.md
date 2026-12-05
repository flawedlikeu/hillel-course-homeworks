# React Context Task: Team Directory

A small React app built with Vite that shares global state through the **Context API** instead of props.

The context holds a list of users, the selected user, the user's favorites and the colour theme, plus the actions that change them. Components on different levels of the tree read and update this data with `useContext`. **No data is passed down through props** (the only prop is `userId` on a list item, which is the list's own loop key, not shared state).

## Demo

**Live demo:** https://react-context-task.vercel.app

## What it shows

- Click a user in the list → the profile on the right changes.
- **Star** in the profile → a ★ appears next to the person in the list and the "starred" count in the header goes up.
- **Dark mode / Light mode** in the header → the whole page changes theme, and the profile shows the current theme.

These three parts of the page never talk to each other directly. They all read the same context.

## Context

- [`src/context/AppContext.jsx`](src/context/AppContext.jsx) creates the context with `createContext` and a meaningful default value (`theme: 'light'`, empty `users` and `favoriteIds`, no-op functions), so a component used outside the provider still gets valid data instead of `undefined`.
- [`src/context/AppProvider.jsx`](src/context/AppProvider.jsx) is the provider. It keeps the state with `useState`, wraps the actions in `useCallback` and the value in `useMemo`, so consumers only re-render when the data really changes. It also writes the theme to `<html data-theme>`.
- The provider lives in its own file so `AppContext.jsx` exports only the context object. Mixing a component and a non-component in one file breaks Vite's Fast Refresh (and the linter warns about it).

## Component tree

```
App
└── AppProvider                 ← provides the context
    ├── Header                  (level 1) people count, starred count
    │   └── ThemeToggle         (level 2) theme, toggleTheme
    └── Dashboard               (level 1) no context, no props, just layout
        ├── UserList            (level 2) users
        │   └── UserListItem    (level 3) selectedUserId, favoriteIds, selectUser
        └── UserProfile         (level 2) selected user
            ├── UserStats       (level 3) selected user, theme
            └── FavoriteButton  (level 3) favoriteIds, toggleFavorite
```

All consuming components are wrapped in `React.memo`, so they don't re-render just because a parent did, only when the context value changes.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-context-task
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
react-context-task/
├── src/
│   ├── context/
│   │   ├── AppContext.jsx
│   │   ├── AppProvider.jsx
│   │   └── users.js
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── Dashboard.jsx
│   │   ├── UserList.jsx
│   │   ├── UserListItem.jsx
│   │   ├── UserProfile.jsx
│   │   ├── UserStats.jsx
│   │   └── FavoriteButton.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-context-task`, keep the Vite preset (build `npm run build`, output `dist`).
