import Section from './Section'
import Tag from './Tag'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-6">
        {skills.map((group) => (
          <div key={group.label} className="lg:flex lg:gap-6">
            <dt className="mb-2 text-sm font-medium lg:mb-0 lg:w-40 lg:shrink-0 lg:pt-0.5">
              {group.label}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
