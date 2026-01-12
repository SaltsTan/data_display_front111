<template>
  <div ref="currentPersonAccessTotalRef" class="w-full h-full" @dblclick="dateFilterDialog = true" />
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import DateFilter from "@/components/DateFilterDialog/index.vue";
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import dayjs from "dayjs";
import { vehicleInOutCountByHourApi } from "@/api/vehicle";
import { VehicleInOutCountModel } from "@/api/vehicle/type";
const currentPersonAccessTotalRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const props = defineProps({
  title: {
    type: String,
    default: "日车辆流量统计",
  },
});
const emits = defineEmits(["update:title"]);
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
  emits("update:title", currVal + title.split("日")[1]);
}
const { setOptions } = useECharts(currentPersonAccessTotalRef);
function setCharts(xAxisData: string[], inData: number[], outData: number[]) {
  setOptions({
    ...getEchartsOption,
    legend: {
      // 图例组件
      show: true,
      data: [
        {
          name: "出坝区车辆",
          // icon: "rect",
          itemWidth: 15, // 图例标记的图形宽度
          itemHeight: 10, // 图例标记的图形高度
          textStyle: {
            // 图例的公用文本样式
            color: textColor,
          },
          itemStyle: {
            // 图例的图形样式
            opacity: 0, // 图形透明度。支持从 0 到 1 的数字，为 0 时不绘制该图形
          },
        },
        {
          name: "入坝区车辆",
          // icon: "rect",
          itemWidth: 15, // 图例标记的图形宽度
          itemHeight: 10, // 图例标记的图形高度
          textStyle: {
            // 图例的公用文本样式
            color: textColor,
          },
          itemStyle: {
            // 图例的图形样式
            opacity: 0, // 图形透明度。支持从 0 到 1 的数字，为 0 时不绘制该图形
          },
        },
      ],
      itemWidth: 15, // 图例标记的图形宽度
      itemHeight: 10, // 图例标记的图形高度
      textStyle: {
        // 图例的公用文本样式
        color: textColor,
      },
    },
    xAxis: {
      type: "category",
      data: xAxisData, // X轴数据
      axisTick: {
        // 坐标轴刻度相关设置
        alignWithLabel: true,
      },
      axisLabel: {
        // 坐标轴刻度标签的相关设置
        show: true,
        color: textColor,
      },
    },
    series: [
      {
        name: "出坝区车辆",
        type: "line",
        barGap: "-20%",
        barCategoryGap: "30%",
        symbol:
          "path://M1413.2099609375,304.7929992675781c3.2000732421875,-8.342987060546875,6.25,62.3380126953125,6.25,62.3380126953125l-11.5799560546875,0S1409.5400390625,322.2879943847656,1413.2099609375,304.7929992675781Z",
        itemStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(255, 252, 0, .7)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(255, 252, 0, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
        data: inData,
      },
      {
        name: "入坝区车辆",
        type: "line",
        barGap: "-20%",
        barCategoryGap: "30%",
        symbol:
          "path://M1413.2099609375,304.7929992675781c3.2000732421875,-8.342987060546875,6.25,62.3380126953125,6.25,62.3380126953125l-11.5799560546875,0S1409.5400390625,322.2879943847656,1413.2099609375,304.7929992675781Z",
        itemStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(0, 255, 255, .7)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(0, 255, 255, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
        data: outData,
      },
    ], // Y轴数据及配置
  });
}
onMounted(() => {
  getDataList();
});
function getDataList(val?: string) {
  // TODO 获取数据
  const xAxisData = new Array(24).fill("");
  xAxisData.forEach((item, index) => {
    xAxisData[index] = (index < 10 ? "0" + index : index) + ":00";
  });
  const inData: any[] = [];
  const outData: any[] = [];
  vehicleInOutCountByHourApi({
    startTime: val ? dayjs(val).format("YYYY-MM-DD 00:00:00") : dayjs().format("YYYY-MM-DD 00:00:00"),
    endTime: val ? dayjs(val).format("YYYY-MM-DD 23:59:59") : dayjs().format("YYYY-MM-DD 23:59:59"),
  }).then((res: VehicleInOutCountModel[]) => {
    // TODO 获取数据
    xAxisData.forEach((item) => {
      const tmp = res.find((ele) => dayjs(ele.date).format("HH:mm") === item);
      if (tmp) {
        inData.push(tmp.inCount);
        outData.push(tmp.outCount);
      } else {
        inData.push(0);
        outData.push(0);
      }
    });
    setCharts(xAxisData, inData, outData);
  });

  changeTitle(val);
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
