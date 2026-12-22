import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

// A titled block with a 1px hairline divider on top.
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-neutral-200 py-12 dark:border-neutral-800"
    >
      <h2 id={`${id}-title`} className="mb-8 text-sm font-medium uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
        {title}
      </h2>
      {children}
    </section>
  )
}
