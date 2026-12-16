# React Testing Task: UserProfile

A small React + Vite app with a `UserProfile` component that loads a user from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users/1), and tests for it written with **Vitest** and **React Testing Library**. The API is mocked, so the tests never call the real server.

## The component

[`src/components/UserProfile.jsx`](src/components/UserProfile.jsx) requests `GET /users/:id` when it mounts (the request itself lives in [`src/api/users.js`](src/api/users.js)) and shows one of three states:

| State | What is on screen |
| --- | --- |
| Loading | "Loading user…" in a `role="status"` element |
| Success | Name, username, email (as a `mailto:` link), phone, website, city and company |
| Error | "Could not load the user: …" in a `role="alert"` element and a **Try again** button that repeats the request |

The request is cancelled with `AbortController` if the component unmounts or the id changes before it finishes.

## Tests

Tests sit next to the code they test.

[`src/components/UserProfile.test.jsx`](src/components/UserProfile.test.jsx) mocks the API module with `vi.mock('../api/users.js')` and controls `fetchUser` in every test:

| Test | How the API is mocked | What is checked |
| --- | --- | --- |
| shows a loading indicator while the request is in progress | a promise that never settles | the loading status is shown, no user and no error |
| requests the user with the given id | a promise that never settles | `fetchUser` is called once with the id and an `AbortSignal` |
| shows the user data after a successful request | `mockResolvedValue(user)` | name, username, email link, city and company appear; the loader is gone |
| shows an error message when the request fails | `mockRejectedValue(new Error(...))` | the alert with the error text appears; no user and no loader |
| loads the user again after "Try again" is clicked | first rejected, then resolved | clicking the button (with `user-event`) shows the user; the API was called twice |

[`src/api/users.test.js`](src/api/users.test.js) tests the request function itself with a stubbed global `fetch` (`vi.stubGlobal`): the right URL is requested and the JSON is returned, and a non-2xx response throws an error.

All asynchronous checks use `async/await` with Testing Library's `findBy…` queries.

### Result

All 7 tests pass:

![Vitest UI: 2 test files, 7 tests passed, 0 failed](docs/tests-passed.png)

The tests were also checked the other way round: when the component's error state was broken on purpose, the two error-related tests failed.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-testing-task
npm install
```

Run the app:

```bash
npm run dev
```

Run the tests:

```bash
npm run test:run
```

## Scripts

| Command            | What it does                                   |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start the dev server                           |
| `npm test`         | Run the tests in watch mode                    |
| `npm run test:run` | Run the tests once                             |
| `npm run test:ui`  | Open the Vitest UI in the browser              |
| `npm run build`    | Build for production into `dist/`              |
| `npm run lint`     | Lint the code (oxlint)                         |

## Project structure

```
react-testing-task/
├── src/
│   ├── api/
│   │   ├── users.js
│   │   └── users.test.js
│   ├── components/
│   │   ├── UserProfile.jsx
│   │   └── UserProfile.test.jsx
│   ├── setupTests.js        jest-dom matchers and cleanup after each test
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── docs/tests-passed.png
├── vite.config.js           Vitest config: jsdom environment and setup file
├── package.json
└── README.md
```
