import Section from '../layout/Section.jsx'
import TagList from '../ui/TagList.jsx'
import skills from '../../data/skills.js'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Toolkit">
      <dl className="divide-y divide-line overflow-hidden glass rounded-2xl">
        {skills.map(({ group, items }) => (
          <div key={group} className="grid gap-3 px-5 py-5 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-6 sm:px-8">
            <dt className="text-sm font-medium text-heading">{group}</dt>
            <dd>
              <TagList items={items} label={group} className="" />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
