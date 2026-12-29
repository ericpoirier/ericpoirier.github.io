<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string, cell?: number }>(), { cell: 5 })

const canvas = useTemplateRef('canvas')
const paint = () => canvas.value && paintCover(canvas.value, props.title, props.cell)
let observer: ResizeObserver | undefined

onMounted(() => {
  observer = new ResizeObserver(paint)
  observer.observe(canvas.value!)
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => [props.title, props.cell], paint, { flush: 'post' })
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" />
</template>
