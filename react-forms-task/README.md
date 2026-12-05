# React Forms Task: Controlled, Uncontrolled & Data Fetching

A small React app built with Vite that shows three things:

| Component | File | What it shows |
| --- | --- | --- |
| `ControlledForm` | [src/components/ControlledForm.jsx](src/components/ControlledForm.jsx) | A form with a text input, an email input, a `select` and a checkbox. Every value lives in `useState`, is validated on every keystroke (name length, email format) and shown in a live preview. Submit stays disabled until the form is valid. |
| `UncontrolledForm` | [src/components/UncontrolledForm.jsx](src/components/UncontrolledForm.jsx) | A form with a text input and a textarea whose values are kept by the DOM. `useRef` reads them only on submit, then the form is reset. |
| `UserList` | [src/components/UserList.jsx](src/components/UserList.jsx) | Loads users from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) in `useEffect` with `async/await`. Handles **loading**, **success** and **error** states, cancels the request with `AbortController` on unmount, and has a Reload button. |
| `SubmittedData` | [src/components/SubmittedData.jsx](src/components/SubmittedData.jsx) | A stateless helper that prints the submitted form data. |

## Demo

**Live demo:** https://react-forms-task.vercel.app

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-forms-task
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
react-forms-task/
├── src/
│   ├── components/
│   │   ├── ControlledForm.jsx
│   │   ├── UncontrolledForm.jsx
│   │   ├── UserList.jsx
│   │   └── SubmittedData.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## Controlled vs uncontrolled

- **Controlled:** React state is the single source of truth (`value` + `onChange`). Good when you need live validation, formatting or UI that reacts to every change. Costs a re-render per keystroke.
- **Uncontrolled:** the DOM keeps the value (`defaultValue` + `ref`). Less code and no re-renders while typing. Good for simple forms where you only need the values on submit.

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-forms-task`, keep the Vite preset (build `npm run build`, output `dist`).
