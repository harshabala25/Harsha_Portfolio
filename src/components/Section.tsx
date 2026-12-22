import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

// Editorial 2-column grid: heading on the left (1/4), content on the right (3/4).
// On phones the two columns stack. A 1px hairline divides each section.
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-14 border-t border-neutral-200 py-20 md:flex md:gap-8"
    >
      <h2
        id={`${id}-title`}
        className="mb-8 text-sm font-semibold uppercase tracking-widest text-neutral-600 md:sticky md:top-24 md:mb-0 md:w-1/4 md:self-start"
      >
        {title}
      </h2>
      <div className="md:w-3/4">{children}</div>
    </section>
  )
}
