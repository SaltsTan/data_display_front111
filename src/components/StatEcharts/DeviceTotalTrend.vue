<template>
  <div ref="deviceTotalTrendRef" class="w-full h-full" />
</template>
<script setup lang="ts">
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import { deviceTrendData } from "@/components/StatEcharts/mock";

const deviceTotalTrendRef = ref();
function setCharts(xData: string[], data: number[]) {
  const { setOptions } = useECharts(deviceTotalTrendRef);
  setOptions({
    ...getEchartsOption,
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
        type: "bar", // 柱形图
        barWidth: "40%", // 柱形图宽度
        barMaxWidth: "20", // 柱条的最大宽度
        backgroundStyle: {
          // 柱形图背景样式配置
          color: "rgba(7, 219, 255, .2)",
        },
        label: {
          show: true,
          position: "top",
          color: "rgba(236, 198, 96, 1)",
        },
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
                color: "rgba(236, 198, 96, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(236, 198, 96, 0)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
        data,
      },
    ],
  });
}
function getDataList() {
  const { xData, seriesData } = deviceTrendData;
  setCharts(xData, seriesData);
}
onMounted(() => {
  getDataList();
});
</script>
<style lang="scss" scoped></style>
