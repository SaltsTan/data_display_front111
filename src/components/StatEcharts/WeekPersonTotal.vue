<template>
  <echarts-line ref="weekPersonTotalRef" class="h-full w-full" @dblclick="dialogVisible = true" />
  <date-filter v-model="dialogVisible" v-model:value="dateVal" :type="'week'" :format="'YYYY年第w周'" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import dayjs from "dayjs";
import { personDayInOutCountApi } from "@/api/person";
import DateFilter from "@/components/DateFilterDialog/index.vue";
import { DevicePersonInOutCountModel } from "@/api/person/type";
const dialogVisible = ref(false);
const weekPersonTotalRef = ref();
const dateVal = ref<string>(dayjs().format("YYYY-MM-DD"));
const props = defineProps({
  title: {
    type: String,
    default: "周人员流量统计",
  },
});
const emits = defineEmits(["update:title"]);
function changeTitle(val?: string) {
  const title = props.title;
  console.log("title", title, val);
  const currVal = val ? dayjs(val).format("YYYY年第w周") : dayjs().format("YYYY年第w周");
  emits("update:title", currVal + title.split("周")[1]);
}
function getDataList(val?: string) {
  dialogVisible.value = false;
  changeTitle(val);
  const xAxisData = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];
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
        color: "#F1BF38",
      },
      lineStyle: {
        color: "#F1BF38",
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
        color: "rgba(56,255,255,0.8)",
      },
      lineStyle: {
        color: "rgba(56,255,255,0.8)",
        width: 1,
      },
      data: outData,
    },
  ];
  personDayInOutCountApi({
    startTime: val ? dayjs(val).startOf("week").format("YYYY-MM-DD") : dayjs().startOf("week").format("YYYY-MM-DD"),
    endTime: val ? dayjs(val).endOf("week").format("YYYY-MM-DD") : dayjs().endOf("week").format("YYYY-MM-DD"),
  }).then((res: DevicePersonInOutCountModel[]) => {
    xAxisData.forEach((_, index) => {
      let value: number = 0;
      let outValue: number = 0;
      res.forEach((ele) => {
        if (dayjs(ele.date).format("d") === (index + 1).toString()) {
          value = Number(ele.inCount);
          outValue = Number(ele.outCount);
        }
      });
      data.push(value);
      outData.push(outValue);
    });
    console.log("seriesList", seriesList);
    weekPersonTotalRef.value?.setEchartsData(xAxisData, seriesList);
  });
}

function handleConfirm(val: string) {
  dateVal.value = val;
  getDataList(val);
}
onMounted(() => {
  getDataList();
});
defineExpose({
  getDataList,
});
</script>
<style scoped lang="scss"></style>
