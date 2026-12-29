<script setup lang="ts">
import type { Post } from '~/composables/usePosts'

defineProps<{ post: Post, lead?: boolean }>()
</script>

<template>
  <NuxtLink class="card" :class="{ lead }" :to="post.path">
    <PostCover :title="post.title" :cell="lead ? 8 : 5" />
    <div>
      <h3>{{ post.title }}</h3>
      <p>{{ post.description }}</p>
      <small><span>{{ formatDate(post.date) }}, {{ post.minutes }} min read</span><span>{{ post.category }}</span></small>
    </div>
  </NuxtLink>
</template>
