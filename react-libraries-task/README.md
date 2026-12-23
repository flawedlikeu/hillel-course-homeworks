# React Libraries Task: Pocket Budget

A personal expense tracker for the current month, built with React and Vite. You add expenses, watch the monthly limit, see spending by category, and the page hides your numbers when you step away. The project shows how specialized libraries solve concrete tasks in a React app.

Demo: https://react-libraries-task.vercel.app

## Libraries and what they do here

### Required

| Library | Task it solves | Where |
| --- | --- | --- |
| **React Icons** | One icon set for categories and buttons. Icons are ordinary components, so they take the category color from CSS and only the used ones get into the bundle | [`categories.js`](src/data/categories.js), [`CategoryIcon.jsx`](src/components/CategoryIcon.jsx), [`Button.jsx`](src/components/Button.jsx) |
| **React Toastify** | Feedback after every action, without shifting the page | [`notify.jsx`](src/utils/notify.jsx) |
| **React Idle Timer** | Hides personal finances if the user leaves the page open | [`SessionTimer.jsx`](src/components/SessionTimer.jsx) |

**Notifications:**

| Type | When |
| --- | --- |
| `toast.success` | an expense is added |
| `toast.error` | the form is filled in incorrectly, or the monthly limit is exceeded |
| `toast.warning` | 80% of the limit is spent; the page is about to lock |
| `toast.info` | an expense is deleted (with an **Undo** button); the page is unlocked |

All calls are in `notify.jsx`, so components do not depend on the library directly. Toasts with their own state are passed as elements (`toast.warning(<IdleWarning />)`): the library calls a bare function directly instead of rendering it, and hooks inside it would fail.

**Idle timer:**

- `timeout` is chosen in the header: 20 seconds (handy for a quick check), 1 minute or 5 minutes;
- `promptBeforeIdle` shows a warning with a countdown 10 seconds before locking. Any activity or the **I'm here** button continues the session;
- `throttle: 500` limits how often activity events are handled;
- `onIdle` replaces the page with the lock screen, so no amounts stay visible.

The lock hides the numbers from people passing by. It is not a password protection.

### Additional

| Library | Why it was chosen | Where |
| --- | --- | --- |
| **Recharts** | Comparing categories is easier on a bar chart than in a list. It is loaded separately with `React.lazy`, because it is the heaviest dependency | [`SpendingChart.jsx`](src/components/SpendingChart.jsx) |
| **React Colorful** | A small color picker for category colors. The new color is applied to the icons and the chart at once | [`CategoryColors.jsx`](src/components/CategoryColors.jsx) |

## How it works

- Expenses, the limit, colors and the lock time are saved in `localStorage` (`useLocalStorage` in [`hooks.js`](src/utils/hooks.js)). On the first visit the page shows six sample expenses.
- The form accepts only dates of the current month up to today and amounts greater than zero; errors are shown next to the fields.

## Getting started

Requirements: Node.js 20.19+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-libraries-task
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
react-libraries-task/
├── src/
│   ├── components/
│   │   ├── Header.jsx           title, lock settings
│   │   ├── SessionTimer.jsx     useIdleTimer and the countdown
│   │   ├── IdleWarning.jsx      toast before locking
│   │   ├── LockScreen.jsx
│   │   ├── Dashboard.jsx        budget state and page layout
│   │   ├── BudgetSummary.jsx    spent, left, monthly limit
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseList.jsx
│   │   ├── UndoToast.jsx        toast after deleting
│   │   ├── SpendingChart.jsx    Recharts bar chart
│   │   ├── CategoryColors.jsx   React Colorful picker
│   │   ├── CategoryIcon.jsx
│   │   └── Button.jsx
│   ├── data/                    categories and sample expenses
│   ├── utils/                   hooks, notifications, validation, formatting
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Deployment

Vercel: import the GitHub repository, set **Root Directory** to `react-libraries-task`, keep the Vite preset (build `npm run build`, output `dist`).
