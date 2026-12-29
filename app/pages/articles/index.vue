<script setup lang="ts">
const { data: page } = await useAsyncData('page:/articles', () => queryCollection('pages').path('/articles').first())
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

usePageHead({ title: page.value.title, description: page.value.description, path: '/articles/', visibility: page.value.visibility })
</script>

<template>
  <div v-if="page">
    <SiteHero :title="page.title" :text="page.description" />
    <PostBrowser><h2 class="sr-only">Posts</h2></PostBrowser>
  </div>
</template>
