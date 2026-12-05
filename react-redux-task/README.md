# React Redux Task: Team Directory on Redux Toolkit

The [Team Directory from the Context API task](../react-context-task) migrated from React Context to **Redux Toolkit**. The app looks and behaves the same; only the way state is stored and shared has changed.

## Demo

**Live demo:** https://react-redux-task-seven.vercel.app

## What it does

- Click a person in the list → the profile on the right changes.
- **Star** in the profile → a ★ appears next to the person in the list and the "starred" count in the header goes up.
- **Dark mode / Light mode** in the header → the whole page changes theme, and the profile shows the current theme.

## Analysis: what was global state

In the Context version, `AppProvider` held everything in `useState` and passed it down through one `AppContext`:

| State | Used by | Actions |
| --- | --- | --- |
| `theme` | `App` (writes `<html data-theme>`), `ThemeToggle`, `UserStats` | `toggleTheme` |
| `users` | `Header` (count), `UserList`, `UserListItem`, `UserProfile`, `UserStats` | none (read-only) |
| `selectedUserId` | `UserListItem`, `UserProfile`, `UserStats`, `FavoriteButton` | `selectUser` |
| `favoriteIds` | `Header` (count), `UserListItem`, `FavoriteButton` | `toggleFavorite` |

All four are read in different, unrelated parts of the tree, so all four moved to Redux. They split naturally into two slices: the **theme** (UI preference) and the **users** domain (list, selection, favorites).

## Redux structure

```
src/redux/
├── store.js              configureStore + combineSlices
└── slices/
    ├── themeSlice.js     { mode } · toggleTheme · selectTheme
    └── usersSlice.js     { list, selectedId, favoriteIds } · selectUser, toggleFavorite · selectors
```

- **`createSlice`** generates the reducers and action creators. Reducers are written in a "mutating" style (`state.favoriteIds.push(id)`); Immer inside Redux Toolkit turns that into immutable updates.
- **Selectors** live next to the state they read (the slice's `selectors` field), so components never reach into `state.users.list` directly. `selectSelectedUser` and `selectUserIds` use `createSelector`, so they return the same object until the data really changes and components don't re-render for nothing.
- **`Provider`** from `react-redux` wraps the app in [`main.jsx`](src/main.jsx).
- Components read with **`useSelector`** and update with **`useDispatch`**. `AppContext`, `AppProvider` and every `useContext` call are gone.
- Redux DevTools work out of the box (`configureStore` enables them): install the browser extension to watch actions and state.

### Before → after, for example `FavoriteButton`

```jsx
// Context
const { selectedUserId, favoriteIds, toggleFavorite } = useContext(AppContext)
const isFavorite = favoriteIds.includes(selectedUserId)
onClick={() => toggleFavorite(selectedUserId)}

// Redux
const selectedUserId = useSelector(selectSelectedUserId)
const isFavorite = useSelector((state) => selectIsFavorite(state, selectedUserId))
const dispatch = useDispatch()
onClick={() => dispatch(toggleFavorite(selectedUserId))}
```

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-redux-task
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
react-redux-task/
├── src/
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   │       ├── themeSlice.js
│   │       └── usersSlice.js
│   ├── data/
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

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-redux-task`, keep the Vite preset (build `npm run build`, output `dist`).
