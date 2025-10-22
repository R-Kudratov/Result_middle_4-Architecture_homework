import { NavigateButton } from '@features'
import NotFoundImage from '/images/404.png'

export const ErrorLayout = () => {
  return (
    <div className='text-center'>
      <img src={NotFoundImage} alt='404' className='w-120 mx-auto' />
      <h2 className='text-2xl font-semibold text-gray-600 mb-8'>
        Ой! Похоже что-то пошло не так
      </h2>
      <p className='text-lg text-gray-500 mb-8 max-w-2xl mx-auto'>
        Но не волнуйтесь - мы поможем вам вернуться домой!
      </p>
      <NavigateButton to={'/'}>Вернуться домой</NavigateButton>
    </div>
  )
}
