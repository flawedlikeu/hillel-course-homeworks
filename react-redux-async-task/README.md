# React Redux Async Task: Team Directory with async thunks

The [Team Directory from the Redux Toolkit task](../react-redux-task) refactored to load its data from a server with **`createAsyncThunk`**. People and their posts now come from [JSONPlaceholder](https://jsonplaceholder.typicode.com) instead of a hard-coded array, and every request has its own `pending`, `fulfilled` and `rejected` handling in the slices.

## Demo

**Live demo:** https://react-redux-async-task.vercel.app

## What it does

- On start the list of people is loaded from `/users`. While it loads the header says "Loading people…".
- Click a person → the profile shows their city, company and email, and their posts are loaded from `/posts?userId=…`.
- Posts are cached per person: going back to someone you already opened shows their posts at once, without a new request.
- **Refresh** next to "People" reloads the list. While it runs the button reads "Loading…" and is disabled, and the list is dimmed.
- If a request fails, the panel shows the error ("Could not load people: Server responded with 500") with a **Try again** button. Data that was already loaded stays on screen.
- **Star** and **Dark mode** still work as in the previous task; they are synchronous Redux actions.

## Analysis: what needs to be async

| Data | Where it comes from | Used by | Actions |
| --- | --- | --- | --- |
| People list | `GET /users` | `Header` (count), `UserList`, `UserListItem`, `UserProfile`, `UserStats` | `fetchUsers` on start and on **Refresh** / **Try again** |
| Posts of a person | `GET /posts?userId=id` | `UserPosts` | `fetchUserPosts` when a person is selected and on **Try again** |
| Selected person, favorites, theme | client only | list, profile, header | `selectUser`, `toggleFavorite`, `toggleTheme` (sync) |

## Redux structure

```
src/
├── api/
│   └── jsonPlaceholder.js      fetch wrapper: base URL and error on non-2xx responses
└── redux/
    ├── store.js                 configureStore + combineSlices
    ├── asyncActions/
    │   ├── fetchUsers.js        createAsyncThunk('users/fetchUsers')
    │   └── fetchUserPosts.js    createAsyncThunk('posts/fetchUserPosts')
    └── slices/
        ├── usersSlice.js        list, status, error, selectedId, favoriteIds
        ├── postsSlice.js        byUserId: { [id]: { status, items, error } }
        └── themeSlice.js
```

- Each thunk lives in its own file in `redux/asyncActions/`. It calls the API, maps the response to only the fields the UI needs, and returns errors through `rejectWithValue`, so the slice gets a readable message.
- The slices handle the three lifecycle actions in `extraReducers`:
  - `pending` → `status: 'loading'`, error cleared;
  - `fulfilled` → `status: 'succeeded'`, data saved;
  - `rejected` → `status: 'failed'`, error message saved.
- `condition` in the thunks prevents duplicate requests: `fetchUsers` is skipped while a request is in flight or when the list is already loaded (unless called with `{ force: true }` from **Refresh**), and `fetchUserPosts` is skipped for a person whose posts are loading or already loaded. That also makes the effects safe under React `StrictMode`, which runs them twice in development.
- Components dispatch the thunks with `useDispatch` (`App` on mount, `UserList` for Refresh, `UserPosts` when the selected person changes) and read `status`, `error` and data with `useSelector` and the slices' selectors.
- Redux DevTools show every `users/fetchUsers/pending`, `…/fulfilled` and `…/rejected` action out of the box.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-redux-async-task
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
react-redux-async-task/
├── src/
│   ├── api/jsonPlaceholder.js
│   ├── redux/
│   │   ├── store.js
│   │   ├── asyncActions/
│   │   └── slices/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── Dashboard.jsx
│   │   ├── UserList.jsx
│   │   ├── UserListItem.jsx
│   │   ├── UserProfile.jsx
│   │   ├── UserStats.jsx
│   │   ├── UserPosts.jsx
│   │   ├── FavoriteButton.jsx
│   │   └── StatusMessage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-redux-async-task`, keep the Vite preset (build `npm run build`, output `dist`).
