const ITEMS = [
  { key: 'panelRenders', label: 'Panel renders' },
  { key: 'calculations', label: 'Expensive calculations' },
  { key: 'lastCalculationMs', label: 'Last calculation' },
  { key: 'rowRenders', label: 'Row renders' },
  { key: 'lastRenderMs', label: 'Last panel render' },
]

function MetricsBoard({ store }) {
  return (
    <dl className="metrics" ref={store.attachBoard}>
      {ITEMS.map(({ key, label }) => (
        <div className="metrics__item" key={key}>
          <dt>{label}</dt>
          <dd data-metric={key}>0</dd>
        </div>
      ))}
    </dl>
  )
}

export default MetricsBoard
