import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { blogSchema, pageFields } from '@eclipsefdn/solstice-nuxt/content'
import { TOPIC_NAMES } from './shared/topics'

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: { include: '**/*.md', exclude: ['articles/!(index).md'] },
      schema: z.object(pageFields),
    }),
    // solstice-nuxt reads posts from a collection named `blog`, for the feeds,
    // the sitemap and llms.txt. This site's posts live in content/articles/.
    blog: defineCollection({
      type: 'page',
      source: { include: 'articles/*.md', exclude: ['articles/index.md'] },
      schema: blogSchema.extend({
        category: z.enum(TOPIC_NAMES).editor({ description: 'The filter the post is listed under.' }),
        tags: z.array(z.string()).default([]).editor({ description: 'Lowercase, hyphenated. Used in the RSS feed.' }),
      }),
    }),
    // The home page's texts and the contact band, a form in Studio.
    home: defineCollection({
      type: 'data',
      source: 'data/home.yml',
      schema: z.object({
        role: z.string(),
        headline: z.array(z.string()),
        intro: z.string(),
        about: z.object({ heading: z.string(), text: z.string() }),
        contact: z.object({ heading: z.string(), github: z.string(), linkedin: z.string(), text: z.string() }),
      }),
    }),
  },
})
