import { useEffect, useMemo, useState } from 'react'
import { CATEGORIES } from '../data/categories.js'
import { createSampleExpenses } from '../data/sampleExpenses.js'
import { isThisMonth } from './format.js'

const readStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

export function useLocalStorage(key, getInitialValue) {
  const [value, setValue] = useState(() => readStorage(key) ?? getInitialValue())

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

export function useExpenses() {
  const [allExpenses, setAllExpenses] = useLocalStorage('budget-expenses', createSampleExpenses)

  const expenses = useMemo(
    () =>
      allExpenses
        .filter(({ date }) => isThisMonth(date))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [allExpenses],
  )

  const total = expenses.reduce((sum, { amount }) => sum + amount, 0)

  const totalsByCategory = CATEGORIES.map(({ id, name }) => ({
    id,
    name,
    total: expenses
      .filter(({ categoryId }) => categoryId === id)
      .reduce((sum, { amount }) => sum + amount, 0),
  })).filter((category) => category.total > 0)

  const addExpense = (expense) => setAllExpenses((prev) => [expense, ...prev])
  const removeExpense = (id) => setAllExpenses((prev) => prev.filter((item) => item.id !== id))

  return { expenses, total, totalsByCategory, addExpense, removeExpense }
}

export function useCountdown(getRemainingTime) {
  const [remaining, setRemaining] = useState(null)

  useEffect(() => {
    const update = () => setRemaining(getRemainingTime())
    update()
    const intervalId = setInterval(update, 250)
    return () => clearInterval(intervalId)
  }, [getRemainingTime])

  return remaining
}
