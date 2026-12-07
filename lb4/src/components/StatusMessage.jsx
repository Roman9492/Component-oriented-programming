const messages = {
  loading: 'Завантаження даних з USGS...',
  empty: 'За обраними фільтрами подій не знайдено',
}

function StatusMessage({ type, error, onRetry }) {
  if (type === 'error') {
    return (
      <div className="status status--error">
        <p>Не вдалося завантажити дані: {error}</p>
        <button onClick={onRetry}>Спробувати ще раз</button>
      </div>
    )
  }

  return <div className="status">{messages[type]}</div>
}

export default StatusMessage
