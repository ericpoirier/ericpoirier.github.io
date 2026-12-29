/** The blog's categories: the `category` of a post, and the filters above the posts. */
export const TOPICS = {
  'Drupal': 'Patterns, architecture decisions, and lessons learned.',
  'Open source': 'How projects are run and how communities work.',
  'Web development': 'Tools, workflows, and building software that lasts.',
  'AI': 'Honest notes on what helps and what doesn’t.',
  'Meta': 'Posts about the blog itself.',
} as const

export type Topic = keyof typeof TOPICS
export const TOPIC_NAMES = Object.keys(TOPICS) as [Topic, ...Topic[]]
