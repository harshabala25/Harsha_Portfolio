import type { ReactNode } from 'react'

interface LinkProps {
  href: string
  children: ReactNode
  label?: string // optional longer name for screen readers
  arrow?: boolean // adds a trailing ↗ to mark an external link
}

// The one place the accent color is used for text. External links open in a new tab.
export default function Link({ href, children, label, arrow }: LinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="text-accent underline decoration-neutral-300 underline-offset-4 transition-colors duration-150 hover:decoration-current"
    >
      {children}
      {arrow && <span aria-hidden="true"> ↗</span>}
    </a>
  )
}
