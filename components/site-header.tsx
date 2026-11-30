import Link from 'next/link'
import { A } from '@/components/a'
import { ThemeToggle } from '@/components/theme-toggle'
import { MobileMenu } from '@/components/mobile-menu'
import { navLinks } from '@/lib/nav'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur-md print:hidden">
      <A
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-md"
      >
        Skip to content
      </A>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3 sm:gap-4"
      >
        <Link
          href="/"
          className="flex items-center gap-2 whitespace-nowrap text-base font-semibold tracking-tight text-foreground transition-colors duration-150 ease-out hover:text-link sm:gap-2.5"
        >
          <span
            aria-hidden="true"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary text-sm font-semibold tracking-tight text-primary-foreground"
          >
            JH
          </span>
          James Haworth
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-5 text-sm md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/cv"
            className="rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-muted sm:px-3 md:ml-2"
          >
            CV
          </Link>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </nav>
    </header>
  )
}
