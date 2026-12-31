import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { posts } from '../content/posts'
import { isFollowed } from '../lib/links'

// Every page a visitor can reach, plus the 404 page
const pages = [
  '/',
  '/cv',
  '/work/counting-house',
  '/work/verified-handles',
  '/work/verified-handles-mcp',
  '/work/jemedia-accounts',
  '/work/agent-ci',
  '/york-wines',
  '/privacy',
  '/blog',
  '/blog/graceful-shutdown-keep-alive',
  '/blog/ci-for-coding-agents',
  '/does-not-exist',
]

test.beforeEach(async ({ page }) => {
  // Keep the tests from talking to the analytics server
  await page.route('https://analytics.cloud.jhaworth.ai/**', (route) =>
    route.abort()
  )
})

for (const path of pages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} passes axe in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await page.goto(path)
      const results = await new AxeBuilder({ page })
        .withTags([
          'wcag2a',
          'wcag2aa',
          'wcag21a',
          'wcag21aa',
          'wcag22aa',
          'best-practice',
        ])
        .analyze()
      expect(results.violations).toEqual([])
    })
  }

  test(`${path} fits a 320 px screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto(path)
    const overflows = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    )
    expect(overflows).toBe(false)
  })
}

test('URLs already on CVs keep working', async ({ request }) => {
  for (const path of ['/', '/york-wines', '/cv.pdf']) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
  }
  const pdf = await request.get('/cv.pdf')
  expect(pdf.headers()['content-type']).toBe('application/pdf')
})

test('every internal link leads somewhere', async ({ page, request }) => {
  const targets = new Set<string>()
  for (const path of pages.slice(0, -1)) {
    await page.goto(path)
    const hrefs = await page.$$eval('a[href]', (links) =>
      links.map((link) => (link as HTMLAnchorElement).href)
    )
    for (const href of hrefs) {
      const url = new URL(href)
      if (url.origin === new URL(page.url()).origin) targets.add(url.href)
    }
  }
  for (const target of targets) {
    const url = new URL(target)
    const response = await request.get(url.pathname)
    expect(response.status(), url.pathname).toBe(200)
    if (url.hash) {
      await page.goto(url.pathname)
      await expect(page.locator(url.hash), target).toHaveCount(1)
    }
  }
})

test('only links off our own domains are nofollow', async ({ page }) => {
  for (const path of pages) {
    await page.goto(path)
    const links = await page.$$eval('a[href]', (anchors) =>
      anchors.map((a) => ({
        href: a.getAttribute('href') ?? '',
        rel: (a.getAttribute('rel') ?? '').split(/\s+/),
      }))
    )
    for (const { href, rel } of links) {
      expect(rel.includes('nofollow'), `${path}: ${href}`).toBe(
        !isFollowed(href)
      )
    }
  }
})

test('the first Tab reaches the skip link', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator(':focus')).toHaveText('Skip to content')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('the theme toggle switches on the first click', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('the York Wines video plays from the keyboard', async ({ page }) => {
  await page.goto('/york-wines')
  // Skip link, then the back link, then the play button
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: '← Experience' })).toBeFocused()
  await page.keyboard.press('Tab')
  const play = page.getByRole('button', { name: /Play the video/ })
  await expect(play).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(play).toHaveCount(0)
  await expect(page.locator('video')).toBeFocused()
})

test('a trailing slash still reaches the page', async ({ page }) => {
  await page.goto('/york-wines/')
  await expect(page).toHaveURL(/\/york-wines$/)
  await expect(page.locator('h1')).toHaveText(/York Wines/)
})

test('repeated leading slashes are normalised on unknown paths', async ({
  page,
  baseURL,
}) => {
  for (const [from, to] of [
    ['//does-not-exist/', '/does-not-exist'],
    ['///does-not-exist/', '/does-not-exist'],
    ['//does-not-exist/?a=1#main', '/does-not-exist?a=1#main'],
  ]) {
    await page.goto(`${baseURL}${from}`)
    await expect(page, from).toHaveURL(`${baseURL}${to}`)
    await expect(page.locator('h1'), from).toHaveText('Page not found')
  }
})

test('/blog lists every post, and each leads back', async ({ page }) => {
  await page.goto('/blog')
  const links = page.locator('main h2 a')
  await expect(links).toHaveCount(posts.length)
  for (const [i, post] of posts.entries()) {
    await links.nth(i).click()
    await expect(page.locator('h1')).toHaveText(post.title)
    await page.getByRole('link', { name: '← Blog' }).click()
    await expect(page.locator('h1')).toHaveText('Blog')
  }
})

test('code in a post scrolls from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/blog/graceful-shutdown-keep-alive')
  const code = page.getByRole('region', { name: /^Ending each connection/ })
  await code.focus()
  await page.keyboard.press('ArrowRight')
  await expect
    .poll(() => code.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(0)
})

test('the privacy page can switch visit counting off and on', async ({
  page,
}) => {
  await page.goto('/privacy')
  await page.getByRole('button', { name: 'Stop counting my visits' }).click()
  expect(
    await page.evaluate(() => localStorage.getItem('plausible_ignore'))
  ).toBe('true')
  await page.getByRole('button', { name: 'Count my visits again' }).click()
  expect(
    await page.evaluate(() => localStorage.getItem('plausible_ignore'))
  ).toBeNull()
})

test('each page has its own title and canonical URL', async ({ page }) => {
  const seen = new Set<string>()
  for (const path of pages.slice(0, -1)) {
    await page.goto(path)
    const title = await page.title()
    expect(seen.has(title), `${path}: ${title}`).toBe(false)
    seen.add(title)
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute('href')
    expect(canonical, path).toBe(
      path === '/' ? 'https://j-h.ai' : `https://j-h.ai${path}`
    )
    // Link previews describe the page that was shared, not the home page
    const og = (property: string) =>
      page.locator(`meta[property="og:${property}"]`).getAttribute('content')
    expect(await og('url'), path).toBe(canonical)
    expect(await og('title'), path).toBe(title)
    expect(await og('description'), path).toBe(
      await page.locator('meta[name="description"]').getAttribute('content')
    )
    expect(await og('image'), path).toMatch(/^https:\/\/j-h\.ai\/.+/)
  }
})

