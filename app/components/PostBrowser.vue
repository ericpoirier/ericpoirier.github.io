<script setup lang="ts">
import { TOPICS, TOPIC_NAMES, type Topic } from '~~/shared/topics'

/** The posts, with category filters, a search and pages. */
const PER_PAGE = 7

const posts = await usePosts()
const route = useRoute()

const topic = ref<Topic | 'All'>('All')
const search = ref('')
const page = ref(1)

// The view is in the address (/?topic=Drupal&q=twig&page=2), so it can be
// shared and Back returns to it.
function readAddress() {
  const { topic: name, q, page: number } = route.query
  topic.value = topics.value.find(known => known === name) ?? 'All'
  search.value = typeof q === 'string' ? q : ''
  page.value = Math.min(Math.max(1, Math.trunc(Number(number)) || 1), pages.value)
}
function writeAddress() {
  const url = new URL(location.href)
  const view = { topic: topic.value === 'All' ? '' : topic.value, q: search.value.trim(), page: page.value > 1 ? String(page.value) : '' }
  for (const [name, value] of Object.entries(view)) {
    if (value) url.searchParams.set(name, value)
    else url.searchParams.delete(name)
  }
  // Not router.replace(), which scrolls the page when the address has a hash.
  // `current` is the address Vue Router keeps for this entry of the history.
  const current = url.pathname + url.search + url.hash
  history.replaceState({ ...history.state, current }, '', current)
}
const topics = computed(() => ['All', ...TOPIC_NAMES.filter(name => posts.value.some(post => post.category === name))] as const)

const hits = computed(() => {
  const terms = search.value.trim().toLowerCase().split(/\s+/)
  return posts.value.filter(post => (topic.value === 'All' || post.category === topic.value)
    && terms.every(term => `${post.title} ${post.description} ${post.category}`.toLowerCase().includes(term)))
})
const pages = computed(() => Math.max(1, Math.ceil(hits.value.length / PER_PAGE)))
const shown = computed(() => hits.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE))
const hasLead = computed(() => page.value === 1 && topic.value === 'All' && !search.value.trim())
const count = computed(() => {
  const total = `${hits.value.length} ${hits.value.length === 1 ? 'post' : 'posts'}.`
  if (topic.value !== 'All') return `${total} ${TOPICS[topic.value]}`
  return hits.value.length > 1 ? `${total} Newest first.` : total
})

function filterBy(name: Topic | 'All') {
  topic.value = name
  page.value = 1
  writeAddress()
}
function searchFor(event: Event) {
  search.value = (event.target as HTMLInputElement).value
  page.value = 1
  writeAddress()
}

const section = useTemplateRef('section')
function goTo(number: number) {
  page.value = number
  writeAddress()
  section.value?.scrollIntoView()
}

// The prerendered page has no query: read it once the page is hydrated. Coming
// from another page, read it now, so the list has its height to scroll back to.
if (import.meta.client && !useNuxtApp().isHydrating) readAddress()
else onMounted(readAddress)
// A link to this page, such as Posts in the header, or Back within it.
watch(() => route.fullPath, readAddress)

// The face joins the bar once the bar sticks to the top of the window.
const mark = useTemplateRef('mark')
const bar = useTemplateRef('bar')
const stuck = ref(false)
const stick = () => {
  stuck.value = bar.value!.getBoundingClientRect().top <= 13 && mark.value!.getBoundingClientRect().top < 0
}
const toTop = () => scrollTo({ top: 0 })

onMounted(() => {
  addEventListener('scroll', stick, { passive: true })
  addEventListener('resize', stick)
  stick()
})
onBeforeUnmount(() => {
  removeEventListener('scroll', stick)
  removeEventListener('resize', stick)
})
</script>

<template>
  <section id="posts" ref="section" class="posts in">
    <slot><h2>Posts</h2></slot>
    <i ref="mark" class="mark" />
    <div ref="bar" class="tool" :class="{ stuck }">
      <a class="up" href="#top" aria-label="Back to top" title="Back to top" @click.prevent="toTop"><PixelPortrait /></a>
      <div class="pills" role="group" aria-label="Categories">
        <button v-for="name in topics" :key="name" type="button" :aria-pressed="name === topic" @click="filterBy(name)">{{ name }}</button>
      </div>
      <input id="q" :value="search" type="search" placeholder="Search posts" aria-label="Search posts" @input="searchFor">
    </div>
    <p class="count" aria-live="polite">{{ count }}</p>
    <div class="grid">
      <PostCard v-for="(post, index) in shown" :key="post.path" :post="post" :lead="hasLead && index === 0" />
      <p v-if="!hits.length" class="none">Nothing matches. Try another word or pick All.</p>
    </div>
    <nav v-if="pages > 1" class="pages" aria-label="Pagination">
      <button type="button" aria-label="Previous page" :disabled="page === 1" @click="goTo(page - 1)">Previous</button>
      <button v-for="number in pages" :key="number" type="button" :aria-current="number === page ? 'page' : undefined" @click="goTo(number)">{{ number }}</button>
      <button type="button" aria-label="Next page" :disabled="page === pages" @click="goTo(page + 1)">Next</button>
    </nav>
  </section>
</template>
