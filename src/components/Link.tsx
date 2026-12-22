import type { ReactNode } from 'react'

interface LinkProps {
  href: string
  children: ReactNode
  label?: string // optional longer name for screen readers
}

// Accent-colored underlined link. External links open in a new tab.
export default function Link({ href, children, label }: LinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="text-accent underline underline-offset-2 hover:no-underline dark:text-accent-dark"
    >
      {children}
    </a>
  )
}
