const Button = ({
  editStudent,
  onSubmit,
}: {
  editStudent: boolean
  onSubmit: React.MouseEventHandler<HTMLButtonElement>
}) => {
  return (
    <button
      onClick={onSubmit}
      className="h-full w-full rounded-xl bg-green-700 p-3 text-white hover:bg-green-900"
    >
      {editStudent ? 'Update' : 'Add'}
    </button>
  )
}

export default Button
