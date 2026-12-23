function Button({ children, icon: Icon, variant = 'primary', type = 'button', ...rest }) {
  return (
    <button className={`button button--${variant}`} type={type} {...rest}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </button>
  )
}

export default Button
