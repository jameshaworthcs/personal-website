import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { Footer } from '@/components/footer'
import { posts } from '@/content/posts'
import { postDate } from '@/lib/post-date'

const description =
  'Notes by James Haworth on problems met while building and running software, and how they were fixed.'

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: '/blog',
    siteName: 'James Haworth',
    locale: 'en_GB',
    title: 'Blog · James Haworth',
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

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main"
        className="mx-auto w-full max-w-3xl grow px-4 pt-10 pb-16"
      >
        <h1 className="text-4xl font-bold tracking-[-0.03em]">Blog</h1>
        <p className="mt-4 mb-8 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
          Problems I met while building and running software, and how I fixed
          them.
        </p>
        <ul className="divide-y border-y">
          {posts.map((post) => (
            <li key={post.slug} className="py-5">
              <h2 className="text-xl font-semibold tracking-tight">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-link underline decoration-link underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground hover:decoration-current"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
                {post.description}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                <time dateTime={post.date}>{postDate(post.date)}</time>
              </p>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </div>
  )
}
