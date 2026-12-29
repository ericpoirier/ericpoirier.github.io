<script setup lang="ts">
const { data: page } = await useAsyncData('page:/', () => queryCollection('pages').path('/').first())
const { data: home } = await useAsyncData('home', () => queryCollection('home').first())
if (!page.value || !home.value) throw createError({ statusCode: 500, statusMessage: 'Missing content/index.md or content/data/home.yml', fatal: true })

usePageHead({ title: page.value.title, description: page.value.description, path: '/' })

// The build finds pages by their links, and nothing may link to an unlisted
// post, an older post or a new page: name every published one here.
if (import.meta.prerender) {
  const [pages, posts] = await Promise.all([
    queryCollection('pages').select('path', 'visibility').all(),
    queryCollection('blog').select('path', 'visibility').all(),
  ])
  prerenderRoutes([...pages, ...posts].filter(isPublished).map(({ path }) => path === '/' ? path : `${path}/`))
}
</script>

<template>
  <div v-if="home">
    <SiteHero :title="home.headline" :text="home.intro">
      <span>{{ home.role }}</span><a href="https://eclipse.org">Eclipse Foundation</a>
    </SiteHero>
    <PostBrowser />
    <section id="about" class="about" aria-label="About">
      <div class="in">
        <h2>{{ home.about.heading }}</h2>
        <p>{{ home.about.text }}</p>
        <p><NuxtLink to="/about/">More about me</NuxtLink></p>
      </div>
    </section>
  </div>
</template>
