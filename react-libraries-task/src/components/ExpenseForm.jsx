import { useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { CATEGORIES } from '../data/categories.js'
import { getMonthStart, getToday } from '../utils/format.js'
import { notifyInvalid } from '../utils/notify.jsx'
import { validateExpense } from '../utils/validateExpense.js'
import Button from './Button.jsx'

const createEmptyForm = (categoryId = CATEGORIES[0].id) => ({
  title: '',
  amount: '',
  categoryId,
  date: getToday(),
})

function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState(createEmptyForm)
  const [errors, setErrors] = useState({})

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const { errors: nextErrors, amount } = validateExpense(form)
    const [firstInvalid] = Object.keys(nextErrors)
    setErrors(nextErrors)

    if (firstInvalid) {
      notifyInvalid('The expense was not added: check the form')
      event.currentTarget.elements[firstInvalid].focus()
      return
    }

    onAdd({ ...form, id: crypto.randomUUID(), title: form.title.trim(), amount })
    setForm(createEmptyForm(form.categoryId))
  }

  const getFieldProps = (name) => ({
    id: name,
    name,
    className: 'control',
    value: form[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  const renderError = (name) =>
    errors[name] && (
      <span className="field__error" id={`${name}-error`}>
        {errors[name]}
      </span>
    )

  return (
    <section className="block">
      <h2 className="block__title">New expense</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field field--wide">
          <label htmlFor="title">What for</label>
          <input {...getFieldProps('title')} maxLength={60} placeholder="Lunch" />
          {renderError('title')}
        </div>
        <div className="field">
          <label htmlFor="amount">Amount, ₴</label>
          <input {...getFieldProps('amount')} inputMode="decimal" placeholder="250" />
          {renderError('amount')}
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <input {...getFieldProps('date')} type="date" min={getMonthStart()} max={getToday()} />
          {renderError('date')}
        </div>
        <div className="field field--wide">
          <label htmlFor="categoryId">Category</label>
          <select {...getFieldProps('categoryId')}>
            {CATEGORIES.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit" icon={FaPlus}>
          Add expense
        </Button>
      </form>
    </section>
  )
}

export default ExpenseForm
