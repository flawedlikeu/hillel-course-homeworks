import { SORT_OPTIONS } from '../utils/analyzeProducts.js'

function Controls({ query, onQueryChange, sortBy, onSortChange, note, onNoteChange, onReset }) {
  return (
    <section className="controls" aria-label="Controls">
      <fieldset className="controls__group">
        <legend className="controls__legend">Changes the list (both panels recalculate)</legend>
        <label className="field">
          <span className="field__label">Search</span>
          <input
            className="field__control"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="e.g. lamp or kitchen"
          />
        </label>
        <label className="field">
          <span className="field__label">Sort by</span>
          <select
            className="field__control"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </fieldset>

      <fieldset className="controls__group">
        <legend className="controls__legend">Does not change the list</legend>
        <label className="field field--wide">
          <span className="field__label">Notes (type here and watch the counters)</span>
          <input
            className="field__control"
            value={note}
            onChange={(event) => onNoteChange(event.target.value)}
            placeholder="Anything at all"
          />
        </label>
        <button className="button" type="button" onClick={onReset}>
          Reset counters
        </button>
      </fieldset>
    </section>
  )
}

export default Controls
