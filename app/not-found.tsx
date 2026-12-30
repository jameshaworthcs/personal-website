import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { Footer } from '@/components/footer'

// null drops what the root layout sets for the home page: this page has no
// address of its own to describe, link to or preview. Next adds the noindex.
export const metadata: Metadata = {
  title: 'Page not found',
  description: null,
  alternates: null,
  openGraph: null,
  twitter: null,
}

// GitHub Pages serves /york-wines but not /york-wines/, so send a
// trailing-slash URL to its slash-less twin, with repeated leading slashes
// collapsed to one, before showing this page
const trailingSlashFallback = `(function () {
  var p = location.pathname
  if (p.length > 1 && p.slice(-1) === '/') {
    p = p.slice(0, -1).replace(/^\\/+/, '/')
    location.replace(p + location.search + location.hash)
  }
})()`

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <script dangerouslySetInnerHTML={{ __html: trailingSlashFallback }} />
      <SiteHeader />

      <main
        id="main"
        className="grow flex items-center justify-center px-4 py-16"
      >
        <div className="w-full max-w-xl text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-[-0.03em]">
            Page not found
          </h1>
          <p className="mx-auto mb-8 max-w-[45ch] text-base leading-relaxed text-muted-foreground">
            This page doesn&apos;t exist. Try the home page, my work or my CV.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90"
            >
              Home page
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
              <Link
                href="/#work"
                className="inline-flex min-h-11 items-center text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
              >
                Selected work
              </Link>
              <Link
                href="/cv"
                className="inline-flex min-h-11 items-center text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
              >
                CV
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
