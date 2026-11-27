import { Component } from 'react'
import StatelessCounterDisplay from './StatelessCounterDisplay.jsx'

const STEPS = [1, 5, 10]

class ClassCounter extends Component {
  constructor(props) {
    super(props)
    this.state = {
      count: Number(localStorage.getItem(props.storageKey)) || 0,
      step: STEPS[0],
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      localStorage.setItem(this.props.storageKey, String(this.state.count))
    }
  }

  increment = () => this.setState((prev) => ({ count: prev.count + prev.step }))

  decrement = () => this.setState((prev) => ({ count: prev.count - prev.step }))

  reset = () => this.setState({ count: 0 })

  setStep = (step) => this.setState({ step })

  render() {
    const { count, step } = this.state

    return (
      <section className="card">
        <h2>Class component (lifecycle)</h2>
        <StatelessCounterDisplay title="this.state + componentDidUpdate" count={count} step={step} />
        <div className="steps">
          {STEPS.map((value) => (
            <button
              key={value}
              type="button"
              className={value === step ? 'chip chip--active' : 'chip'}
              onClick={() => this.setStep(value)}
            >
              ×{value}
            </button>
          ))}
        </div>
        <div className="controls">
          <button type="button" className="button" onClick={this.decrement}>−</button>
          <button type="button" className="button button--ghost" onClick={this.reset}>Reset</button>
          <button type="button" className="button" onClick={this.increment}>+</button>
        </div>
      </section>
    )
  }
}

export default ClassCounter
