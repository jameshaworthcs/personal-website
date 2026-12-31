import Link from 'next/link'
import { A } from '@/components/a'
import type { Block } from '@/content/posts/types'

const linkClass =
  'font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground'

// `code` and [links](href), the only markup a post's text can hold
function Inline({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith('`'))
      return (
        <code
          key={i}
          className="rounded-sm bg-muted px-1 py-0.5 font-mono text-sm [overflow-wrap:anywhere]"
        >
          {part.slice(1, -1)}
        </code>
      )
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return part
    const [, label, href] = link
    return href.startsWith('/') ? (
      <Link key={i} href={href} className={linkClass}>
        {label}
      </Link>
    ) : (
      <A key={i} href={href} className={linkClass}>
        {label}
      </A>
    )
  })
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => {
    if (typeof block === 'string')
      return (
        <p key={i} className="mb-3 max-w-[56ch] text-base leading-relaxed">
          <Inline text={block} />
        </p>
      )
    if ('code' in block)
      return (
        // Focusable, so that a long line can be scrolled from the keyboard
        <section
          key={i}
          aria-label={block.label}
          tabIndex={0}
          className="my-5 overflow-x-auto rounded-lg border bg-card p-4 text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <pre className="font-mono">
            <code>{block.code}</code>
          </pre>
        </section>
      )
    const List = block.ordered ? 'ol' : 'ul'
    return (
      <List
        key={i}
        className={`mb-3 max-w-[56ch] space-y-1.5 pl-6 text-base leading-relaxed ${block.ordered ? 'list-decimal' : 'list-disc'}`}
      >
        {block.list.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </List>
    )
  })
}
