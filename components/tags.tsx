export function Tags({
  tags,
  className = '',
}: {
  tags: string[]
  className?: string
}) {
  if (tags.length === 0) return null
  return (
    <ul
      aria-label="Skills"
      className={`flex flex-wrap items-center gap-y-1 text-sm text-muted-foreground ${className}`}
    >
      {tags.map((tag, i) => (
        <li key={tag} className="inline-flex items-center">
          {i > 0 && (
            <span
              aria-hidden="true"
              className="mx-2 select-none text-muted-foreground"
            >
              ·
            </span>
          )}
          {tag}
        </li>
      ))}
    </ul>
  )
}