test('the 404 page says so in its title', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page).toHaveTitle('Page not found · James Haworth')
})

test('the 404 page is noindex and carries no home page metadata', async ({
  request,
}) => {
  // The served HTML, which is all that link previews and most crawlers read
  const response = await request.get('/does-not-exist')
  expect(response.status()).toBe(404)
  const html = await response.text()
  expect(html).toContain('<title>Page not found · James Haworth</title>')
  expect(html.match(/<meta name="robots"[^>]*>/g)).toEqual([
    '<meta name="robots" content="noindex"/>',
  ])
  expect(html).not.toMatch(/<meta name="(description|twitter:)/)
  expect(html).not.toContain('<meta property="og:')
  expect(html).not.toContain('<link rel="canonical"')
})

test('the home page describes James in structured data', async ({ page }) => {
  await page.goto('/')
  const json = await page
    .locator('script[type="application/ld+json"]')
    .textContent()
  const data = JSON.parse(json ?? '{}')
  expect(data['@type']).toBe('ProfilePage')
  expect(data.mainEntity.name).toBe('James Haworth')
})

test('project screenshots load and link to their full size', async ({
  page,
  request,
}) => {
  for (const path of ['/work/verified-handles', '/work/verified-handles-mcp']) {
    await page.goto(path)
    const figures = page.locator('figure')
    await expect(figures.first()).toBeVisible()
    for (const figure of await figures.all()) {
      await figure.scrollIntoViewIfNeeded()
      const img = figure.locator('img')
      await expect(img).toHaveAttribute('loading', 'lazy')
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0)
      const full = await figure.getByRole('link').getAttribute('href')
      const response = await request.get(full ?? '')
      expect(response.status(), full ?? '').toBe(200)
    }
  }
})

test('the headshot opens full size and closes again', async ({ page }) => {
  await page.goto('/')
  const dialog = page.getByRole('dialog')
  const open = page.getByRole('button', { name: /view full size/i })

  await open.click()
  await expect(dialog).toBeVisible()
  await expect
    .poll(() =>
      dialog.locator('img').evaluate((el: HTMLImageElement) => el.naturalWidth)
    )
    .toBeGreaterThan(1000)
  await page.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()

  // A click on the photo itself leaves it open; one beside it closes it
  await open.click()
  await dialog.locator('img').click()
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 300)
  await expect(dialog).toBeHidden()

  await open.click()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('the headshot swaps in a high-resolution copy after load', async ({
  page,
}) => {
  // Phones get the round avatar beside the name, desktops the photo.
  // naturalWidth isn't checked: Chrome keeps the density it picked from the
  // srcset, so a 1440 px swap-in can report 480
  await page.goto('/')
  const img = page
    .getByRole('button', { name: /view full size/i })
    .locator('img')
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.currentSrc))
    .toMatch(/\/img\/(avatar-1440|photo-4234)\.jpg$/)
})

test('the name stays on one line beside the avatar', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'phone')
  for (const width of [390, 375, 360]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    const lines = await page
      .getByRole('heading', { level: 1 })
      .evaluate(
        (el) =>
          el.getBoundingClientRect().height /
          parseFloat(getComputedStyle(el).lineHeight)
      )
    expect(lines, `at ${width} px`).toBeLessThan(1.5)
  }
})

test('the full-size hint shows on hover or keyboard focus only', async ({
  page,
}) => {
  await page.goto('/')
  const open = page.getByRole('button', { name: /view full size/i })
  const hint = open.locator('span').first()
  const opacity = () =>
    hint.evaluate((el) => Number(getComputedStyle(el).opacity))

  expect(await opacity()).toBe(0)
  await open.hover()
  await expect.poll(opacity).toBe(1)
  await page.mouse.move(0, 0)
  await expect.poll(opacity).toBe(0)
  await open.focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await expect.poll(opacity).toBe(1)
})

