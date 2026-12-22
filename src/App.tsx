import ThemeToggle from './components/ThemeToggle'
import Section from './components/Section'
import Link from './components/Link'
import { about, experience, projects, skills, education } from './data/portfolio'

const muted = 'text-neutral-600 dark:text-neutral-400'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-[#fafafa] focus:p-2 dark:focus:bg-[#111111]"
      >
        Skip to content
      </a>
      <ThemeToggle />

      <main id="main" className="mx-auto max-w-[700px] px-6 pb-24">
        {/* About */}
        <header id="about" className="pt-24 pb-14">
          <h1 className="text-3xl font-semibold tracking-tight">{about.name}</h1>
          <p className="mt-4 text-lg">{about.summary}</p>
          <p className={`mt-4 text-sm ${muted}`}>
            {about.location} ·{' '}
            <Link href={`mailto:${about.email}`}>{about.email}</Link> ·{' '}
            <Link href={about.linkedin}>LinkedIn</Link> · <Link href={about.github}>GitHub</Link>
          </p>
        </header>

        <Section id="experience" title="Experience">
          <ul className="space-y-10">
            {experience.map((job) => (
              <li key={job.title + job.org}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-6">
                  <h3 className="font-medium">
                    {job.title} <span className={`font-normal ${muted}`}>· {job.org}</span>
                  </h3>
                  <p className={`shrink-0 font-mono text-sm ${muted}`}>{job.dates}</p>
                </div>
                <p className={`text-sm ${muted}`}>{job.location}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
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
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="space-y-10">
            {projects.map((p) => (
              <li key={p.name}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-6">
                  <h3 className="font-medium">
                    {p.name} <span className={`font-normal ${muted}`}>· {p.tagline}</span>
                  </h3>
                  <p className={`shrink-0 font-mono text-sm ${muted}`}>{p.dates}</p>
                </div>
                <p className="mt-1 text-sm">
                  <Link href={p.live} label={`${p.name} live site`}>Live</Link> ·{' '}
                  <Link href={p.repo} label={`${p.name} repository`}>Repo</Link>
                </p>
                <p className={`mt-1 font-mono text-sm ${muted}`}>{p.tech.join(', ')}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-3">
            {skills.map((group) => (
              <div key={group.label} className="sm:flex sm:gap-6">
                <dt className={`text-sm sm:w-44 sm:shrink-0 ${muted}`}>{group.label}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-6">
            <h3 className="font-medium">{education.school}</h3>
            <p className={`shrink-0 font-mono text-sm ${muted}`}>{education.graduation}</p>
          </div>
          <p className={muted}>
            {education.degree} · GPA {education.gpa}
          </p>
        </Section>
      </main>
    </>
  )
}
