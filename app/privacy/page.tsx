import type { Metadata } from 'next'
import { A } from '@/components/a'
import { SiteHeader } from '@/components/site-header'
import { Footer } from '@/components/footer'
import { AnalyticsOptOut } from '@/components/analytics-opt-out'

const description = 'What this site records about visitors, and how to opt out.'

export const metadata: Metadata = {
  title: 'Privacy',
  description,
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    type: 'website',
    url: '/privacy',
    siteName: 'James Haworth',
    locale: 'en_GB',
    title: 'Privacy · James Haworth',
    description,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'James Haworth, Software Engineer',
      },
    ],
  },
}

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main id="main" className="grow">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-base leading-relaxed">
          <h1 className="mb-8 text-4xl font-bold tracking-[-0.03em]">
            Privacy
          </h1>
          <p className="max-w-[56ch]">
            This site has no adverts and sets no cookies. I&apos;m James
            Haworth, and you can ask me anything about it at{' '}
            <A
              href="mailto:james@jhaworth.ai"
              className="font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              james@jhaworth.ai
            </A>
            .
          </p>

          <h2 className="pt-4 text-xl font-semibold tracking-tight text-foreground">
            Visit counts
          </h2>
          <p className="max-w-[56ch]">
            I count visits with Plausible Analytics, which I host myself at
            analytics.cloud.jhaworth.ai, to see which pages are read. It sets no
            cookies, doesn&apos;t store IP addresses, and only gives me totals,
            such as how many people opened a page and which site sent them. You
            can turn it off for this browser:
          </p>
          <AnalyticsOptOut />

          <h2 className="pt-4 text-xl font-semibold tracking-tight text-foreground">
            Hosting
          </h2>
          <p className="max-w-[56ch]">
            The site is hosted on GitHub Pages, and GitHub logs visitors&apos;
            IP addresses for security (
            <A
              href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"
              className="font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              GitHub&apos;s statement
            </A>
            ). The York Wines video is served from video.j-h.ai through Amazon
            CloudFront.
          </p>

          <h2 className="pt-4 text-xl font-semibold tracking-tight text-foreground">
            Your settings
          </h2>
          <p className="max-w-[56ch]">
            If you pick a light or dark theme, or turn off visit counting, your
            browser keeps that choice on your device. Clearing this site&apos;s
            data removes it.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
