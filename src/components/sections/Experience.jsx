import { BriefcaseBusiness } from 'lucide-react'
import Section from '../layout/Section.jsx'
import TagList from '../ui/TagList.jsx'
import Pill from '../ui/Pill.jsx'
import experience from '../../data/experience.js'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve worked">
      <ol className="divide-y divide-line overflow-hidden glass rounded-2xl">
        {experience.map((job) => (
          <li key={`${job.org}-${job.dates}`} className="flex gap-5 px-5 py-6 sm:px-7">
            <span aria-hidden="true" className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-heading sm:flex">
              <BriefcaseBusiness className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div>
                  <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold text-heading md:text-lg">
                    <span>
                      {job.role} · {job.org}
                    </span>
                    {job.status && <Pill>{job.status}</Pill>}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{job.team}</p>
                </div>
                <p className="font-mono text-xs text-muted">{job.dates}</p>
              </div>
              <p className="mt-5 font-semibold text-heading">{job.project}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-muted">
                {job.points.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
              {job.extension && (
                <div className="mt-6 border-t border-line pt-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Pill solid>{job.extension.label}</Pill>
                    <p className="font-semibold text-heading">{job.extension.title}</p>
                  </div>
                  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-muted">
                    {job.extension.points.map((point) => (
                      <li key={point.slice(0, 24)}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
              <TagList items={job.stack} label="Technologies used" className="mt-6" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
