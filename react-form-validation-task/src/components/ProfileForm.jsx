import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { profileDefaultValues, profileRules } from '../validation/profileRules.js'
import { fakeRequest } from '../utils/fakeRequest.js'
import Input from './Input.jsx'
import SubmissionList from './SubmissionList.jsx'

const CONTACT_METHODS = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone call' },
  { value: 'messenger', label: 'Messenger' },
]

const today = new Date().toLocaleDateString('en-CA')

function ProfileForm() {
  const [profiles, setProfiles] = useState([])
  const [message, setMessage] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: profileDefaultValues, mode: 'onTouched' })

  const onSubmit = async (values) => {
    const saved = await fakeRequest({ ...values, fullName: values.fullName.trim() })
    setProfiles((prev) => [saved, ...prev])
    setMessage(`Profile for ${saved.fullName} saved.`)
    reset()
  }

  const fieldProps = (name) => ({
    ...register(name, profileRules[name]),
    invalid: Boolean(errors[name]),
    error: errors[name]?.message,
  })

  return (
    <article className="card">
      <header className="card__header">
        <p className="card__tag">React Hook Form</p>
        <h2 className="card__title">Contact details</h2>
      </header>

      <form className="form" noValidate onSubmit={handleSubmit(onSubmit)} onChange={() => setMessage('')}>
        <Input id="profile-name" label="Full name" autoComplete="name" {...fieldProps('fullName')} />
        <Input
          id="profile-email"
          type="email"
          label="Email"
          autoComplete="email"
          inputMode="email"
          {...fieldProps('email')}
        />
        <Input
          id="profile-phone"
          type="tel"
          label="Phone number"
          hint="For example +380 67 123 45 67"
          autoComplete="tel"
          inputMode="tel"
          {...fieldProps('phone')}
        />
        <Input
          id="profile-birth"
          type="date"
          label="Date of birth"
          max={today}
          autoComplete="bday"
          {...fieldProps('birthDate')}
        />
        <Input id="profile-contact" as="select" label="Preferred contact" {...fieldProps('contactMethod')}>
          <option value="">Choose…</option>
          {CONTACT_METHODS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Input>

        <button className="button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save details'}
        </button>
        <p className="form__status" role="status">
          {message}
        </p>
      </form>

      <SubmissionList
        title="Saved profiles"
        items={profiles}
        renderItem={({ fullName, phone, birthDate }) => `${fullName} — ${phone}, born ${birthDate}`}
      />
    </article>
  )
}

export default ProfileForm
