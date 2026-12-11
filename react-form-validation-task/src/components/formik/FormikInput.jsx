import { ErrorMessage, useField } from 'formik'
import Input from '../Input.jsx'

function FormikInput({ name, ...props }) {
  const [field, meta] = useField(name)

  return (
    <Input
      {...field}
      {...props}
      invalid={meta.touched && Boolean(meta.error)}
      error={<ErrorMessage name={name} />}
    />
  )
}

export default FormikInput
