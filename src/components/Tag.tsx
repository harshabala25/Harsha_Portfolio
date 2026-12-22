// Small monochrome pill for a technology name.
export default function Tag({ children }: { children: string }) {
  return (
    <li className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-700">
      {children}
    </li>
  )
}
