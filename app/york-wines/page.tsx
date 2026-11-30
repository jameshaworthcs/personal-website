import type React from 'react'
import Link from 'next/link'
import { A } from '@/components/a'
import { SiteHeader } from '@/components/site-header'
import { Footer } from '@/components/footer'
import { YorkWinesPlayer } from '@/components/york-wines-player'

const video = 'https://video.j-h.ai/James-Haworth-York-Wines-CV-1080p.mp4'

function Time({ children }: { children: React.ReactNode }) {
  return (
    <span className="mr-1.5 text-sm font-medium text-muted-foreground tabular-nums">
      {children}
    </span>
  )
}

export default function YorkWinesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main"
        className="mx-auto w-full max-w-3xl grow px-4 pt-10 pb-16"
      >
        <p className="mb-3 text-sm text-muted-foreground">
          <Link
            href="/#experience"
            className="transition-colors duration-150 ease-out hover:text-foreground"
          >
            ← Experience
          </Link>
        </p>
        <h1 className="text-4xl font-bold tracking-[-0.03em]">
          York Wines: the owner on my work
        </h1>
        <p className="mt-4 mb-8 max-w-[56ch] text-base leading-relaxed text-muted-foreground tabular-nums">
          I worked at York Wines as Web Development Intern (03/2024 – 06/2024),
          then Website/SEO Strategist (06/2024 – 05/2025).
        </p>

        <YorkWinesPlayer src={video} />
        <p className="mt-2 max-w-[56ch] text-sm text-muted-foreground tabular-nums">
          43 seconds, with captions. Filmed in July 2024 by Paul Richardson (
          <A
            href="https://instagram.com/ambientcinema"
            className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
          >
            @ambientcinema
          </A>
          ) for the University of York.{' '}
          <A
            href={video}
            download
            className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
          >
            Download the video (MP4, 13 MB)
          </A>
        </p>

        <ul className="my-10 grid gap-4 sm:grid-cols-2">
          <li className="border-t-2 border-link pt-3">
            <span className="block text-xl font-semibold tabular-nums text-foreground">
              30%
            </span>
            <span className="mt-0.5 block text-sm text-muted-foreground">
              growth in online shop sales
            </span>
          </li>
          <li className="border-t-2 border-link pt-3">
            <span className="block text-xl font-semibold tabular-nums text-foreground">
              20%
            </span>
            <span className="mt-0.5 block text-sm text-muted-foreground">
              growth in website traffic
            </span>
          </li>
        </ul>
        <p className="mb-10 max-w-[56ch] text-base leading-relaxed">
          Through SEO, site integrations and UX work, measured in Google
          Analytics and the shop&apos;s own metrics while I worked there. York
          Wines offered me a contract after my internship, then an extension.
        </p>

        <section
          aria-labelledby="transcript-heading"
          className="max-w-[56ch] text-base leading-relaxed [&_p]:mb-3"
        >
          <h2
            id="transcript-heading"
            className="mb-3 text-xl font-semibold tracking-tight text-foreground"
          >
            Transcript
          </h2>
          <p className="text-muted-foreground">
            Alex Edwards, the owner of York Wines, and James Haworth talk about
            James&apos;s work on the York Wines website. Filmed on 24 July 2024
            by Paul Richardson for the University of York.
          </p>
          <p>
            <Time>0:02</Time> <strong>Alex Edwards:</strong> I&apos;m Alex
            Edwards and I&apos;m the owner of York Wines. We&apos;ve had a
            website for a long time, and we wanted to give it the best shot at
            being as successful as possible.
          </p>
          <p>
            <Time>0:11</Time> <strong>James Haworth:</strong> I was basically
            managing the website, trying to get it to rank better in search
            results and also optimising the content and the user flow, so that
            when people visited the website they&apos;d have just a really
            seamless experience.
          </p>
          <p>
            <Time>0:23</Time> <strong>Alex Edwards:</strong> James has had a
            really positive impact on the business, so much so that we went on
            to offer James a permanent fixed contract to continue the fantastic
            work that he had started.
          </p>
          <p>
            <Time>0:35</Time> <em>Closing card: Thank you for watching.</em>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
