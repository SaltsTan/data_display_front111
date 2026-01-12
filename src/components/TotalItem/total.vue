<template>
  <div class="flex flex-row items-center">
    <span v-if="showTitle" class="text-[14px] form-text mr-[20px]">总数</span>
    <span class="font-700 text-[var(--base-success-color)] text-[22px]">{{ inOutTotal.count }}</span>
  </div>
</template>
<script setup lang="ts">
defineOptions({
  name: "TotalItemTotal",
});
defineProps({
  inOutTotal: {
    type: Object,
    default: () => ({
      count: 0,
      label: 0,
    }),
  },
  showTitle: {
    type: Boolean,
    default: true,
  },
});
</script>
