/**
 * Link styled as a button. `primary` = white filled (like "Start reading"),
 * `outline` = bordered (like "See progress and log").
 */
export default function Button({ href, children, variant = 'primary', external = false, srHint, className = '' }) {
  const styles =
    variant === 'primary'
      ? 'bg-heading text-bg hover:opacity-90'
      : 'border border-line-strong text-heading hover:border-muted hover:bg-card-strong'
  return (
    <a
      href={href}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${styles} ${className}`}
      {...(external && { target: '_blank', rel: 'noreferrer noopener' })}
    >
      {children}
      {(srHint || external) && <span className="sr-only">{srHint ?? ' (opens in a new tab)'}</span>}
    </a>
  )
}
