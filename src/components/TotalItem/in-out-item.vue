<template>
  <div class="total-item text-[14px] flex flex-col justify-center items-center">
    <div class="flex flex-row items-center justify-center" :style="{ width: width }">
      <span class="form-text mr-[5px]">进</span>
      <span class="font-700 text-[var(--base-success-color)] text-[20px] mr-[10px]">{{ inOutItem.in }}</span>
      <span class="form-text mr-[5px]">出</span>
      <span class="font-700 text-[var(--base-danger-color)] text-[20px]">{{ inOutItem.out }}</span>
    </div>
    <span class="text-[14px]">{{ inOutItem.label }}</span>
  </div>
</template>
<script setup lang="ts">
defineOptions({
  name: "InOutTotalItem",
});
import { InOutModel } from "@/api/person/type";

defineProps({
  inOutItem: {
    type: Object as PropType<InOutModel>,
    default: () => {
      return {
        in: 0,
        out: 0,
      };
    },
  },
  width: {
    type: String,
    default: "auto",
  },
});
</script>

<style scoped lang="scss">
.total-item {
  padding: 5px 20px;
  font-size: 14px;
  background: url("@/assets/images/green-border.png") no-repeat;
  background-size: 100% 100%;
}
</style>
