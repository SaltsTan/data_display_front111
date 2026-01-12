<template>
  <div class="flex flex-row justify-around form-text mb-1">
    <total-item :item="{ count: total, label: '总数', color: 'white' }" />
    <total-item :item="{ count: onlintTotal, label: '在线', color: 'var(--base-screen-text-color)' }" />
    <total-item :item="{ count: offlineTotal, label: '离线', color: 'var(--base-danger-color)' }" />
  </div>
  <base-carousel :has-more="true">
    <div class="w-full">
      <el-row
        v-for="(item, index) in progressData"
        :key="index"
        class="progress-item flex flex-row flex-nowrap flex-start items-center"
        :style="{ alignItems: 'center' }"
      >
        <div class="text-[14px] form-text w-[80px] !self-end text-align-end pr-2">
          {{ item.deviceCategory_dictText }}
        </div>
        <div class="bar-container">
          <div
            class="out-bar border-[1px] border-[var(--base-border-color)] h-[15px]"
            :class="item.total == 0 ? 'border-0' : ''"
            :style="{ width: calcOutWidth(item.total, maxTotal, 150) }"
          >
            <div class="inner-bar h-[13px] bg-[var(--base-success-color)]" :style="{ width: calcInnerWidth(item.onlineCount, item.total) }"></div>
          </div>
        </div>
        <div class="pl-2 total form-text">
          <span class="text-white">{{ item.total }}</span>
          /
          <span class="text-[var(--base-screen-text-color)]">{{ item.onlineCount }}</span>
          /
          <span class="text-[var(--base-danger-color)]">
            {{ item.offlineCount }}
          </span>
        </div>
      </el-row>
    </div>
  </base-carousel>
</template>
<script lang="ts" setup>
import { onlineStatusByCategoryApi } from "@/api/device";
import { DeviceOnlineCountModel } from "@/api/device/type";
import TotalItem from "@/components/TotalItem/total-item.vue";
const progressData = ref<DeviceOnlineCountModel[]>([]);
const maxTotal = ref<number>(99999999999);
const total = ref(0);
const onlintTotal = ref(0);
const offlineTotal = ref(0);
function getCountData() {
  onlineStatusByCategoryApi().then((res: DeviceOnlineCountModel[]) => {
    maxTotal.value = 0;
    total.value = 0;
    onlintTotal.value = 0;
    offlineTotal.value = 0;
    progressData.value = res.map((item: DeviceOnlineCountModel) => {
      onlintTotal.value += Number(item.onlineCount);
      offlineTotal.value += Number(item.offlineCount);
      maxTotal.value = Math.max(maxTotal.value, Number(item.onlineCount) + Number(item.offlineCount));
      return {
        ...item,
        label: item.deviceCategory_dictText,
        total: Number(item.onlineCount) + Number(item.offlineCount),
      };
    });
    total.value = onlintTotal.value + offlineTotal.value;
  });
}
const calcOutWidth = computed(() => {
  return (total: number, mt: number, baseWidth: number) => {
    if (!mt) return 0;
    return `${(total / mt) * baseWidth}px`;
  };
});
const calcInnerWidth = computed(() => {
  return (onlineCount: number, total: number) => {
    if (!total) return 0;
    return `${(onlineCount / total) * 100}%`;
  };
});
onMounted(() => {
  getCountData();
});
</script>
<style lang="scss" scoped>
.total-item {
  padding: 5px 30px;
  background: url("@/assets/images/green-border.png") no-repeat;
  background-size: 100% 100%;
}

.progress-item {
  margin-bottom: 10px;
}

.label {
  padding-right: 10px;
  color: #333;
  text-align: right;
}

.bar-container {
  padding: 0;
}

.total {
  min-width: 80px;
  text-align: left;
}
</style>
