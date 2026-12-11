import ProfileForm from './components/ProfileForm.jsx'
import SignUpForm from './components/SignUpForm.jsx'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="header__title">Forms &amp; Validation</h1>
        <p className="header__meta">
          Two independent forms: one built with Formik and a Yup schema, the other with React Hook
          Form and its built-in rules.
        </p>
      </header>
      <main className="forms">
        <SignUpForm />
        <ProfileForm />
      </main>
    </div>
  )
}

export default App
