import './StatusMessage.css'

function StatusMessage({ type, message }) {
  return (
    <p
      className={`status-message status-message--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {message}
    </p>
  )
}

export default StatusMessage
