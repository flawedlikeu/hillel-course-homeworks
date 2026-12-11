const MIN_AGE = 13
const MAX_AGE = 120
const PHONE_PATTERN = /^\+?[\d\s()-]+$/

const getAge = (birthDate, today = new Date()) => {
  const age = today.getFullYear() - birthDate.getFullYear()
  const hadBirthday =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate())
  return hadBirthday ? age : age - 1
}

export const profileDefaultValues = {
  fullName: '',
  email: '',
  phone: '',
  birthDate: '',
  contactMethod: '',
}

export const profileRules = {
  fullName: {
    required: 'Enter your full name',
    minLength: { value: 2, message: 'Full name must be at least 2 characters' },
    validate: (value) => value.trim().includes(' ') || 'Enter both first and last name',
  },
  email: {
    required: 'Enter your email',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
      message: 'Enter a valid email, for example name@example.com',
    },
  },
  phone: {
    required: 'Enter your phone number',
    pattern: { value: PHONE_PATTERN, message: 'Use digits, spaces, brackets, hyphens and an optional +' },
    validate: (value) => {
      const digits = value.replace(/\D/g, '').length
      return (digits >= 10 && digits <= 15) || 'Phone number must have 10 to 15 digits'
    },
  },
  birthDate: {
    required: 'Enter your date of birth',
    validate: {
      notInFuture: (value) => new Date(value) <= new Date() || 'Date of birth cannot be in the future',
      oldEnough: (value) => getAge(new Date(value)) >= MIN_AGE || `You must be at least ${MIN_AGE} years old`,
      realistic: (value) => getAge(new Date(value)) <= MAX_AGE || 'Check the year of birth',
    },
  },
  contactMethod: {
    required: 'Choose how we should contact you',
  },
}
