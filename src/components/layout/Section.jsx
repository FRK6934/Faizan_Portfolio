/** Page section: mono accent eyebrow, semibold title, optional subtitle. `first` removes the top spacing. */
export default function Section({ id, eyebrow, title, subtitle, first = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 lg:scroll-mt-10 ${first ? '' : 'pt-16 md:pt-20 lg:pt-24'}`}
    >
      {eyebrow && <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>}
      <h2 id={`${id}-heading`} className="mt-2 text-2xl font-semibold tracking-tight text-heading md:mt-3 md:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-2">{subtitle}</p>}
      <div className="mt-6 md:mt-8">{children}</div>
    </section>
  )
}
