<template>
  <div class="flex flex-row items-center">
    <span v-if="showTitle" class="text-[14px] form-text mr-[20px]">总数</span>
    <span class="text-[14px] form-text mr-[5px]">进</span>
    <span class="font-700 text-[var(--base-success-color)] text-[22px] mr-[10px]">{{ inOutTotal.in }}</span>
    <span class="text-[14px] form-text mr-[5px]">出</span>
    <span class="font-700 text-[var(--base-danger-color)] text-[22px]">{{ inOutTotal.out }}</span>
  </div>
</template>
<script setup lang="ts">
defineOptions({
  name: "TotalItemInOutTotal",
});
import { InOutModel } from "@/api/person/type";
defineProps({
  inOutTotal: {
    type: Object as PropType<InOutModel>,
    default: () => ({
      in: 0,
      out: 0,
    }),
  },
  showTitle: {
    type: Boolean,
    default: true,
  },
});
</script>
