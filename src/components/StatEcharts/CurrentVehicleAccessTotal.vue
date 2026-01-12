<template>
  <div ref="currentPersonAccessTotalRef" class="h-full w-full" v-bind="$attrs" @dblclick="dateFilterDialog = true"></div>
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" value-format="YYYY-MM-DD" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import dayjs from "dayjs";
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import DateFilter from "@/components/DateFilterDialog/index.vue";
import { vehicleInOutCountByFacilityApi } from "@/api/vehicle";
import { VehicleInOutCountModel } from "@/api/vehicle/type";
const currentPersonAccessTotalRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const { setOptions } = useECharts(currentPersonAccessTotalRef);
const props = defineProps({
  title: {
    type: String,
    default: "当日车辆通行统计",
  },
});
const emits = defineEmits(["update:title"]);
function setCharts(xAxisData: string[], inValueData: number[], outValueData: number[]) {
  setOptions({
    ...getEchartsOption,
    legend: {
      // 图例组件
      show: true,
      itemWidth: 15, // 图例标记的图形宽度
      itemHeight: 10, // 图例标记的图形高度
      textStyle: {
        // 图例的公用文本样式
        color: textColor,
      },
      selectedMode: false, // 取消点击筛选功能
    },
    xAxis: {
      type: "category",
      data: xAxisData || [], // X轴数据
      axisTick: {
        // 坐标轴刻度相关设置
        alignWithLabel: true,
      },
      axisLabel: {
        // 坐标轴刻度标签的相关设置
        show: true,
        color: textColor,
        formatter: function (data) {
          const reg = /(\S*)检查站/;
          const arr = data.match(reg);
          return arr ? arr[1] : data;
        },
      },
    },
    series: [
      {
        name: "进坝区车辆数",
        type: "bar",
        data: inValueData,
        barWidth: 10,
        label: {
          show: true,
          position: "top",
          color: "#fff",
          formatter: function (params) {
            return params.value > 0 ? params.value : "";
          },
        },
        itemStyle: {
          color: "rgba(255,201,56,.5)",
          borderRadius: 10, // 让柱形上下变成圆角
        },
      },
      {
        color: "rgba(255,201,56,.8)",
        type: "pictorialBar",
        symbolSize: [10, 5],
        symbolOffset: [-6, 0],
        symbolPosition: "end",
        tooltip: {
          show: false,
        },
        symbol: function (value) {
          return value > 0 ? "circle" : "none";
        },
        data: inValueData,
      },
      {
        color: "rgba(255,201,56,.8)",
        type: "pictorialBar",
        symbolSize: [10, 5],
        symbolOffset: [-6, 0],
        tooltip: {
          show: false,
        },
        symbol: function (value) {
          return value > 0 ? "circle" : "none";
        },
        data: inValueData,
      },
      {
        name: "出坝区车辆数",
        type: "bar",
        data: outValueData,
        barWidth: 10,
        label: {
          show: true,
          position: "top",
          color: "#fff",
          formatter: function (params) {
            return params.value > 0 ? params.value : "";
          },
        },
        itemStyle: {
          color: "rgba(56,255,225,0.5)",
          borderRadius: 10, // 让柱形上下变成圆角
        },
      },
      {
        color: "rgba(56,255,255,0.8)",
        type: "pictorialBar",
        symbolSize: [10, 5],
        symbolOffset: [6, 0],
        symbolPosition: "end",
        symbol: function (value) {
          return value > 0 ? "circle" : "none";
        },
        tooltip: {
          show: false,
        },
        data: outValueData,
      },
      {
        color: "rgba(56,255,255,.8)",
        type: "pictorialBar",
        symbolSize: [10, 5],
        symbolOffset: [6, 0],
        showSymbol: false,
        symbol: function (value) {
          return value > 0 ? "circle" : "none";
        },
        tooltip: {
          show: false,
        },
        data: outValueData,
      },
    ],
  });
}
onMounted(() => {
  getDataList();
});

function getDataList(val?: string) {
  changeTitle(val);
  const xAxisData: string[] = [];
  const data: number[] = [];
  const outData: number[] = [];
  vehicleInOutCountByFacilityApi({
    startTime: val ? dayjs(val).format("YYYY-MM-DD 00:00:00") : dayjs().format("YYYY-MM-DD 00:00:00"),
    endTime: val ? dayjs(val).format("YYYY-MM-DD 23:59:59") : dayjs().format("YYYY-MM-DD 23:59:59"),
  }).then((res: VehicleInOutCountModel[]) => {
    res.forEach((item) => {
      xAxisData.push(item.deviceName);
      data.push(item.inCount);
      outData.push(item.outCount);
    });
    setCharts(xAxisData, data, outData);
  });
}
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
  emits("update:title", currVal + title.split("日")[1]);
}
function handleConfirm(val: string) {
  dateVal.value = val;
  getDataList(val);
}
defineExpose({
  getDataList,
});
</script>
<style scoped lang="scss"></style>
