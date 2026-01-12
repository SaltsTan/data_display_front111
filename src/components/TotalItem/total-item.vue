<template>
  <div class="total-item flex flex-col justify-center items-center form-text">
    <span class="font-700 text-[18px]" :style="{ color: getTxtColor(item.color) }">{{ item.count }}</span>
    <span class="text-[14px]">{{ item.label }}</span>
  </div>
</template>
<script setup lang="ts">
defineOptions({
  name: "CountTotalItem",
});
defineProps({
  item: {
    type: Object,
    default: () => {
      return {
        count: 0,
        label: "",
        color: "var(--base-danger-color)",
      };
    },
  },
});
const getTxtColor = computed(() => {
  return (color: string) => {
    return `${color || "white"}`;
  };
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
