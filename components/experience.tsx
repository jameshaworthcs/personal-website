import { Fragment } from 'react'
import { A } from '@/components/a'
import { earlier, experiences } from '@/content/experience'
import { Tags } from '@/components/tags'

export function Experience() {
  return (
    <>
      <ol className="divide-y border-y">
        {experiences.map((exp) => (
          <li key={`${exp.company}-${exp.period}`} className="py-5">
            <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-base font-semibold text-foreground">
                {exp.title}
              </h3>
              <p className="text-sm tabular-nums text-muted-foreground sm:text-right">
                {/* Let two date ranges wrap at the comma on narrow screens */}
                {exp.period.split(', ').map((range, j, ranges) => (
                  <Fragment key={range}>
                    {j > 0 && ' '}
                    <span className="whitespace-nowrap">
                      {range}
                      {j < ranges.length - 1 && ','}
                    </span>
                  </Fragment>
                ))}
              </p>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {exp.companyUrl ? (
                <A
                  href={exp.companyUrl}
                  className="transition-colors duration-150 ease-out hover:text-foreground"
                >
                  {exp.company}
                </A>
              ) : (
                exp.company
              )}
            </p>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed">
              {exp.description}
            </p>
            {exp.links && (
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                {exp.links.map((link) => (
                  <li key={link.href}>
                    <A
                      href={link.href}
                      className="inline-flex items-center py-1.5 text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground sm:py-0.5"
                    >
                      {link.label}
                    </A>
                  </li>
                ))}
              </ul>
            )}
            <Tags tags={exp.tags} className="mt-3" />
          </li>
        ))}
      </ol>

      <h3 className="mt-8 mb-3 text-base font-semibold text-foreground">
        Earlier
      </h3>
      <ul className="max-w-[56ch] space-y-2 text-base leading-relaxed text-muted-foreground">
        {earlier.map((role) => (
          <li key={role.company}>
            <span className="font-medium text-foreground">{role.title}</span>,{' '}
            {role.company}, <span className="tabular-nums">{role.period}</span>
            {role.summary && `: ${role.summary}`}
          </li>
        ))}
      </ul>
    </>
  )
}
