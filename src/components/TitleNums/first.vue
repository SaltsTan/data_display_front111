<template>
  <div v-for="item in list" class="device-name mt-2 mb-4 flex flex-row flex-1 items-center justify-around gap-[20px]">
    <span class="text-white whitespace-nowrap">
      {{ item.name }}
    </span>
    <span class="text-[26px] font-700 color-[var(&#45;&#45;text-screen-display-color)] nums">{{ item.num }}</span>
  </div>
</template>
<script setup lang="ts">
defineProps({
  list: {
    type: Array as PropType<{ name: string; num: number }[]>,
    default: () => [],
  },
});
</script>
<style scoped lang="scss">
.device-name {
  height: 55px;
  padding: 0 20px;
  font-size: 16px;
  color: var(--text-color);
  text-align: center;
  background: url("@/assets/images/car_num.png") no-repeat;
  background-position-x: center;
  background-size: 100% 100%;
  .nums {
    font-weight: 700;
    color: var(--base-screen-text-color);
  }
}
</style>
