import { useState } from 'react'
import Section from './Section'
import Link from './Link'
import Tag from './Tag'
import { projects } from '../data/portfolio'

const muted = 'text-neutral-600'

// 16:9 screenshot. If the file isn't in public/images yet, show a flat placeholder frame instead.
function Shot({ src, name }: { src?: string; name: string }) {
  const [missing, setMissing] = useState(false)

  // No image for this project: show its name in the same frame.
  if (!src) {
    return (
      <div className="flex aspect-video items-center justify-center rounded border border-neutral-200 bg-neutral-100">
        <span className="text-xl font-semibold tracking-tight">{name}</span>
      </div>
    )
  }

  if (missing) {
    return (
      <div className="relative aspect-video overflow-hidden rounded border border-neutral-200 text-neutral-300">
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" />
        </svg>
        <span className="absolute bottom-2 left-2 bg-paper px-1.5 font-mono text-xs text-neutral-600">
          {src.replace('/images/', '')}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`${name} screenshot`}
      onError={() => setMissing(true)}
      className="aspect-video w-full rounded border border-neutral-200 object-cover"
    />
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-5 lg:grid-cols-2">
        {projects.map((p) => (
          <li
            key={p.name}
            className="flex flex-col rounded-lg border border-neutral-200 p-5"
          >
            <Shot src={p.image} name={p.name} />

            <h3 className="mt-4 font-semibold">{p.name}</h3>
            <p className={`text-sm ${muted}`}>{p.tagline}</p>
            <p className={`mt-1 font-mono text-xs ${muted}`}>{p.dates}</p>

            <ul className="mt-4 list-disc space-y-2 pl-4 text-sm marker:text-neutral-400">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
              {p.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>

            <p className="mt-auto flex gap-5 pt-5 text-sm">
              <Link href={p.live} label={`${p.name} live site`} arrow>Live</Link>
              <Link href={p.repo} label={`${p.name} source code`} arrow>Code</Link>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
