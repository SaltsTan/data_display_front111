<template>
  <div ref="deviceYearFaultSumRef" class="w-full h-full" />
</template>
<script lang="ts" setup>
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import { getDictDataList } from "@/utils/dict";
import { deviceFaultData } from "./mock";
const deviceYearFaultSumRef = ref();
const defaultFaultTypeList = Object.freeze(getDictDataList("device_fault_type"));
const { setOptions } = useECharts(deviceYearFaultSumRef);
const xData = ref<string[]>([]);
const sData = ref<number[][]>([]);
function setCharts() {
  setOptions({
    ...getEchartsOption,
    legend: {
      // 图例组件
      show: true,
      data: [
        {
          name: defaultFaultTypeList[0].label,
          icon: "rect",
          itemStyle: {
            color: "#d89977",
          },
        },
        {
          name: defaultFaultTypeList[1].label,
          icon: "rect",
          itemStyle: {
            color: "#05FEF6FF",
          },
        },
        {
          name: defaultFaultTypeList[2].label,
          icon: "rect",
          itemStyle: {
            color: "#A577D8FF",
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
      data: xData.value, // X轴数据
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
        name: defaultFaultTypeList[0].label,
        data: sData.value[0],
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
                color: "rgba(216, 153, 119, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(216, 153, 119, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
      {
        name: defaultFaultTypeList[1].label,
        data: sData.value[1],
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
                color: "rgba(5, 254, 246, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(5, 254, 246, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
      {
        name: defaultFaultTypeList[2].label,
        data: sData.value[2],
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
    ], // Y轴数据及配置
  });
}

// function setEchartsData(xAxisData = [], seriesConfig = []) {
//   const defaultSeriesConfig = {
//     type: "bar", // 柱形图
//     barWidth: "40%", // 柱形图宽度
//     barMaxWidth: "20", // 柱条的最大宽度
//     showBackground: true, // 是否显示柱条的背景色，默认不显示
//     backgroundStyle: {
//       // 柱形图背景样式配置
//       color: "rgba(7, 219, 255, .2)",
//     },
//   };
//   const option = getOptions;
//   seriesConfig.map((item) => {
//     Object.assign(item, defaultSeriesConfig);
//   });
//   option.value.xAxis && (option.value.xAxis[0].data = xAxisData);
//   option.value && (option.value.series = seriesConfig);
//   setOptions(option);
// }
function getDataList(_?: string) {
  xData.value = deviceFaultData.xData;
  sData.value = deviceFaultData.seriesData;
  setCharts();
}
onMounted(() => {
  getDataList();
});
</script>
<style lang="scss" scoped>
.device-year-fault {
  .echarts {
    width: 40%;
    height: 80%;
  }
  .device-info {
    width: 60%;
    padding: 5px;
    border: 2px solid var(--base-border-color);
    .device-item {
      margin: 5px 0;
      font-size: 14px;
      line-height: 1;
      color: var(--text-color);
      white-space: nowrap;
      &:last-child {
        margin-bottom: 0;
      }
      .num,
      .scale {
        color: var(--el-color-white);
        &.scale {
          color: var(--base-warning-color);
        }
      }
    }
  }
}
</style>
