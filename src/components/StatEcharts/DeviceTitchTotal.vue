<template>
  <div ref="deviceTitchTotalRef" class="w-full h-full" />
</template>
<script setup lang="ts">
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import { getDictDataList } from "@/utils/dict";
import { deviceMaintainData } from "@/components/StatEcharts/mock";
const mainTypeList = Object.freeze(getDictDataList("maintain_type"));
const deviceTitchTotalRef = ref<HTMLElement | null>(null);

function setCharts(xData: string[], seriesData: number[][]) {
  const { setOptions } = useECharts(deviceTitchTotalRef);
  setOptions({
    ...getEchartsOption,
    legend: {
      // 图例组件
      show: true,
      data: [
        {
          name: mainTypeList[0].label,
          icon: "rect",
          itemStyle: {
            color: "#A577D8",
          },
        },
        {
          name: mainTypeList[1].label,
          icon: "rect",
          itemStyle: {
            color: "#FE5705",
          },
        },
        {
          name: mainTypeList[2].label,
          icon: "rect",
          itemStyle: {
            color: "#16fe05",
          },
        },
        {
          name: mainTypeList[3].label,
          icon: "rect",
          itemStyle: {
            color: "#053ffe",
          },
        },
        {
          name: mainTypeList[4].label,
          icon: "rect",
          itemStyle: {
            color: "#e5fe05",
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
        name: mainTypeList[0].label,
        data: seriesData[0],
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
                color: "rgba(165, 119, 216, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(165, 119, 216, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
      {
        name: mainTypeList[1].label,
        data: seriesData[1],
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
                color: "rgba(254, 87, 5, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(254, 87, 5, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
      {
        name: mainTypeList[2].label,
        data: seriesData[2],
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
                color: "rgba(22, 254, 5, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(22, 254, 5, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
      {
        name: mainTypeList[3].label,
        data: seriesData[3],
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
                color: "rgba(5, 63, 254, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(5, 63, 254, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
      {
        name: mainTypeList[4].label,
        data: seriesData[4],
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
                color: "rgba(229, 254, 5, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(229, 254, 5, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
    ], // Y轴数据及配置
  });
}
function getDataList(_?: string) {
  const { xData, seriesData } = deviceMaintainData;
  setCharts(xData, seriesData);
}
onMounted(() => {
  getDataList();
});
</script>
<style lang="scss" scoped></style>
