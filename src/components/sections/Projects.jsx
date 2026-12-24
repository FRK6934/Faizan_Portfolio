import { ArrowUpRight } from 'lucide-react'
import Section from '../layout/Section.jsx'
import Pill from '../ui/Pill.jsx'
import Button from '../ui/Button.jsx'
import TagList from '../ui/TagList.jsx'
import { GitHubIcon } from '../ui/Icons.jsx'
import projects from '../../data/projects.js'
import profile from '../../data/profile.js'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work" subtitle="Things I’ve designed and built end to end.">
      <div className="space-y-8">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            id={`project-${p.slug}`}
            className="scroll-mt-24 glass-strong rounded-2xl p-5 sm:p-7 lg:scroll-mt-10"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Pill solid>{p.category}</Pill>
              <span className="font-mono text-xs text-muted">
                Project {i + 1} of {projects.length}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-heading md:text-xl">{p.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-muted">{p.summary}</p>
            <p className="mt-3">{p.description}</p>

            {p.stats && (
              <dl className="mt-6 grid divide-y divide-line overflow-hidden rounded-xl border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {p.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse px-5 py-4">
                    <dt className="font-mono text-xs text-muted">{s.label}</dt>
                    <dd className="text-lg font-semibold tracking-tight text-heading md:text-xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-muted">
              {p.highlights.map((h) => (
                <li key={h.slice(0, 24)}>{h}</li>
              ))}
            </ul>

            <TagList items={p.stack} label="Technologies used" className="mt-6" />

            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.source && (
                <Button href={p.links.source} external srHint={` for ${p.name} (opens in a new tab)`}>
                  <GitHubIcon className="h-4 w-4" /> View source
                </Button>
              )}
              {p.links.live && (
                <Button href={p.links.live} variant="outline" external srHint={` of ${p.name} (opens in a new tab)`}>
                  Live demo <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>

      <a
        href={profile.links.github}
        target="_blank"
        rel="noreferrer noopener"
        className="group mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold text-heading hover:text-accent"
      >
        More on GitHub
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Section>
  )
}
