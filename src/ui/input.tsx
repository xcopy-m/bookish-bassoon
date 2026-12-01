const Input = ({
  fieldName,
  state,
  setState,
}: {
  fieldName: string
  state: string
  setState: React.Dispatch<React.SetStateAction<string>>
}) => {
  return (
    <div className="flex flex-col gap-2 p-2">
      <label htmlFor="name">{fieldName}</label>
      <input
        className="rounded-md border-2 border-gray-700 p-2"
        type="text"
        id="name"
        placeholder="Enter..."
        value={state}
        onChange={(e) => setState(e.target.value)}
      />
    </div>
  )
}

export default Input
