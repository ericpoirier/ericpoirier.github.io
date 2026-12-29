<script setup lang="ts">
/** The pixel portrait: the whole figure, or the face alone. The drawing is in PixelSprite. */
defineProps<{ full?: boolean }>()
</script>

<template>
  <svg v-if="full" viewBox="0 0 303 315" shape-rendering="crispEdges" role="img" aria-label="Pixel portrait of Eric Poirier">
    <use href="#eric" width="303" height="315" />
  </svg>
  <svg v-else viewBox="42 -16 220 220" shape-rendering="crispEdges" aria-hidden="true">
    <use href="#eric" width="303" height="315" />
  </svg>
</template>
