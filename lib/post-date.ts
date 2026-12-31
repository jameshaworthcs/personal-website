// 2026-12 -> 12/2026, the site's date format
export function postDate(date: string): string {
  const [year, month] = date.split('-')
  return `${month}/${year}`
}
