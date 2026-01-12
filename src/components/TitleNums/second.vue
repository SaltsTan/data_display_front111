<template>
  <div v-for="item in list" :key="item.name" class="report-item report-time-title" :class="className">
    <img class="report-item-img" src="@/assets/images/person-num.png" />
    <div class="report-item-label">
      <label>{{ item.name }}</label>
      <span class="report-time">{{ item.num }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
defineProps({
  list: {
    type: Array as PropType<{ name: string; num: number }[]>,
    default: () => [],
  },
  className: {
    type: String,
    default: "",
  },
});
</script>
<style lang="scss" scoped>
.report-item {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-color-white);
  .report-item-label {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .report-item-img {
    width: 48px;
    margin-right: 10px;
  }
  .report-time {
    padding: 2px 0 2px 10px;
    font-size: 16px;
    color: var(--base-screen-text-color);
    background: url("@/assets/images/num_bg.png") no-repeat;
    background-size: 100% 100%;
  }
}
.report-time-title {
  color: var(--text-color);
}
</style>
