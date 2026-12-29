import type { Topic } from '~~/shared/topics'

type Node = string | [string, Record<string, unknown>, ...Node[]]

export interface Post {
  path: string
  title: string
  description: string
  date: string
  category: Topic
  minutes: number
}

const words = (nodes: Node[]): number => nodes.reduce((sum, node) => sum + (
  typeof node === 'string' ? node.split(/\s+/).filter(Boolean).length : node[0] === 'style' ? 0 : words(node.slice(2) as Node[])
), 0)

/** Reading time, at 200 words a minute. */
export const readingTime = (body: unknown) => Math.max(1, Math.round(words((body as { value?: Node[] }).value ?? []) / 200))

export const formatDate = (date: string) => new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

/** A post marked `visibility: editors` is a draft: it shows in development only. */
export const isPublished = (post: { visibility?: string }) => import.meta.dev || post.visibility !== 'editors'

/** The listed posts, newest first. */
export async function usePosts() {
  const nuxtApp = useNuxtApp()
  const { data } = await useAsyncData('posts', async () => {
    const posts = await queryCollection('blog').order('date', 'DESC').all()
    return posts
      .filter(post => isPublished(post) && post.visibility !== 'unlisted')
      .map(({ path, title, description, date, category, body }): Post => ({
        path: `${path}/`, title, description, date: String(date), category, minutes: readingTime(body),
      }))
  })
  const posts = computed(() => data.value ?? [])
  // Only the first page of posts is in the HTML for the build to find.
  if (import.meta.server) nuxtApp.runWithContext(() => prerenderRoutes(posts.value.map(post => post.path)))
  return posts
}
