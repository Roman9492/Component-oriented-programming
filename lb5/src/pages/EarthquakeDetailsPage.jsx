import { Link, useParams } from 'react-router'
import { useFetch } from '../hooks/useFetch'
import { fetchEarthquakeById } from '../api/usgs'
import EarthquakeDetails from '../components/EarthquakeDetails'
import StatusMessage from '../components/StatusMessage'
import NotFoundMessage from '../components/NotFoundMessage'
import FavoriteButton from '../components/FavoriteButton'

function EarthquakeDetailsPage() {
  const { id } = useParams()
  const { data, loading, error, reload } = useFetch(fetchEarthquakeById, { id })

  let content
  if (loading) {
    content = <StatusMessage type="loading" />
  } else if (error) {
    content = <StatusMessage type="error" error={error} onRetry={reload} />
  } else if (data === null) {
    content = (
      <NotFoundMessage
        title="Подію не знайдено"
        text={`Події з ідентифікатором «${id}» не існує.`}
      />
    )
  } else {
    content = <EarthquakeDetails earthquake={data} />
  }

  return (
    <>
      <div className="details-top">
        <Link className="back-link" to="/">
          ← Назад до списку
        </Link>
        <FavoriteButton id={id} withLabel />
      </div>
      {content}
    </>
  )
}

export default EarthquakeDetailsPage
