import profile from '../../data/profile.js'

/** Page header: role, name, tagline. Always the first thing on the page. */
export default function Intro() {
  return (
    <header id="top" className="scroll-mt-24 pb-12 md:pb-16 lg:scroll-mt-10 lg:pt-6">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{profile.role}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-heading md:mt-4 md:text-5xl">{profile.name}</h1>
      <p className="mt-3 max-w-2xl text-base md:mt-4 md:text-lg md:leading-8">{profile.tagline}</p>
    </header>
  )
}
