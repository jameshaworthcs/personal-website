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
      {tags.map((tag) => (
        <li
          key={tag}
          className="after:mx-2 after:text-muted-foreground after:content-['·'] last:after:content-none"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
