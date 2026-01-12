<template>
  <echarts-line ref="currentPersonAccessTotalRef" class="h-full w-full" @dblclick="dateFilterDialog = true" />
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import dayjs from "dayjs";
import { personHourInOutCountApi } from "@/api/person";
import { DevicePersonInOutCountModel } from "@/api/person/type";
import DateFilter from "@/components/DateFilterDialog/index.vue";
const currentPersonAccessTotalRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const props = defineProps({
  title: {
    type: String,
    default: "当日人员通行统计",
  },
});
const emits = defineEmits(["update:title"]);
onMounted(() => {
  getDataList();
});
function getDataList(val?: string) {
  dateFilterDialog.value = false;
  changeTitle(val);
  const xAxisData = new Array(24).fill("");
  xAxisData.forEach((item, index) => {
    xAxisData[index] = (index < 10 ? "0" + index : index) + ":00";
  });
  const data: number[] = [];
  const outData: number[] = [];
  const seriesList = [
    {
      name: "入坝区人数",
      symbol: "none",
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
              color: "rgba(241, 191, 56, 0)", // 0% 处的颜色
            },
            {
              offset: 1,
              color: "rgba(241, 191, 56, .35)", // 100% 处的颜色
            },
          ],
          global: false, // 缺省为 false
        },
      },
      itemStyle: {
        color: "rgba(255,201,56,.5)",
      },
      lineStyle: {
        color: "rgba(255,201,56,.5)",
        width: 1,
      },
      data,
    },
    {
      name: "出坝区人数",
      symbol: "none",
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
              color: "rgba(56,255,225,0)", // 0% 处的颜色
            },
            {
              offset: 1,
              color: "rgba(56,255,225,0.5)", // 100% 处的颜色
            },
          ],
          global: false, // 缺省为 false
        },
      },
      itemStyle: {
        color: "rgba(56,255,225,0.8)",
      },
      lineStyle: {
        color: "rgba(56,255,225,0.8)",
        width: 1,
      },
      data: outData,
    },
  ];
  personHourInOutCountApi({
    startTime: val ? dayjs(val).startOf("day").format("YYYY-MM-DD HH:mm:ss") : dayjs().startOf("day").format("YYYY-MM-DD HH:mm:ss"),
    endTime: val ? dayjs(val).endOf("day").format("YYYY-MM-DD HH:mm:ss") : dayjs().endOf("day").format("YYYY-MM-DD HH:mm:ss"),
  }).then((res: DevicePersonInOutCountModel[]) => {
    xAxisData.forEach((item) => {
      let value = 0;
      let outValue = 0;
      const tmp = res.find((ele: DevicePersonInOutCountModel) => {
        return dayjs(ele.date).format("HH:mm") == item;
      });
      if (tmp) {
        value = tmp.inCount;
        outValue = tmp.outCount;
      }
      data.push(value);
      outData.push(outValue);
    });
    currentPersonAccessTotalRef.value.setEchartsData(xAxisData, seriesList);
  });
}
function handleConfirm(val: string) {
  dateVal.value = val;
  getDataList(val);
}
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
  emits("update:title", currVal + title.split("日")[1]);
}
defineExpose({
  getDataList,
});
</script>
<style scoped lang="scss"></style>
