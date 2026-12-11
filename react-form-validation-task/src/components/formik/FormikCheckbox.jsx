import { ErrorMessage, useField } from 'formik'
import Checkbox from '../Checkbox.jsx'

function FormikCheckbox({ name, ...props }) {
  const [field, meta] = useField({ name, type: 'checkbox' })

  return (
    <Checkbox
      {...field}
      {...props}
      invalid={meta.touched && Boolean(meta.error)}
      error={<ErrorMessage name={name} />}
    />
  )
}

export default FormikCheckbox
