import type { H3Event } from 'h3'
import { queryCollection } from '@nuxt/content/server'

type MinimarkNode = string | [string, Record<string, unknown>, ...MinimarkNode[]]

const HTML_TAGS = new Set(['a', 'blockquote', 'br', 'code', 'del', 'em', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'img', 'li', 'ol', 'p', 'pre', 'strong', 'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul'])
const VOID_TAGS = new Set(['br', 'hr', 'img'])
const ATTRIBUTES = ['href', 'src', 'alt', 'title']

/** A post's parsed Markdown as plain HTML: no classes, no highlighting, absolute links. */
function toHtml(nodes: MinimarkNode[], siteUrl: string): string {
  return nodes.map((node) => {
    if (typeof node === 'string') return escapeXml(node)
    const [tag, props, ...children] = node
    if (tag === 'style') return ''
    const inner = toHtml(children, siteUrl)
    if (!HTML_TAGS.has(tag)) return inner
    const attributes = ATTRIBUTES.filter(name => typeof props[name] === 'string').map((name) => {
      const value = String(props[name])
      return ` ${name}="${escapeXml(/^\/(?!\/)/.test(value) ? siteUrl + value : value)}"`
    }).join('')
    return VOID_TAGS.has(tag) ? `<${tag}${attributes}>` : `<${tag}${attributes}>${inner}</${tag}>`
  }).join('')
}

/**
 * The RSS feed of the home page (`/`) or of `/articles`: every public post, in
 * full. nuxt.config.ts drops the base layer's feeds, which name the Eclipse
 * Foundation as their author.
 */
export async function renderPostsFeed(event: H3Event, sectionPath: '/' | '/articles') {
  setResponseHeader(event, 'content-type', 'text/xml; charset=utf-8')
  const { url: siteUrl = '', name = '' } = getSiteConfig(event)
  const [section, all] = await Promise.all([
    queryCollection(event, 'pages').path(sectionPath).first(),
    queryCollection(event, 'blog').order('date', 'DESC').all(),
  ])
  const posts = all.filter(post => !post.visibility || post.visibility === 'public')
  const link = pageUrl(siteUrl, sectionPath)
  const items = posts.map((post) => {
    const url = escapeXml(pageUrl(siteUrl, post.path))
    const html = toHtml((post.body as unknown as { value: MinimarkNode[] }).value, siteUrl)
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
      <content:encoded>${escapeXml(html)}</content:encoded>
${[post.category, ...post.tags].filter((tag, i, tags) => tags.findIndex(other => other.toLowerCase() === tag.toLowerCase()) === i).map(tag => `      <category>${escapeXml(tag)}</category>`).join('\n')}
    </item>`
  })

  return `<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(sectionPath === '/' ? name : `Articles · ${name}`)}</title>
    <link>${escapeXml(link)}</link>
    <description>${escapeXml(section?.description ?? '')}</description>
    <language>en-ca</language>
    <copyright>${new Date().getUTCFullYear()} ${escapeXml(name)}</copyright>
${posts[0] ? `    <lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>\n` : ''}    <atom:link href="${escapeXml(link)}index.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`
}
