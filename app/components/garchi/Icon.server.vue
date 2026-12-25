<template>
  <component :is="iconNode" v-if="iconNode" :class="className" />
</template>

<script setup lang="ts">
// Editors can pick any Lucide icon. As a server component, this sends the browser
// only the finished icon and not the whole library.
import * as LucideIcons from '@lucide/vue'
import type { LucideIcon } from '@lucide/vue'

const props = defineProps<{
  name: string
  className?: string
}>()

function toPascalCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')
}

const iconNode = computed((): LucideIcon | null =>
  (LucideIcons as Record<string, unknown>)[toPascalCase(props.name)] as LucideIcon | null ?? null
)
</script>
