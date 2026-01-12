<template>
  <echarts-line ref="monthVehicleTotalRef" class="h-full w-full" @dblclick="dateFilterDialog = true" />
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" :type="'month'" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import DateFilter from "@/components/DateFilterDialog/index.vue";
import { monthVehicleData } from "./mock";
import dayjs from "dayjs";
const monthVehicleTotalRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const props = defineProps({
  title: {
    type: String,
    default: "月车辆通行统计",
  },
});
const emits = defineEmits(["update:title"]);
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月") : dayjs().format("YYYY年MM月");
  emits("update:title", currVal + title.split("月")[1]);
}
function getDataList(val?: string) {
  dateFilterDialog.value = false;
  changeTitle(val);
  const xAxisData = getXAxisData();
  const inData: any[] = [];
  const outData: any[] = [];
  const seriesList = [
    {
      name: "入坝区车辆",
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: "rgba(0, 144, 255, 0)", // 0% 处的颜色
            },
            {
              offset: 1,
              color: "rgba(0, 144, 255, .5)", // 100% 处的颜色
            },
          ],
          global: false, // 缺省为 false
        },
      },
      itemStyle: {
        color: "#0090FF",
      },
      lineStyle: {
        color: "#0090FF",
      },
      data: inData,
    },
    {
      name: "出坝区车辆",
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: "rgba(123, 225, 110, 0)", // 0% 处的颜色
            },
            {
              offset: 1,
              color: "rgba(123, 225, 110, .5)", // 100% 处的颜色
            },
          ],
          global: false, // 缺省为 false
        },
      },
      itemStyle: {
        color: "#7BE16E",
      },
      lineStyle: {
        color: "#7BE16E",
      },
      data: outData,
    },
  ];

  xAxisData.forEach((item) => {
    const tmp = monthVehicleData.find((ele) => dayjs(ele.time).format("MM-DD") == item);
    console.log("tmp", tmp);
    if (tmp) {
      inData.push(tmp.count);
      outData.push(tmp.outCount);
    } else {
      inData.push(0);
      outData.push(0);
    }
  });
  monthVehicleTotalRef.value.setEchartsData(xAxisData, seriesList);
}
function getXAxisData() {
  const monthLen = dateVal.value && dateVal.value.length ? dayjs(dateVal.value).daysInMonth() : dayjs().daysInMonth(); // 获取当月有多少天
  const monthStart = dateVal.value && dateVal.value.length ? dayjs(dateVal.value).startOf("month") : dayjs().startOf("month"); // 获取当月开始时间
  const arr: string[] = [];
  for (let i = 0; i < monthLen; i++) {
    arr.push(dayjs(monthStart).add(i, "d").format("MM-DD"));
  }
  return arr;
}

function handleConfirm(val: string) {
  dateVal.value = val;
  getDataList(val);
}
onMounted(() => {
  getDataList();
});
</script>
<style scoped lang="scss"></style>
