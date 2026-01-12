<template>
  <div ref="deviceTotalRef" class="w-full h-full" />
</template>
<script setup lang="ts">
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import { deviceFacilityData } from "@/components/StatEcharts/mock";

const deviceTotalRef = ref<HTMLElement | null>(null);
function setCharts(xData: string[], data: number[]) {
  const { setOptions } = useECharts(deviceTotalRef);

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
                color: "rgba(241, 191, 56, .8)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(24, 170, 246, .8)", // 100% 处的颜色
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

function getDataList(_?: string) {
  const { xData, seriesData } = deviceFacilityData;
  setCharts(xData, seriesData);
}
onMounted(() => {
  getDataList();
});
</script>
<style lang="scss" scoped></style>
