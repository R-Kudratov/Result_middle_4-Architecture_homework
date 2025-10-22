import { useParams } from 'react-router-dom'
import { DetailTextCardLayout } from '@entities'
import { NavigateButton } from '@features'
import { useFetch } from '@shared/hooks'
import { Loader } from '@shared/ui'
import type { LocationType } from '@shared/types'
import { API_CONFIG } from '@shared/api'

const LocationDetail = () => {
  const { id } = useParams<{ id: string }>()
  const [location, isLoading] = useFetch<LocationType>(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOCATIONS}/${id}`
  )

  if (isLoading) return <Loader />

  return (
    <div>
      {!location ? (
        <p>Локация не найдена</p>
      ) : (
        <DetailTextCardLayout name={location.name} creationDate={location.created}>
          <p>Тип: {location.type}</p>
          <p>Измерение: {location.dimension}</p>
        </DetailTextCardLayout>
      )}
      <NavigateButton to={'/locations'}>Вернуться к списку локаций</NavigateButton>
    </div>
  )
}

export default LocationDetail
