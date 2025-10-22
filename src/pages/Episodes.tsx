import { EpisodeCardLayout } from '@entities'
import { Loader } from '@shared/ui'
import { useInfiniteScroll } from '@shared/hooks'
import { API_CONFIG } from '@shared/api'
import type { EpisodeType } from '@shared/types'

const Episodes = () => {
  const { data, isInitialLoading, isLoading, lasElementRef } =
    useInfiniteScroll<EpisodeType>(API_CONFIG.ENDPOINTS.EPISODES)

  if (isInitialLoading) {
    return <Loader />
  }

  return (
    <div className='flex flex-wrap justify-center gap-5'>
      {data.map((episode, index) => (
        <div ref={index === data.length - 1 ? lasElementRef : undefined} key={episode.id}>
          <EpisodeCardLayout episodeData={episode} />
        </div>
      ))}
      {isLoading && (
        <div className='w-full relative py-6'>
          <Loader />
        </div>
      )}
    </div>
  )
}

export default Episodes
