import Link from 'next/link'
import { Download } from 'lucide-react'
import { A } from '@/components/a'
import { SiteHeader } from '@/components/site-header'
import { Section } from '@/components/section'
import { Experience } from '@/components/experience'
import { Education } from '@/components/education'
import { Tags } from '@/components/tags'
import { Footer } from '@/components/footer'
import { Avatar, Photo } from '@/components/photo'
import { photo } from '@/content/photo'
import { profile } from '@/content/profile'
import { skills } from '@/content/skills'
import { work } from '@/content/work'
import { lastUpdated } from '@/lib/last-updated'

const actionLinkClass =
  'inline-flex min-h-11 items-center text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground'

const rowLinkClass =
  'inline-flex items-center py-1.5 text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground sm:py-0.5'

function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateModified: lastUpdated().toISOString(),
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      url: profile.url,
      jobTitle: profile.role,
      image: `${profile.url}/img/photo-${photo.full.width}.jpg`,
      sameAs: [profile.linkedin, profile.github, profile.verifiedHandles],
    },
  }
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
      />
      <SiteHeader />

      <main id="main" className="mx-auto w-full max-w-3xl grow px-4">
        <section className="grid gap-8 pt-8 pb-12 sm:grid-cols-[1fr_120px] sm:pt-16 sm:pb-16">
          <div>
            <div className="mb-5 flex items-center gap-4 max-[379px]:gap-3 sm:mb-6">
              <Avatar alt={profile.name} />
              <div>
                <h1 className="text-4xl font-bold tracking-[-0.03em] max-[379px]:text-[2.125rem] max-[359px]:text-[1.875rem] sm:text-5xl">
                  {profile.name}
                </h1>
                <p className="mt-1 text-xl text-muted-foreground sm:mt-1.5">
                  {profile.role}
                </p>
              </div>
            </div>
            <p className="mb-3.5 max-w-[56ch] text-base leading-relaxed sm:mb-4">
              {profile.lede}
            </p>
            <p className="mb-5 max-w-[56ch] text-base leading-relaxed sm:mb-7">
              {profile.target}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <A
                href="/cv.pdf"
                download="James Haworth CV.pdf"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90 print:hidden"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV (PDF)
              </A>
              <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-1 sm:w-auto">
                <A href={`mailto:${profile.email}`} className={actionLinkClass}>
                  {profile.email}
                </A>
                <A href={profile.linkedin} className={actionLinkClass}>
                  LinkedIn
                </A>
                <A href={profile.github} className={actionLinkClass}>
                  GitHub
                </A>
              </div>
            </div>
          </div>
          <Photo alt={profile.name} />
        </section>

        <Section id="work" title="Selected work">
          <ul className="divide-y border-y">
            {work.map((item) => (
              <li key={item.title} className="py-5">
                <h3 className="text-base font-semibold text-foreground">
                  {item.page ? (
                    <Link
                      href={`/work/${item.page.slug}`}
                      className="inline-flex items-center py-1 text-link underline decoration-link underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground hover:decoration-current sm:py-0"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="mt-1.5 mb-3 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  {item.links.length > 0 && (
                    <ul className="flex flex-wrap gap-x-5 gap-y-1">
                      {item.links.map((link) => (
                        <li key={link.href}>
                          <A href={link.href} className={rowLinkClass}>
                            {link.label}
                          </A>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Tags tags={item.tags} className="sm:ml-auto" />
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <Experience />
        </Section>

        <Section id="education" title="Education">
          <Education />
        </Section>

        <Section id="skills" title="Skills">
          <dl className="grid gap-x-6 gap-y-3 border-y py-5 sm:grid-cols-[11rem_1fr]">
            {skills.map((skill) => (
              <div key={skill.group} className="contents">
                <dt className="text-base font-semibold text-foreground">
                  {skill.group}
                </dt>
                <dd className="mb-2 max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:mb-0">
                  {skill.items}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="mb-4 max-w-[56ch] text-base leading-relaxed">
            Email is quickest:{' '}
            <A
              href={`mailto:${profile.email}`}
              className="font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              {profile.email}
            </A>
            . I&apos;m also on{' '}
            <A
              href={profile.linkedin}
              className="font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              LinkedIn
            </A>{' '}
            and{' '}
            <A
              href={profile.github}
              className="font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              GitHub
            </A>
            .
          </p>
          <p className="max-w-[56ch] text-base leading-relaxed text-muted-foreground">
            My CV is on{' '}
            <Link
              href="/cv"
              className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              its own page
            </Link>{' '}
            and as a{' '}
            <A
              href="/cv.pdf"
              download="James Haworth CV.pdf"
              className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
            >
              PDF
            </A>
            .
          </p>
        </Section>
      </main>

      <Footer />
    </div>
  )
}
