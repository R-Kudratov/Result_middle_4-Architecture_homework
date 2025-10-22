export const Button = ({
  onClick,
  children,
}: {
  onClick?: () => void
  children: React.ReactNode
}) => {
  return (
    <button
      onClick={onClick}
      className='inline-block px-5 py-2.5 text-bold bg-green-600 hover:bg-green-800 rounded-full duration-200 ease-in-out'
    >
      {`${children}`}
    </button>
  )
}
