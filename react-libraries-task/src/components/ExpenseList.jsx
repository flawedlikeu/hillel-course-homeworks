import { FaTrashCan } from 'react-icons/fa6'
import { findCategory } from '../data/categories.js'
import { formatDate, formatMoney } from '../utils/format.js'
import CategoryIcon from './CategoryIcon.jsx'

function ExpenseList({ expenses, colors, onRemove }) {
  return (
    <section className="block">
      <h2 className="block__title">Expenses</h2>
      {expenses.length === 0 ? (
        <p className="empty">Nothing spent this month yet.</p>
      ) : (
        <ul className="expenses">
          {expenses.map((expense) => {
            const { id, title, amount, categoryId, date } = expense
            return (
              <li className="expense" key={id}>
                <CategoryIcon categoryId={categoryId} color={colors[categoryId]} />
                <span className="expense__info">
                  <span className="expense__title">{title}</span>
                  <span className="expense__meta">
                    {findCategory(categoryId).name}, {formatDate(date)}
                  </span>
                </span>
                <span className="expense__amount">{formatMoney(amount)}</span>
                <button
                  className="icon-button"
                  type="button"
                  aria-label={`Delete ${title}`}
                  onClick={() => onRemove(expense)}
                >
                  <FaTrashCan aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default ExpenseList
