function Toggle({ label, options, value, onChange }) {
  return (
    <div className="toggle">
      <span className="toggle-label">{label}</span>
      <div className="toggle-group">
        {options.map((option) => (
          <button
            key={option.value}
            className={
              option.value === value
                ? 'toggle-btn toggle-btn--active'
                : 'toggle-btn'
            }
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Toggle