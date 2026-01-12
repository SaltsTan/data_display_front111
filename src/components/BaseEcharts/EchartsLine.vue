<template>
  <div ref="echartsLineRef" />
</template>
<script setup lang="ts">
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
const echartsLineRef = ref();
import useECharts from "@/hooks/useEcharts";
const { setOptions, getOptions } = useECharts(echartsLineRef);
onMounted(() => {
  initEcharts();
});
function initEcharts() {
  const option = {
    ...getEchartsOption,
    tooltip: {
      // 提示框组件
      trigger: "axis",
      appendToBody: true, // 是否将 tooltip 的 DOM 节点添加为 HTML 的 <body> 的子节点
    },
    legend: {
      // 图例组件
      show: true,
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

    xAxis: [
      {
        type: "category",
        boundaryGap: false, // 坐标轴两边留白策略
        data: [], // X轴数据
        axisTick: {
          // 坐标轴刻度相关设置
          alignWithLabel: true,
        },
        splitLine: {
          // 坐标轴在 grid 区域中的分隔线
          show: false, // 网格线
        },
        axisLabel: {
          // 坐标轴刻度标签的相关设置
          show: true,
          color: textColor,
        },
      },
    ],
    series: [], // Y轴数据及配置
  };
  setOptions(option);
}
function setEchartsData(xAxisData = [], seriesConfig = []) {
  const defaultSeriesConfig = {
    type: "line", // 柱形图
    symbol: "circle", // 拐点样式
  };
  const option = getOptions.value;
  const series = seriesConfig.map((item) => {
    return Object.assign({}, defaultSeriesConfig, item);
  });
  option.xAxis && (option.xAxis[0].data = xAxisData);
  option.series = series;
  setOptions(option);
}
defineExpose({
  initEcharts,
  setEchartsData,
});
</script>
