<template>
  <div ref="vehicleEchartsRef" class="w-full h-full" @dblclick="dateFilterDialog = true" />
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" :type="'week'" :format="'YYYY年w周'" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import dayjs from "dayjs";
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import DateFilter from "@/components/DateFilterDialog/index.vue";
import { vehicleInOutCountByDayApi } from "@/api/vehicle";
import { VehicleInOutCountModel } from "@/api/vehicle/type";
const vehicleEchartsRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const { setOptions } = useECharts(vehicleEchartsRef);
const props = defineProps({
  title: {
    type: String,
    default: "周人员流量统计",
  },
});
const emits = defineEmits(["update:title"]);
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年第w周") : dayjs().format("YYYY年第w周");
  emits("update:title", currVal + title.split("周")[1]);
}
function setCharts(xData: string[], inData: number[], outData: number[]) {
  setOptions({
    ...getEchartsOption,
    legend: {
      show: true,
      textStyle: {
        // 图例的公用文本样式
        color: textColor,
      },
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    grid: {
      // 直角坐标系内绘图网格
      left: "0%",
      right: "1%",
      bottom: "0%",
      containLabel: true, // grid 区域是否包含坐标轴的刻度标签
      top: "30",
    },
    xAxis: {
      type: "category",
      data: xData, // X轴数据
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
        data: outData,
        type: "pictorialBar",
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
      },
      {
        name: "入坝区车辆",
        data: inData,
        type: "pictorialBar",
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
      },
    ], // Y轴数据及配置
  });
}
onMounted(() => {
  getDataList();
});
function getDataList(val?: string) {
  const xData = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];
  changeTitle(val);
  const inData: number[] = [];
  const outData: number[] = [];
  vehicleInOutCountByDayApi({
    startTime: val ? dayjs(val).startOf("week").format("YYYY-MM-DD") : dayjs().startOf("week").format("YYYY-MM-DD"),
    endTime: val ? dayjs(val).endOf("week").format("YYYY-MM-DD") : dayjs().endOf("week").format("YYYY-MM-DD"),
  }).then((res: VehicleInOutCountModel[]) => {
    xData.forEach((_, index) => {
      let value: number = 0;
      let outValue: number = 0;
      res.forEach((ele) => {
        if (dayjs(ele.date).format("d") === (index + 1).toString()) {
          value = Number(ele.inCount);
          outValue = Number(ele.outCount);
        }
      });
      inData.push(value);
      outData.push(outValue);
    });
    setCharts(xData, inData, outData);
  });
  // xData.forEach((_, index) => {
  //   let val = 0;
  //   let outVal = 0;
  //   weekVehicleTotalData.forEach((item) => {
  //     if (item.time === index + 1) {
  //       val = item.count;
  //       outVal = item.outCount;
  //     }
  //   });
  //   inData.push(val);
  //   outData.push(outVal);
  // });
  // setCharts(xData, inData, outData);
}
function handleConfirm(val: string) {
  dateVal.value = val;
  getDataList(val);
}
defineExpose({
  getDataList,
});
</script>
