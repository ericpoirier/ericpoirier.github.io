<script setup lang="ts">
import type { Post } from '~/composables/usePosts'

const route = useRoute()
const path = `/articles/${route.params.slug}`
const { data: post } = await useAsyncData(`page:${path}`, () => queryCollection('blog').path(path).first())
if (!post.value || !isPublished(post.value)) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

usePageHead({ title: post.value.title, description: post.value.description, path: `${path}/`, type: 'article', visibility: post.value.visibility })
useSeoMeta({ articlePublishedTime: new Date(post.value.date).toISOString() })

const posts = await usePosts()
// Posts of the same category first; both groups stay newest first.
const related = computed(() => {
  const others = posts.value.filter(other => other.path !== `${path}/`)
  const same = (other: Post) => other.category === post.value?.category
  return [...others.filter(same), ...others.filter(other => !same(other))].slice(0, 3)
})

const address = `${useSiteConfig().url}${path}/`
const copyLabel = ref('Copy link')
async function copy() {
  try {
    await navigator.clipboard.writeText(address)
    copyLabel.value = 'Copied'
  }
  catch {
    copyLabel.value = 'Couldn’t copy'
  }
  setTimeout(() => copyLabel.value = 'Copy link', 1800)
}
</script>

<template>
  <article v-if="post" class="read">
    <SiteHero :title="post.title" :text="post.description">
      <span>{{ readingTime(post.body) }} min read</span>
      <time :datetime="new Date(post.date).toISOString().slice(0, 10)">{{ formatDate(String(post.date)) }}</time>
    </SiteHero>
    <PostCover class="cover" :title="post.title" :cell="8" />
    <div class="in">
      <ContentRenderer class="body" :value="post" />
      <div class="share">
        <b>Share</b>
        <a class="chip" :href="`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(address)}`">LinkedIn</a>
        <button class="chip" type="button" aria-live="polite" @click="copy">{{ copyLabel }}</button>
        <NuxtLink class="chip" :to="{ path: '/', query: { topic: post.category }, hash: '#posts' }">More in {{ post.category }}</NuxtLink>
      </div>
      <section v-if="related.length" class="rel">
        <h2>Related posts</h2>
        <div class="grid"><PostCard v-for="other in related" :key="other.path" :post="other" /></div>
      </section>
    </div>
  </article>
</template>
