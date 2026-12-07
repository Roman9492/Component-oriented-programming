import { useDashboardStore } from '../store/useDashboardStore'
import { selectIsFavorite, selectToggleFavorite } from '../store/selectors'

function FavoriteButton({ id, withLabel = false }) {
  const isFavorite = useDashboardStore(selectIsFavorite(id))
  const toggleFavorite = useDashboardStore(selectToggleFavorite)

  const handleClick = (event) => {
    event.stopPropagation()
    toggleFavorite(id)
  }

  const icon = isFavorite ? '★' : '☆'
  const label = isFavorite ? 'Видалити з обраного' : 'Додати в обране'

  return (
    <button
      className={isFavorite ? 'fav-btn fav-btn--active' : 'fav-btn'}
      onClick={handleClick}
      onKeyDown={(event) => event.stopPropagation()}
      aria-label={label}
      aria-pressed={isFavorite}
      title={label}
    >
      {icon}
      {withLabel && <span> {isFavorite ? 'В обраному' : 'Додати в обране'}</span>}
    </button>
  )
}

export default FavoriteButton
