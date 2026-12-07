import { Link } from 'react-router'

function NotFoundMessage({ title, text }) {
  return (
    <div className="not-found">
      <h2>{title}</h2>
      <p>{text}</p>
      <Link className="back-link" to="/">
        ← На головну
      </Link>
    </div>
  )
}

export default NotFoundMessage
