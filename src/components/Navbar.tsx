import { about } from '../data/portfolio'

const links = ['Experience', 'Projects', 'Skills', 'Education']

// Sticky bar. Solid background (no blur) with a hairline underneath.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-paper">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <a href="#top" className="font-semibold tracking-tight">
          {about.name}
        </a>
        <nav aria-label="Sections" className="hidden gap-6 text-sm sm:flex">
          {links.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              className="text-neutral-600 transition-colors duration-150 hover:text-ink"
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
