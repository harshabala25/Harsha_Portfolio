import Section from './Section'
import Link from './Link'
import Tag from './Tag'
import { experience } from '../data/portfolio'

const muted = 'text-neutral-600'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="space-y-12">
        {experience.map((job) => (
          <li key={job.title + job.org}>
            <div className="flex items-start gap-4">
              {/* Decorative: the organization name is written out next to it. */}
              <img
                src={job.logo}
                alt=""
                className="h-12 w-12 shrink-0 rounded border border-neutral-200 object-cover"
              />
              <div>
                <h3 className="font-semibold">{job.title}</h3>
                <p className={muted}>{job.org}</p>
                <p className={`mt-1 font-mono text-xs ${muted}`}>
                  {job.dates} · {job.location}
                </p>
              </div>
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-neutral-400">
              {job.bullets.map((b, i) => (
                <li key={i}>
                  {typeof b === 'string' ? (
                    b
                  ) : (
                    <>
                      {b.before}
                      <Link href={b.href}>{b.linkText}</Link>
                      {b.after}
                    </>
                  )}
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
              {job.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
