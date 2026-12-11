function Checkbox({ id, label, error, invalid = false, ...props }) {
  const errorId = invalid ? `${id}-error` : undefined

  return (
    <div className={invalid ? 'checkbox checkbox--invalid' : 'checkbox'}>
      <input
        className="checkbox__control"
        id={id}
        type="checkbox"
        aria-invalid={invalid}
        aria-describedby={errorId}
        {...props}
      />
      <label className="checkbox__label" htmlFor={id}>
        {label}
      </label>
      {invalid && (
        <p className="field__error checkbox__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}

export default Checkbox
