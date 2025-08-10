const Salary = ({salaryDetails, onClickSalary}) => {
  const {label, salaryRangeId} = salaryDetails

  const onChanged = event => {
    onClickSalary(event.target.value)
  }

  const radioId = `salary-${salaryRangeId}`

  return (
    <li className="flex items-center gap-2 flex-wrap text-sm sm:text-base">
      <input
        type="radio"
        id={radioId}
        name="salary"
        value={salaryRangeId}
        onChange={onChanged}
        className="w-4 h-4 accent-blue-500"
      />
      <label
        htmlFor={radioId}
        className="cursor-pointer break-words whitespace-normal"
      >
        {label}
      </label>
    </li>
  )
}

export default Salary
