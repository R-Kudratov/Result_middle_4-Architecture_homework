import { CharacterCardLayout } from '@entities'
import { Loader } from '@shared/ui'
import { useInfiniteScroll } from '@shared/hooks'
import { API_CONFIG } from '@shared/api'
import type { CharacterType } from '@shared/types'

const Characters = () => {
  const { data, isInitialLoading, isLoading, lasElementRef } =
    useInfiniteScroll<CharacterType>(API_CONFIG.ENDPOINTS.CHARACTERS)

  if (isInitialLoading) {
    return <Loader />
  }

  return (
    <div className='flex flex-wrap justify-center gap-5'>
      {data.map((character, index) => (
        <div
          ref={index === data.length - 1 ? lasElementRef : undefined}
          key={character.id}
        >
          <CharacterCardLayout characterData={character} />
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

export default Characters
