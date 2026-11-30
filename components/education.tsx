import { residentials, schools } from '@/content/education'

export function Education() {
  return (
    <>
      <ol className="divide-y border-y">
        {schools.map((school) => (
          <li key={school.name} className="py-5">
            <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-base font-semibold text-foreground">
                {school.name}
              </h3>
              <p className="text-sm tabular-nums whitespace-nowrap text-muted-foreground">
                {school.period}
              </p>
            </div>
            <p className="mt-0.5 max-w-[56ch] text-base text-foreground">
              {school.course}
              <span className="text-sm text-muted-foreground">
                {' '}
                · {school.place}
              </span>
            </p>
            {school.details.length > 0 && (
              <ul className="mt-3 max-w-[56ch] list-disc space-y-1.5 pl-5 text-base leading-relaxed">
                {school.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <h3 className="mt-8 mb-3 text-base font-semibold text-foreground">
        Residential programmes
      </h3>
      <ul className="max-w-[56ch] list-disc space-y-1.5 pl-5 text-base leading-relaxed text-muted-foreground">
        {residentials.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  )
}
