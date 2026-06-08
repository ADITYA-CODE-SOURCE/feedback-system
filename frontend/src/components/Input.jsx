function Input({
  label,
  error,
  hint,
  as = 'input',
  rightElement,
  className = '',
  ...props
}) {
  const Element = as;

  return (
    <label className={`form-field ${className}`.trim()}>
      <span className="form-field__label">{label}</span>
      <div className="form-field__control">
        <Element className={`form-input ${error ? 'form-input--error' : ''}`} {...props} />
        {rightElement ? <div className="form-field__action">{rightElement}</div> : null}
      </div>
      {error ? <span className="form-field__error">{error}</span> : null}
      {!error && hint ? <span className="form-field__hint">{hint}</span> : null}
    </label>
  );
}

export default Input;
