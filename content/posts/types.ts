// Text may hold `code` and [links](https://example.com); see components/prose.tsx
export type Block =
  | string
  | { list: string[]; ordered?: boolean }
  | { code: string; label: string }

export interface Post {
  slug: string
  title: string
  // Shown on /blog and in link previews
  description: string
  // YYYY-MM
  date: string
  intro: Block[]
  sections: { heading: string; blocks: Block[] }[]
}
