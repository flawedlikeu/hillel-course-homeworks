import { lazy, Suspense } from 'react'
import { DEFAULT_COLORS } from '../data/categories.js'
import { useExpenses, useLocalStorage } from '../utils/hooks.js'
import { notifyAdded, notifyLimit, notifyRemoved } from '../utils/notify.jsx'
import BudgetSummary from './BudgetSummary.jsx'
import CategoryColors from './CategoryColors.jsx'
import ExpenseForm from './ExpenseForm.jsx'
import ExpenseList from './ExpenseList.jsx'

const SpendingChart = lazy(() => import('./SpendingChart.jsx'))
const DEFAULT_LIMIT = 6000

function Dashboard() {
  const { expenses, total, totalsByCategory, addExpense, removeExpense } = useExpenses()
  const [limit, setLimit] = useLocalStorage('budget-limit', () => DEFAULT_LIMIT)
  const [colors, setColors] = useLocalStorage('budget-colors', () => DEFAULT_COLORS)

  const handleAdd = (expense) => {
    addExpense(expense)
    notifyAdded(expense)
    notifyLimit({ previousTotal: total, total: total + expense.amount, limit })
  }

  const handleRemove = (expense) => {
    removeExpense(expense.id)
    notifyRemoved(expense, () => addExpense(expense))
  }

  return (
    <main>
      <BudgetSummary total={total} limit={limit} onLimitChange={setLimit} />
      <div className="columns">
        <div>
          <ExpenseForm onAdd={handleAdd} />
          <ExpenseList expenses={expenses} colors={colors} onRemove={handleRemove} />
        </div>
        <div>
          <Suspense fallback={<p className="block empty">Loading the chart…</p>}>
            <SpendingChart totalsByCategory={totalsByCategory} colors={colors} />
          </Suspense>
          <CategoryColors
            colors={colors}
            onColorChange={(id, color) => setColors((prev) => ({ ...prev, [id]: color }))}
            onReset={() => setColors(DEFAULT_COLORS)}
          />
        </div>
      </div>
    </main>
  )
}

export default Dashboard
