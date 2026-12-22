import Section from './Section'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <h3 className="font-semibold">{education.school}</h3>
      <p className="text-neutral-600">{education.degree}</p>
      <p className="mt-1 font-mono text-xs text-neutral-600">
        {education.graduation}
      </p>
    </Section>
  )
}
