# React Router Task

A small multi-page React app built with Vite and **react-router**. Moving between pages happens on the client, without reloading the browser.

| Path | Component | Text |
| --- | --- | --- |
| `/` | [`Home`](src/components/Home.jsx) | «Це домашня сторінка» |
| `/about` | [`About`](src/components/About.jsx) | «Це сторінка про нас» |
| `/contact` | [`Contact`](src/components/Contact.jsx) | «Це контактна сторінка» |
| any other | [`NotFound`](src/components/NotFound.jsx) | «404 — сторінку не знайдено» |

## What's inside

- **`BrowserRouter` + `Routes` / `Route`** in [`App.jsx`](src/App.jsx).
- **`NavLink`** in the main menu ([`Layout.jsx`](src/components/Layout.jsx)). The active link gets the `nav__link--active` class and is highlighted. The home link uses `end` so it isn't active on every page.
- **Nested routes with `Outlet`:** all pages render inside a shared `Layout` (header + menu).
- **`Link`** for links inside page text, **`useNavigate`** in `Contact`: after the form is sent, the user is sent to `/` and Home shows a thank-you message passed through router state.

### Optional tasks

- **Routes and links from an array of objects:** [`routes.js`](src/routes.js) is the single list of pages. `App.jsx` builds the `<Route>`s and `Layout` builds the `NavLink`s from it, so adding a page is one line.
- **`createBrowserRouter` + `RouterProvider`:** [`DataRouterApp.jsx`](src/DataRouterApp.jsx) builds the same routes with the object-based API. It's switched on by an env variable (see below). By default the app runs with `BrowserRouter`.

## Demo

**Live demo:** https://react-router-task-rho.vercel.app

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-router-task
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To run the `createBrowserRouter` version instead:

```bash
VITE_ROUTER=data npm run dev
```

## Scripts

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server with HMR      |
| `npm run build`   | Build for production into `dist/`  |
| `npm run preview` | Serve the production build locally |
| `npm run lint`    | Lint the code (oxlint)             |

## Project structure

```
react-router-task/
├── public/
│   └── _redirects          # SPA fallback for Netlify
├── src/
│   ├── components/
│   │   ├── Layout.jsx      # header + NavLink menu + <Outlet />
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── routes.js           # list of pages (path, label, component)
│   ├── App.jsx             # BrowserRouter + Routes/Route
│   ├── DataRouterApp.jsx   # createBrowserRouter + RouterProvider
│   ├── main.jsx
│   └── index.css
├── vercel.json             # SPA fallback for Vercel
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-router-task`, keep the Vite preset (build `npm run build`, output `dist`).

Because this is a single-page app, opening `/about` directly or refreshing on it must still return `index.html`. [`vercel.json`](vercel.json) (Vercel) and [`public/_redirects`](public/_redirects) (Netlify) take care of that; without them those URLs would give a 404.
