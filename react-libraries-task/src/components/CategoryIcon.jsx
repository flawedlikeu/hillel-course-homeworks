import { findCategory } from '../data/categories.js'

function CategoryIcon({ categoryId, color }) {
  const { icon: Icon } = findCategory(categoryId)

  return (
    <span className="category-icon" style={{ color }}>
      <Icon aria-hidden="true" />
    </span>
  )
}

export default CategoryIcon
