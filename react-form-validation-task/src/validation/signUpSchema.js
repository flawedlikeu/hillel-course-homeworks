import * as Yup from 'yup'

export const signUpInitialValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false,
}

export const signUpSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Enter your name')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters')
    .matches(/^[\p{L}\s'-]+$/u, 'Use letters, spaces, apostrophes or hyphens only'),
  email: Yup.string()
    .trim()
    .required('Enter your email')
    .email('Enter a valid email, for example name@example.com')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Enter a valid email, for example name@example.com'),
  password: Yup.string()
    .required('Create a password')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Add at least one uppercase letter')
    .matches(/[0-9]/, 'Add at least one digit'),
  confirmPassword: Yup.string()
    .required('Repeat the password')
    .oneOf([Yup.ref('password')], 'Passwords do not match'),
  agree: Yup.boolean().oneOf([true], 'You need to accept the terms'),
})
