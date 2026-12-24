/** Small rounded label. `solid` = accent tint, default = neutral outline. */
export default function Pill({ children, solid = false, as: Tag = 'span' }) {
  return (
    <Tag
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs leading-5 ${
        solid ? 'bg-accent-soft text-accent' : 'border border-line-strong text-text'
      }`}
    >
      {children}
    </Tag>
  )
}
