const formatTime = (date) =>
  date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

function SubmissionList({ title, items, renderItem }) {
  if (items.length === 0) return null

  return (
    <section className="submissions" aria-label={title}>
      <h3 className="submissions__title">
        {title} ({items.length})
      </h3>
      <ul className="submissions__list">
        {items.map((item) => (
          <li className="submissions__item" key={item.id}>
            <span className="submissions__text">{renderItem(item)}</span>
            <time className="submissions__time" dateTime={item.savedAt.toISOString()}>
              {formatTime(item.savedAt)}
            </time>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default SubmissionList
