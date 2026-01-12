<template>
  <div ref="vehicleEchartsRef" class="w-full h-full" @dblclick="dateFilterDialog = true" />
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import useECharts from "@/hooks/useEcharts";
import DateFilter from "@/components/DateFilterDialog/index.vue";
const vehicleEchartsRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const { setOptions } = useECharts(vehicleEchartsRef);
function setCharts() {
  setOptions({
    tooltip: {
      trigger: "item",
    },
    title: {
      text: "0",
      subtext: "告警总数",
      x: "center",
      y: "center",
      itemGap: 0,
      textStyle: {
        color: "#00FFFF",
      },
      subtextStyle: {
        color: "#fff",
        fontSize: 10,
      },
    },
    series: [
      {
        name: "告警分布",
        type: "pie",
        radius: ["80%", "90%"],
        avoidLabelOverlap: false,
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: false,
          },
        },
        labelLine: {
          show: false,
        },
        data: [],
      },
    ],
  });
}
onMounted(() => {
  setCharts();
});
function getData() {
  // TODO 获取数据
  setCharts();
}
function handleConfirm(val: string) {
  dateVal.value = val;
  getData();
}
</script>
