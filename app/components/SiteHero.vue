<script setup lang="ts">
/** The centered header of every page: a byline, a large title and a line of text. */
defineProps<{ title: string | string[], text?: string }>()
</script>

<template>
  <div class="hero in">
    <div class="by">
      <NuxtLink class="who" to="/" aria-label="Eric Poirier, home page"><PixelPortrait /><b>Eric Poirier</b></NuxtLink>
      <slot />
    </div>
    <h1 :class="{ short: typeof title === 'string' && title.length < 15 }">
      <template v-if="Array.isArray(title)"><template v-for="line in title" :key="line"><span>{{ line }}</span>{{ ' ' }}</template></template>
      <template v-else>{{ title }}</template>
    </h1>
    <p v-if="text">{{ text }}</p>
  </div>
</template>
