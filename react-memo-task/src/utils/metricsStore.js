const FORMATTERS = {
  panelRenders: (value) => String(value),
  calculations: (value) => String(value),
  lastCalculationMs: (value) => `${value.toFixed(1)} ms`,
  rowRenders: (value) => value.toLocaleString('en-US'),
  lastRenderMs: (value) => `${value.toFixed(1)} ms`,
}

export function createMetricsStore() {
  const metrics = {
    panelRenders: 0,
    calculations: 0,
    lastCalculationMs: 0,
    rowRenders: 0,
    lastRenderMs: 0,
  }
  let renderStartedAt = 0
  let board = null

  const writeToBoard = () => {
    if (!board) return
    Object.entries(FORMATTERS).forEach(([key, format]) => {
      const node = board.querySelector(`[data-metric="${key}"]`)
      if (node) node.textContent = format(metrics[key])
    })
  }

  return {
    attachBoard(node) {
      board = node
      writeToBoard()
    },
    markRenderStart() {
      renderStartedAt = performance.now()
    },
    measureCalculation(calculate) {
      const start = performance.now()
      const result = calculate()
      metrics.calculations += 1
      metrics.lastCalculationMs = performance.now() - start
      return result
    },
    recordRowRender() {
      metrics.rowRenders += 1
    },
    recordPanelRender() {
      metrics.panelRenders += 1
      metrics.lastRenderMs = performance.now() - renderStartedAt
      writeToBoard()
    },
  }
}
