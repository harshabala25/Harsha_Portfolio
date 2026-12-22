import { useState } from 'react'
import Link from './Link'
import { about } from '../data/portfolio'

export default function Hero() {
  // If public/images/hero.jpg doesn't exist yet: dev shows a placeholder frame, production hides the slot.
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <section id="top" className="flex items-start justify-between gap-8 py-20">
      <div className="max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight">{about.name}</h1>
        <p className="mt-2 text-neutral-600">{about.role}</p>
        <p className="mt-6">{about.summary}</p>
        <p className="mt-3 text-neutral-600">{about.interests}</p>
        <p className="mt-8 text-sm font-semibold">{about.connect}</p>
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <Link href={`mailto:${about.email}`}>Email</Link>
          <Link href={about.github} arrow>GitHub</Link>
          <Link href={about.linkedin} arrow>LinkedIn</Link>
        </p>
      </div>

      {photoMissing && !import.meta.env.DEV ? null : photoMissing ? (
        // Placeholder frame, shown only in `npm run dev`, until public/images/hero.jpg exists
        <div className="relative hidden aspect-[4/5] w-40 shrink-0 overflow-hidden rounded-lg border border-neutral-200 text-neutral-300 sm:block">
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" />
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" />
          </svg>
          <span className="absolute bottom-2 left-2 bg-paper px-1.5 font-mono text-xs text-neutral-600">
            hero.jpg
          </span>
        </div>
      ) : (
        <img
          src={about.heroImage}
          alt={`${about.name}`}
          onError={() => setPhotoMissing(true)}
          className="hidden aspect-[4/5] w-40 shrink-0 rounded-lg border border-neutral-200 object-cover sm:block"
        />
      )}
    </section>
  )
}
