<script setup lang="ts">
/** The other pages of content/, such as About and Contact. */
const path = useRoute().path.replace(/\/+$/, '')
const { data: page } = await useAsyncData(`page:${path}`, () => queryCollection('pages').path(path).first())
if (!page.value || !isPublished(page.value)) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

// Its own visibility, or a stricter one of a section above it.
const access = await usePageVisibility(path, () => page.value?.visibility)
usePageHead({ title: page.value.title, description: page.value.description, path: `${path}/`, visibility: access.value.visibility })
</script>

<template>
  <article v-if="page" class="read">
    <SiteHero :title="page.title" :text="page.description" />
    <div class="in"><ContentRenderer class="body" :value="page" /></div>
  </article>
</template>
