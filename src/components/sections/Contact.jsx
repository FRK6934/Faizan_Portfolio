import { FileText, Mail } from 'lucide-react'
import Section from '../layout/Section.jsx'
import Pill from '../ui/Pill.jsx'
import Button from '../ui/Button.jsx'
import { GitHubIcon } from '../ui/Icons.jsx'
import profile from '../../data/profile.js'

export default function Contact() {
  const { links } = profile
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something">
      <div className="glass-strong rounded-2xl p-5 sm:p-8">
        <Pill solid>Get in touch</Pill>
        <p className="mt-4 max-w-2xl">{profile.availability} The fastest way to reach me is email.</p>
        <p className="mt-5 text-lg font-semibold tracking-tight break-all text-heading md:text-2xl">{links.email}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`mailto:${links.email}`}>
            <Mail aria-hidden="true" className="h-4 w-4" /> Email me
          </Button>
          <Button href={links.resume} variant="outline" external srHint=" (PDF, opens in a new tab)">
            <FileText aria-hidden="true" className="h-4 w-4" /> Resume
          </Button>
          <Button href={links.github} variant="outline" external>
            <GitHubIcon className="h-4 w-4" /> GitHub
          </Button>
        </div>
      </div>
    </Section>
  )
}
