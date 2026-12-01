const Button = ({ onSubmit }: { onSubmit: React.MouseEventHandler<HTMLButtonElement> }) => {
  return (
    <button
      onClick={onSubmit}
      className="h-12 w-20 rounded-xl bg-green-700 p-3 text-white hover:bg-green-900"
    >
      Add
    </button>
  )
}

export default Button
