# React Form Validation Task

Two independent forms built with React and Vite: a sign-up form with **Formik + Yup**, and a contact-details form with **React Hook Form** and its built-in validation rules (the optional part of the task, with extra phone and date-of-birth fields).

## Demo

**Live demo:** https://react-form-validation-task.vercel.app

## Forms

### Create an account — Formik + Yup

[`SignUpForm.jsx`](src/components/SignUpForm.jsx), schema in [`signUpSchema.js`](src/validation/signUpSchema.js).

| Field | Rules |
| --- | --- |
| Name | required, 2–50 characters, letters, spaces, apostrophes and hyphens only |
| Email | required, valid email with a domain zone (`name@example.com`) |
| Password | required, at least 8 characters, one uppercase letter and one digit |
| Repeat password | required, must match the password (`Yup.ref('password')`) |
| Terms checkbox | must be checked |

`<Formik>` gets the initial values, the Yup `validationSchema` and `onSubmit`. Every field is a small wrapper ([`FormikInput`](src/components/formik/FormikInput.jsx), [`FormikCheckbox`](src/components/formik/FormikCheckbox.jsx)) around `useField`, and the message under each field is rendered by Formik's `<ErrorMessage>`.

### Contact details — React Hook Form

[`ProfileForm.jsx`](src/components/ProfileForm.jsx), rules in [`profileRules.js`](src/validation/profileRules.js).

| Field | Rules |
| --- | --- |
| Full name | required, at least 2 characters, first and last name |
| Email | required, valid email with a domain zone |
| Phone number | required, digits, spaces, brackets, hyphens and an optional `+`, 10–15 digits |
| Date of birth | required, not in the future, at least 13 years old, not older than 120 |
| Preferred contact | required (email, phone call or messenger) |

`useForm` with `mode: 'onTouched'`: errors appear after leaving a field and then update while typing. Fields are connected with `register(name, rules)`, errors come from `formState.errors`, and on a failed submit React Hook Form moves focus to the first invalid field.

## Behaviour

- Errors are shown under the field they belong to; the field gets a red border.
- On submit the data is validated first; nothing is sent while there are errors.
- A valid form is "sent" to a fake server (`fakeRequest`, 0.8 s delay). While it runs, the button reads "Creating…" / "Saving…" and is disabled.
- After success the form shows a confirmation, the entry is added to the list under the form (local component state), and the form is reset.
- The two forms have separate state and never affect each other.

## Accessibility

- Every control has a `<label>` linked with `htmlFor` / `id`.
- Invalid fields get `aria-invalid="true"`, and `aria-describedby` points to the error message (and to the hint, if the field has one), so screen readers read the error together with the field.
- The success message is in a `role="status"` region, so it is announced.
- Browser validation is turned off with `noValidate`, so only the libraries' messages are shown.
- Correct `type`, `autoComplete` and `inputMode` on every field (email, tel, new-password, bday…).

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/flawedlikeu/hillel-course-homeworks.git
cd hillel-course-homeworks/react-form-validation-task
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
react-form-validation-task/
├── src/
│   ├── components/
│   │   ├── SignUpForm.jsx       Formik + Yup form
│   │   ├── ProfileForm.jsx      React Hook Form form
│   │   ├── Input.jsx            label + control + hint + error, shared by both forms
│   │   ├── Checkbox.jsx
│   │   ├── SubmissionList.jsx   list of saved entries
│   │   └── formik/
│   │       ├── FormikInput.jsx
│   │       └── FormikCheckbox.jsx
│   ├── validation/
│   │   ├── signUpSchema.js      Yup schema and initial values
│   │   └── profileRules.js      React Hook Form rules and default values
│   ├── utils/fakeRequest.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Deployment

Deployed on Vercel: import the GitHub repository, set **Root Directory** to `react-form-validation-task`, keep the Vite preset (build `npm run build`, output `dist`).
