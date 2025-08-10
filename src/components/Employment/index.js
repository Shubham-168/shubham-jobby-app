const Employment = ({employmentDetails, onClickEmployment}) => {
  const {label, employmentTypeId} = employmentDetails

  const onChecked = () => {
    onClickEmployment(employmentTypeId)
  }

  const checkboxId = `employment-${employmentTypeId}`

  return (
    <li className="flex items-center gap-2 flex-wrap text-sm sm:text-base">
      <input
        type="checkbox"
        id={checkboxId}
        value={employmentTypeId}
        onChange={onChecked}
        className="w-4 h-4 accent-blue-500"
      />
      <label
        htmlFor={checkboxId}
        className="cursor-pointer break-words whitespace-normal"
      >
        {label}
      </label>
    </li>
  )
}

export default Employment
