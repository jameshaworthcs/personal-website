import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { Footer } from '@/components/footer'
import { Prose } from '@/components/prose'
import { posts } from '@/content/posts'
import { postDate } from '@/lib/post-date'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }))
}

function find(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const post = find((await params).slug)
  if (!post) return {}
  const path = `/blog/${post.slug}`
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: 'James Haworth',
      locale: 'en_GB',
      title: `${post.title} · James Haworth`,
      description: post.description,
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
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>
}) {
  const post = find((await params).slug)
  if (!post) notFound()

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main"
        className="mx-auto w-full max-w-3xl grow px-4 pt-10 pb-16"
      >
        <p className="mb-3 text-sm text-muted-foreground">
          <Link
            href="/blog"
            className="transition-colors duration-150 ease-out hover:text-foreground"
          >
            ← Blog
          </Link>
        </p>
        <article>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-balance">
            {post.title}
          </h1>
          <p className="mt-3 mb-8 text-sm text-muted-foreground">
            <time dateTime={post.date}>{postDate(post.date)}</time>
          </p>
          <Prose blocks={post.intro} />
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="mb-3 text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <Prose blocks={section.blocks} />
            </section>
          ))}
        </article>
      </main>

      <Footer />
    </div>
  )
}
