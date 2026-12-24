export default function Tag({ children }) {
  return (
    <li className="rounded-md border border-line bg-card-strong px-2 py-0.5 font-mono text-xs text-text">
      {children}
    </li>
  )
}
