import { useState } from 'react'
import { Form, Formik } from 'formik'
import { signUpInitialValues, signUpSchema } from '../validation/signUpSchema.js'
import { fakeRequest } from '../utils/fakeRequest.js'
import FormikCheckbox from './formik/FormikCheckbox.jsx'
import FormikInput from './formik/FormikInput.jsx'
import SubmissionList from './SubmissionList.jsx'

function SignUpForm() {
  const [accounts, setAccounts] = useState([])
  const [message, setMessage] = useState('')

  const handleSubmit = async (values, { resetForm }) => {
    const { name, email } = signUpSchema.cast(values)
    const saved = await fakeRequest({ name, email })
    setAccounts((prev) => [saved, ...prev])
    setMessage(`Account for ${saved.name} created.`)
    resetForm()
  }

  return (
    <article className="card">
      <header className="card__header">
        <p className="card__tag">Formik + Yup</p>
        <h2 className="card__title">Create an account</h2>
      </header>

      <Formik
        initialValues={signUpInitialValues}
        validationSchema={signUpSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="form" noValidate onChange={() => setMessage('')}>
            <FormikInput id="signup-name" name="name" label="Name" autoComplete="name" />
            <FormikInput
              id="signup-email"
              name="email"
              type="email"
              label="Email"
              autoComplete="email"
              inputMode="email"
            />
            <FormikInput
              id="signup-password"
              name="password"
              type="password"
              label="Password"
              hint="At least 8 characters, one uppercase letter and one digit."
              autoComplete="new-password"
            />
            <FormikInput
              id="signup-confirm"
              name="confirmPassword"
              type="password"
              label="Repeat password"
              autoComplete="new-password"
            />
            <FormikCheckbox id="signup-agree" name="agree" label="I accept the terms of use" />

            <button className="button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating…' : 'Create account'}
            </button>
            <p className="form__status" role="status">
              {message}
            </p>
          </Form>
        )}
      </Formik>

      <SubmissionList
        title="Created accounts"
        items={accounts}
        renderItem={({ name, email }) => `${name} — ${email}`}
      />
    </article>
  )
}

export default SignUpForm
