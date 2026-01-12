<template>
  <template v-if="flowType === 'normal'">
    <slot />
  </template>
  <div v-else class="flex flex-nowrap gap-6 flex-row flex-1">
    <slot />
  </div>
</template>
<script setup lang="ts">
defineProps({
  flowType: {
    type: String as () => "normal" | "nowrap",
    default: "normal",
  },
});
</script>
