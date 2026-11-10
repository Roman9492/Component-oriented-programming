import { useState } from 'react'

function Counter({ label, initial = 0, min = 0, max = 9, step = 0.5 }) {
  const [value, setValue] = useState(initial)

  const handleIncrement = () => {
    setValue((prev) => Math.min(prev + step, max))
  }

  const handleDecrement = () => {
    setValue((prev) => Math.max(prev - step, min))
  }

  const handleReset = () => {
    setValue(initial)
  }

  return (
    <div className="counter">
      <span className="counter-label">{label}</span>
      <div className="counter-controls">
        <button onClick={handleDecrement} disabled={value <= min}>
          −
        </button>
        <span className="counter-value">{value.toFixed(1)}</span>
        <button onClick={handleIncrement} disabled={value >= max}>
          +
        </button>
        <button className="counter-reset" onClick={handleReset}>
          Скинути
        </button>
      </div>
    </div>
  )
}

export default Counter