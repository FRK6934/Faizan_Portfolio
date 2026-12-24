import { useEffect, useRef, useState } from 'react'
import { BriefcaseBusiness, FileText, FolderGit2, Mail, Menu, UserRound, Wrench, X } from 'lucide-react'
import profile from '../../data/profile.js'
import useActiveSection from '../../hooks/useActiveSection.js'
import { GitHubIcon, LinkedInIcon } from '../ui/Icons.jsx'

const MAIN = [{ id: 'about', label: 'About', Icon: UserRound }]
const SECTIONS = [
  { id: 'projects', label: 'Projects', Icon: FolderGit2 },
  { id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'skills', label: 'Skills', Icon: Wrench },
]
const END = [{ id: 'contact', label: 'Contact', Icon: Mail }]
const IDS = [...MAIN, ...SECTIONS, ...END].map((i) => i.id)

function NavGroup({ items, active, onNavigate }) {
  return (
    <ul className="space-y-1">
      {items.map(({ id, label, Icon }) => {
        const isActive = active === id
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={onNavigate}
              aria-current={isActive ? 'true' : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors ${
                isActive ? 'bg-card-strong text-heading' : 'text-text hover:bg-card hover:text-heading'
              }`}
            >
              <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.9} />
              {label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Brand() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-heading">
      <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-lg bg-card-strong text-[11px] font-semibold text-accent">
        FK
      </span>
      {profile.name}
    </a>
  )
}

function NavContent({ active, onNavigate }) {
  const { links } = profile
  return (
    <>
      <nav aria-label="Primary" className="mt-8 flex-1">
        <NavGroup items={MAIN} active={active} onNavigate={onNavigate} />
        <hr className="my-3 border-line" />
        <NavGroup items={SECTIONS} active={active} onNavigate={onNavigate} />
        <hr className="my-3 border-line" />
        <NavGroup items={END} active={active} onNavigate={onNavigate} />
      </nav>

      <ul className="mt-8 space-y-1 text-sm font-semibold" aria-label="Links">
        <li>
          <a href={links.resume} target="_blank" rel="noreferrer noopener" className="flex min-h-10 items-center gap-3 px-3 text-text hover:text-heading">
            <FileText aria-hidden="true" className="h-4 w-4" /> Resume
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={links.github} target="_blank" rel="noreferrer noopener" className="flex min-h-10 items-center gap-3 px-3 text-text hover:text-heading">
            <GitHubIcon className="h-4 w-4" /> GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        {links.linkedin && (
          <li>
            <a href={links.linkedin} target="_blank" rel="noreferrer noopener" className="flex min-h-10 items-center gap-3 px-3 text-text hover:text-heading">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        )}
      </ul>
    </>
  )
}

export default function Sidebar() {
  const active = useActiveSection(IDS)
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const drawerRef = useRef(null)
  const wasOpen = useRef(false)

  // Mobile drawer: Escape closes, page scroll is locked while open,
  // focus moves into the drawer on open and back to the button on close.
  useEffect(() => {
    if (open) {
      wasOpen.current = true
      const onKey = (e) => e.key === 'Escape' && setOpen(false)
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
      drawerRef.current?.querySelector('a')?.focus()
      return () => {
        document.removeEventListener('keydown', onKey)
        document.body.style.overflow = ''
      }
    }
    if (wasOpen.current) buttonRef.current?.focus()
  }, [open])

  // Close the drawer if the window is resized up to the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => e.matches && setOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-sidebar/40 px-5 py-7 backdrop-blur-xl lg:flex">
        {/* Divider between sidebar and page, fading out at the top and bottom */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-px bg-linear-to-b from-transparent via-white/15 to-transparent" />
        <div className="px-2">
          <Brand />
        </div>
        <NavContent active={active} />
      </aside>

      {/* Mobile: floating menu button (no top bar) */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="glass fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full text-heading lg:hidden"
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <Menu
          aria-hidden="true"
          className={`absolute h-5 w-5 transition-all duration-200 motion-reduce:transition-none ${open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}
        />
        <X
          aria-hidden="true"
          className={`absolute h-5 w-5 transition-all duration-200 motion-reduce:transition-none ${open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}
        />
      </button>

      {/* Mobile: backdrop, tap to close */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile: full-height drawer sliding in from the right */}
      <div
        id="mobile-nav"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-y-0 right-0 z-40 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-l border-line bg-bg/95 px-5 py-6 backdrop-blur-xl transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-11 items-center px-2">
          <Brand />
        </div>
        <NavContent active={active} onNavigate={() => setOpen(false)} />
      </div>
    </>
  )
}
