import { getMonthStart, getToday } from './format.js'

const MAX_AMOUNT = 1000000

export function validateExpense({ title, amount, date }) {
  const errors = {}
  const parsedAmount = Number(amount.replace(',', '.'))

  if (!title.trim()) errors.title = 'Enter what you spent the money on'
  if (!amount.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    errors.amount = 'Enter an amount greater than zero'
  } else if (parsedAmount > MAX_AMOUNT) {
    errors.amount = 'The amount is too large'
  }
  if (!date || date < getMonthStart() || date > getToday()) {
    errors.date = 'Pick a date in this month, not in the future'
  }

  return { errors, amount: Math.round(parsedAmount * 100) / 100 }
}
