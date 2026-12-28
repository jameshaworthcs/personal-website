import type { Metadata } from 'next'
import { Fragment } from 'react'
import type React from 'react'
import { Download } from 'lucide-react'
import { A } from '@/components/a'
import { SiteHeader } from '@/components/site-header'
import { Footer } from '@/components/footer'
import { profile } from '@/content/profile'
import { skills } from '@/content/skills'
import {
  cvActivities,
  cvCertificates,
  cvEducation,
  cvExperience,
  cvLinks,
  cvProjects,
  type CvEntry,
} from '@/content/cv'

const description =
  'The CV of James Haworth, Software Engineer: education, experience, projects, technical skills, courses and awards.'

export const metadata: Metadata = {
  title: 'CV',
  description,
  alternates: {
    canonical: '/cv',
  },
  openGraph: {
    type: 'website',
    url: '/cv',
    siteName: 'James Haworth',
    locale: 'en_GB',
    title: 'CV · James Haworth',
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

function CvSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-7">
      <h2 className="mb-3 border-b border-foreground/60 pb-1 text-xl font-semibold tracking-tight print:break-after-avoid print:text-[12.5pt] print:font-bold print:tracking-normal">
        {title}
      </h2>
      {children}
    </section>
  )
}

// A bullet's text, with the parts the CV links turned into links
function Linked({ text }: { text: string }) {
  const label = Object.keys(cvLinks).find((label) => text.includes(label))
  if (!label) return text
  const at = text.indexOf(label)
  return (
    <>
      {text.slice(0, at)}
      <A
        href={cvLinks[label]}
        className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-link"
      >
        {label}
      </A>
      <Linked text={text.slice(at + label.length)} />
    </>
  )
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul className="mt-1.5 max-w-[56ch] list-disc space-y-1 pl-5 text-base leading-relaxed print:max-w-none print:text-[10pt] print:leading-snug">
      {items.map((item) => (
        <li key={item}>
          <Linked text={item} />
        </li>
      ))}
    </ul>
  )
}

function Entry({ entry }: { entry: CvEntry }) {
  return (
    <div className="mb-4 break-inside-avoid">
      <div className="flex justify-between gap-4">
        <h3 className="text-base font-semibold print:font-bold">
          {entry.organisation}
        </h3>
        <span className="shrink-0 text-base">{entry.place}</span>
      </div>
      {entry.roles.map((role) => (
        <div key={role.title}>
          <div className="flex justify-between gap-4 text-base italic">
            <span>{role.title}</span>
            {/* Two date ranges wrap at the comma on narrow screens */}
            <span className="text-right tabular-nums">
              {role.period.split(', ').map((range, j, ranges) => (
                <Fragment key={range}>
                  {j > 0 && ' '}
                  <span className="whitespace-nowrap">
                    {range}
                    {j < ranges.length - 1 && ','}
                  </span>
                </Fragment>
              ))}
            </span>
          </div>
          <Bullets items={role.bullets} />
        </div>
      ))}
      {entry.bullets && <Bullets items={entry.bullets} />}
    </div>
  )
}

export default function CvPage() {
  const contacts = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: 'linkedin.com/in/jameshaworthcs', href: profile.linkedin },
    { label: 'github.com/jameshaworthcs', href: profile.github },
    { label: 'j-h.ai', href: profile.url },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main"
        className="mx-auto w-full max-w-3xl grow px-4 pt-10 pb-16 print:max-w-none print:p-0"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <p className="text-sm text-muted-foreground">
            The same CV as the PDF.
          </p>
          <A
            href="/cv.pdf"
            download="James Haworth CV.pdf"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV (PDF)
          </A>
        </div>

        <article className="[overflow-wrap:anywhere]">
          <header className="mb-6 text-center">
            <h1 className="text-4xl font-bold tracking-[-0.03em] print:tracking-normal">
              {profile.name}
            </h1>
            <p className="mt-1 text-base tabular-nums">
              {profile.role} | Available {profile.available} |{' '}
              {profile.location}
            </p>
            <p className="mt-1 text-sm">
              {contacts.map((contact, i) => (
                <span key={contact.href}>
                  {i > 0 && ' | '}
                  <A
                    href={contact.href}
                    className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-link"
                  >
                    {contact.label}
                  </A>
                </span>
              ))}
            </p>
            <p className="mx-auto mt-3 max-w-[56ch] text-base leading-relaxed italic text-muted-foreground print:max-w-none print:text-[10pt] print:leading-snug print:text-inherit">
              {profile.summary}
            </p>
          </header>

          <CvSection title="Education">
            {cvEducation.map((entry) => (
              <Entry key={entry.organisation} entry={entry} />
            ))}
          </CvSection>

          <CvSection title="Experience">
            {cvExperience.map((entry) => (
              <Entry key={entry.roles[0].title} entry={entry} />
            ))}
          </CvSection>

          <CvSection title="Projects">
            {cvProjects.map((project) => (
              <div key={project.name} className="mb-4 break-inside-avoid">
                <div className="flex flex-wrap justify-between gap-x-4 text-base">
                  <h3>
                    <span className="font-semibold print:font-bold">
                      {project.name}
                    </span>{' '}
                    | <span className="italic">{project.stack}</span>
                  </h3>
                  <A
                    href={project.link.href}
                    className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-link"
                  >
                    {project.link.label}
                  </A>
                </div>
                <Bullets items={project.bullets} />
              </div>
            ))}
          </CvSection>

          <CvSection title="Technical Skills">
            <dl className="space-y-1.5 text-base leading-relaxed print:break-inside-avoid print:space-y-1 print:text-[10pt] print:leading-snug">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <dt className="inline font-semibold print:font-bold">
                    {skill.group}:{' '}
                  </dt>
                  <dd className="inline">{skill.items}</dd>
                </div>
              ))}
            </dl>
          </CvSection>

          <CvSection title="Courses & Awards">
            <div className="space-y-1 print:space-y-0.5">
              {cvCertificates.map((certificate) => (
                <div
                  key={certificate.name}
                  className="flex justify-between gap-4 text-base leading-relaxed print:text-[10pt] print:leading-snug"
                >
                  <span>
                    <span className="font-semibold print:font-bold">
                      {certificate.name}
                    </span>
                    {certificate.issuer && (
                      <>
                        {' '}
                        | <span className="italic">{certificate.issuer}</span>
                      </>
                    )}
                  </span>
                  <span className="shrink-0 whitespace-nowrap tabular-nums">
                    {certificate.date}
                  </span>
                </div>
              ))}
            </div>
            <Bullets items={cvActivities} />
          </CvSection>
        </article>
      </main>

      <Footer />
    </div>
  )
}
