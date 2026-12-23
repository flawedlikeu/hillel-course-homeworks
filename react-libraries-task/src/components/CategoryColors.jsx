import { useState } from 'react'
import { HexColorInput, HexColorPicker } from 'react-colorful'
import { FaRotateLeft } from 'react-icons/fa6'
import { CATEGORIES, findCategory } from '../data/categories.js'
import Button from './Button.jsx'
import CategoryIcon from './CategoryIcon.jsx'

function CategoryColors({ colors, onColorChange, onReset }) {
  const [selectedId, setSelectedId] = useState(CATEGORIES[0].id)
  const { name } = findCategory(selectedId)
  const handleChange = (color) => onColorChange(selectedId, color)

  return (
    <section className="block">
      <h2 className="block__title">Category colors</h2>
      <div className="colors">
        <div className="colors__list" role="group" aria-label="Category to recolor">
          {CATEGORIES.map((category) => (
            <button
              className="colors__category"
              key={category.id}
              type="button"
              aria-pressed={category.id === selectedId}
              onClick={() => setSelectedId(category.id)}
            >
              <CategoryIcon categoryId={category.id} color={colors[category.id]} />
              {category.name}
            </button>
          ))}
        </div>
        <div className="colors__picker">
          <HexColorPicker color={colors[selectedId]} onChange={handleChange} />
          <HexColorInput
            className="control"
            color={colors[selectedId]}
            onChange={handleChange}
            prefixed
            aria-label={`Color of ${name}`}
          />
          <Button variant="secondary" icon={FaRotateLeft} onClick={onReset}>
            Reset all
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CategoryColors
