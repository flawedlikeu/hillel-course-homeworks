function Input({ id, label, hint, error, invalid = false, as = 'input', children, ...props }) {
  const Control = as
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = invalid ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={invalid ? 'field field--invalid' : 'field'}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <Control
        className="field__control"
        id={id}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        {...props}
      >
        {children}
      </Control>
      {hint && (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {invalid && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}

export default Input
