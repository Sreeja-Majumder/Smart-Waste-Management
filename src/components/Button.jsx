import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-lagoon text-white hover:bg-night shadow-glow',
  secondary: 'bg-white text-night ring-1 ring-smoke hover:ring-lagoon/40',
  sun: 'bg-sun text-white hover:bg-leaf',
  dark: 'bg-night text-white hover:bg-lagoon',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-base',
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-panel font-semibold transition duration-200 ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link to={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
