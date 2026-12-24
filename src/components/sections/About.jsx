import { GraduationCap } from 'lucide-react'
import Section from '../layout/Section.jsx'
import Pill from '../ui/Pill.jsx'
import profile from '../../data/profile.js'
import { education, highlights } from '../../data/education.js'

export default function About({ first = false }) {
  return (
    <Section id="about" eyebrow="About" title="A bit about me" first={first}>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-4 glass rounded-2xl p-5 sm:p-7">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <div className="space-y-6 xl:self-start">
          {education.map((e) => (
            <div key={e.school} className="glass-strong rounded-2xl p-6">
              <div className="flex items-center justify-between gap-3">
                <GraduationCap aria-hidden="true" className="h-5 w-5 text-heading" strokeWidth={1.9} />
                <Pill solid>{e.dates}</Pill>
              </div>
              <h3 className="mt-3 text-base font-semibold leading-snug text-heading">{e.school}</h3>
              <p className="mt-1">{e.degree}</p>
            </div>
          ))}
        </div>
      </div>

      <h3 className="mt-10 text-base font-semibold text-heading md:text-lg">Leadership &amp; achievements</h3>
      <ul className="glass mt-5 grid overflow-hidden rounded-2xl sm:grid-cols-2">
        {highlights.map((h) => (
          <li key={h.title} className="border-t border-line px-6 py-5 first:border-t-0 sm:px-7 sm:odd:border-r sm:[&:nth-child(2)]:border-t-0">
            <p className="font-semibold leading-snug text-heading">{h.title}</p>
            <p className="mt-1 text-sm">{h.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
