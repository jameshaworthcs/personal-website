import Link from 'next/link'
import { A } from '@/components/a'
import { lastUpdated, monthYear } from '@/lib/last-updated'

export function Footer() {
  return (
    <footer className="border-t print:hidden">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p className="tabular-nums">Updated {monthYear(lastUpdated())}</p>
        <p className="flex gap-5">
          <A
            href="https://github.com/jameshaworthcs/personal-website"
            className="transition-colors duration-150 ease-out hover:text-foreground"
          >
            Source code
          </A>
          <Link
            href="/privacy"
            className="transition-colors duration-150 ease-out hover:text-foreground"
          >
            Privacy
          </Link>
        </p>
      </div>
    </footer>
  )
}
