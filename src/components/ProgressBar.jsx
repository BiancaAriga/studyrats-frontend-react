import './ProgressBar.css'

function ProgressBar({ value, label, showValue = true }) {
  return (
    <div className="progress-bar">
      <div className="progress-bar__header">
        <span>{label}</span>

        {showValue && <strong>{value}%</strong>}
      </div>

      <progress
        className="progress-bar__track"
        value={value}
        max="100"
        aria-label={label}
      />
    </div>
  )
}

export default ProgressBar
