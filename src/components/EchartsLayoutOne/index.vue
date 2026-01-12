<template>
  <div class="echarts-layout-one relative bg-auto">
    <div class="echarts-title color-white flex items-center line-clamp-1 line-height-loose">
      <base-icon class="echarts-icon color-icon_primary m-0 mr-5px text-size-20px" icon="title-icon" />
      {{ title }}
      <date-select v-if="showDateStatus != 1" v-bind="$attrs" :show-date-status="showDateStatus" @change-date="changeDate($event, $attrs.type as string)" />
    </div>
    <div class="echarts-content absolute overflow-hidden p-5px w-full">
      <div class="content h-full overflow-hidden">
        <slot />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import DateSelect from "@/components/DateChoose/index.vue";
import { updateEchartsTotalData } from "@/components/StatEcharts/useEchartsTotal";
defineOptions({
  name: "EchartsLayoutOne",
});
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  showDateStatus: {
    type: Number as PropType<1 | 2 | 3>,
    default: 3, // 1: 默认不显示，2: 时间按钮组，3: 弹窗+时间选择
  },
});
const emits = defineEmits(["update:title", "changeDate"]);
const { changeTitle } = updateEchartsTotalData(props, emits, handleConfirm);
function changeDate(date: string, type: string) {
  changeTitle(date, type);
  emits("changeDate", date);
}
function handleConfirm(val: string) {
  emits("changeDate", val);
}
</script>
<style scoped lang="scss">
.echarts-layout-one {
  user-select: none;
  background-position-x: right;
  background-position-y: -17px;
  backdrop-filter: blur(10px);
  .echarts-title {
    font-size: 16px;
    color: var(--el-color-white);
    background: url("@/assets/images/patrol/bt.png") no-repeat;
    background-size: 100% 150%;
  }
  .echarts-content {
    height: calc(100% - (1em * 2));
    background: url("@/assets/images/patrol/echarts_layout_one.png") no-repeat;
    background-size: 100% 100%;
  }
}
</style>
