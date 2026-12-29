/** The title, description, canonical address and social media card of a page. Search engines skip an unlisted one. */
export function usePageHead(page: { title: string, description: string, path: string, type?: 'article', visibility?: string }) {
  const { url, name } = useSiteConfig()
  const title = page.path === '/' ? name : `${page.title} · ${name}`
  const address = `${url}${page.path}`
  useHead({
    title,
    link: [
      { rel: 'canonical', href: address },
      { rel: 'alternate', type: 'application/rss+xml', title: name, href: '/index.xml' },
    ],
  })
  useSeoMeta({
    description: page.description,
    robots: (page.visibility ?? 'public') === 'public' ? undefined : 'noindex',
    author: name,
    ogTitle: page.path === '/' ? name : page.title,
    ogDescription: page.description,
    ogType: page.type ?? 'website',
    ogUrl: address,
    ogSiteName: name,
    ogImage: `${url}/social-image.png`,
    twitterCard: 'summary_large_image',
  })
}
