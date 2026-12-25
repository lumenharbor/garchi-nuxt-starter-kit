<template>
  <component
    v-if="typeof Component !== 'string'"
    v-bind="{
      ...section.props,
      ...(section.children?.length ? { subsections: section.children } : {})
    }"
    :is="Component"
  />
</template>

<script setup lang="ts">
import type { GarchiSection } from '@garchicms/garchi-node-sdk'

const props = defineProps<{
  section: GarchiSection
}>()

// Gives back the name as a string when there is no matching component
const Component = resolveComponent(props.section.name)
</script>
