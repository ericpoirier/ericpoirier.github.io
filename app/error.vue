<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = props.error.statusCode === 404
useHead({ title: `${props.error.statusCode} · Eric Poirier`, htmlAttrs: { lang: 'en-CA' } })
</script>

<template>
  <NuxtLayout>
    <div class="read">
      <SiteHero :title="`${error.statusCode}.`" :text="missing ? 'This page doesn’t exist — or it moved.' : 'Something went wrong.'" />
      <p class="back"><a class="chip" href="/">Back home</a></p>
    </div>
  </NuxtLayout>
</template>