test('stylesheets avoid transition: all and pages self-host fonts', async ({
  page,
}) => {
  const css = await readFile(
    path.resolve(__dirname, '../app/globals.css'),
    'utf8'
  )
  expect(css).not.toMatch(/transition\s*:\s*all\b/i)

  for (const route of pages.slice(0, -1)) {
    await page.goto(route)
    const externalFontLinks = await page.$$eval('link[href]', (links) =>
      links
        .map((link) => link.getAttribute('href') ?? '')
        .filter((href) => /fonts\.(googleapis|gstatic)\.com/i.test(href))
    )
    expect(externalFontLinks, route).toEqual([])
  }
})

test('prefers-reduced-motion collapses transitions and disables hover scale', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')

  const photoHint = page
    .getByRole('button', { name: /view full size/i })
    .locator('span')
    .first()

  const controls = [
    page.getByRole('link', { name: 'Download CV (PDF)' }),
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', {
      name: 'CV',
      exact: true,
    }),
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', {
      name: 'James Haworth',
    }),
    photoHint,
  ]

  const parseDurations = (raw: string) =>
    raw.split(',').map((d) => {
      const trimmed = d.trim()
      return trimmed.endsWith('ms')
        ? parseFloat(trimmed) / 1000
        : parseFloat(trimmed)
    })

  // Baseline: controls actually animate when reduced motion is not requested
  for (const control of controls) {
    const raw = await control.evaluate(
      (el) => getComputedStyle(el).transitionDuration
    )
    const durations = parseDurations(raw)
    expect(Math.max(...durations)).toBeGreaterThanOrEqual(0.1)
  }

  // Reduced motion: all transition durations collapse to <= 0.01s
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const control of controls) {
    await expect
      .poll(async () => {
        const raw = await control.evaluate(
          (el) => getComputedStyle(el).transitionDuration
        )
        return Math.max(...parseDurations(raw))
      })
      .toBeLessThanOrEqual(0.01)
  }

  // Transform motion: York Wines play button scales on hover only when motion is allowed
  await page.goto('/york-wines')
  const play = page.getByRole('button', { name: /Play the video/ })
  await play.hover()
  expect(await play.evaluate((el) => getComputedStyle(el).scale)).toBe('none')

  if (testInfo.project.name === 'desktop') {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await play.hover()
    await expect
      .poll(() => play.evaluate((el) => getComputedStyle(el).scale))
      .not.toBe('none')
  }
})

test('printing from dark mode keeps headings and muted text dark on white', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', media: 'print' })
  for (const route of ['/', '/work/verified-handles', '/cv']) {
    await page.goto(route)
    const failing = await page.evaluate(() => {
      const parseRgb = (css: string) => {
        const m = css.match(/\d+(\.\d+)?/g)
        return m ? m.slice(0, 3).map(Number) : [255, 255, 255]
      }
      const luminance = ([r, g, b]: number[]) => {
        const [rs, gs, bs] = [r, g, b].map((v) => {
          const s = v / 255
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
        })
        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
      }
      const contrastOnWhite = (rgb: number[]) =>
        (1 + 0.05) / (luminance(rgb) + 0.05)

      const nodes = document.querySelectorAll(
        'main h2, main h3, main .text-muted-foreground'
      )
      const bad: { text: string; color: string; ratio: number }[] = []
      for (const el of nodes) {
        const style = getComputedStyle(el)
        if (style.display === 'none' || style.visibility === 'hidden') continue
        const ratio = contrastOnWhite(parseRgb(style.color))
        if (ratio < 4.5) {
          bad.push({
            text: (el.textContent ?? '').trim().slice(0, 40),
            color: style.color,
            ratio: Number(ratio.toFixed(2)),
          })
        }
      }
      return bad
    })
    expect(failing, route).toEqual([])
  }
})

test('lightbox close button uses a dual-contrast focus ring in light mode', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const open = page.getByRole('button', { name: /view full size/i })
  await open.focus()
  await page.keyboard.press('Enter')

  const close = page.getByRole('button', { name: 'Close' })
  await expect(close).toBeFocused()
  const styles = await close.evaluate((el) => {
    const s = getComputedStyle(el)
    return {
      outlineColor: s.outlineColor,
      outlineWidth: s.outlineWidth,
      boxShadow: s.boxShadow,
    }
  })
  expect(styles.outlineColor).toBe('rgb(255, 255, 255)')
  expect(styles.outlineWidth).toBe('2px')
  expect(styles.boxShadow).toContain('rgb(0, 0, 0)')
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the York Wines video leaves only its built-in controls', async ({
    page,
  }) => {
    await page.goto('/york-wines')
    await expect(page.locator('video[controls]')).toBeVisible()
    await expect(
      page.getByRole('button', { name: /Play the video/ })
    ).toBeHidden()
  })

  test('the privacy page says visits are not counted', async ({ page }) => {
    await page.goto('/privacy')
    await expect(
      page.getByText('JavaScript is off, so your visits are not counted.')
    ).toBeVisible()
    await expect(page.getByText(/Checking this browser/)).toBeHidden()
    await expect(
      page.getByRole('button', { name: 'Stop counting my visits' })
    ).toBeHidden()
  })
})
