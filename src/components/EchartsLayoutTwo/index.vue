<script setup lang="ts">
import DateSelect from "@/components/DateChoose/index.vue";
import { updateEchartsTotalData } from "@/components/StatEcharts/useEchartsTotal";
defineOptions({
  name: "EchartsLayoutTwo",
});
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  isShowTitle: {
    type: Boolean,
    default: true,
  },
  showDateStatus: {
    type: Number as PropType<1 | 2 | 3>,
    default: 2, // 1: 默认不显示，2: 时间按钮组，3: 弹窗+时间选择
  },
});
const emits = defineEmits(["changeDate"]);
const { isShowTitle } = props;
const { changeTitle } = updateEchartsTotalData(props, emits, handleConfirm);
function changeDate(date: string, type: string) {
  changeTitle(date, type);
  emits("changeDate", date);
}
function handleConfirm(val: string) {
  emits("changeDate", val);
}
</script>

<template>
  <div
    class="echarts-layout-two layout-border relative select-none before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:ma"
  >
    <div v-if="isShowTitle" class="echarts-title flex color-white items-center line-clamp-1 line-height-loose overflow-hidden text-center">
      {{ title }}
      <date-select
        v-if="showDateStatus != 1"
        v-bind="$attrs"
        :show-date-status="showDateStatus"
        class="mt-[-28px]"
        @change-date="changeDate($event, $attrs.type as string)"
      />
    </div>
    <slot name="title"></slot>
    <div class="echarts-content overflow-hidden absolute p-10px w-full" :class="isShowTitle ? '' : 'h-full'">
      <div class="content h-full overflow-hidden">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.echarts-layout-two {
  backdrop-filter: blur(10px);
  &:before {
    background: url("@/assets/images/patrol/echarts_layout_two.png") no-repeat;
    background-size: 100% 100%;
  }
  .echarts-title {
    display: -webkit-box;
    font-size: 16px;
    background: url("@/assets/images/patrol/echarts_layout_two_line.png") no-repeat;
    background-position-x: center;
    background-position-y: bottom;
    background-size: auto 1px;
    -webkit-box-orient: vertical;
  }
  .echarts-content {
    height: calc(100% - (1em * 2));
  }
}
</style>
