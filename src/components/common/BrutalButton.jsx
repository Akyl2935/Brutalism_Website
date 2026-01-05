import { Link } from 'react-router'
import './BrutalButton.css'

function BrutalButton({
  children,
  variant = 'primary',
  size = 'medium',
  to,
  href,
  onClick,
  className = '',
  ...props
}) {
  const classes = `brutal-button brutal-button--${variant} brutal-button--${size} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

export default BrutalButton
