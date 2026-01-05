import { Link } from 'react-router'
import './BrutalCard.css'

function BrutalCard({
  title,
  subtitle,
  image,
  to,
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  const CardWrapper = to ? Link : 'div'
  const wrapperProps = to ? { to } : {}

  return (
    <CardWrapper
      className={`brutal-card brutal-card--${variant} ${className}`}
      {...wrapperProps}
      {...props}
    >
      {image && (
        <div className="brutal-card__image-wrapper">
          <img
            src={image}
            alt={title || ''}
            className="brutal-card__image"
          />
        </div>
      )}
      <div className="brutal-card__content">
        {subtitle && (
          <span className="brutal-card__subtitle">{subtitle}</span>
        )}
        {title && (
          <h3 className="brutal-card__title">{title}</h3>
        )}
        {children}
      </div>
    </CardWrapper>
  )
}

export default BrutalCard
