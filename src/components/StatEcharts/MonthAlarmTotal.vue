<template>
  <div ref="mothAlarmTotalRef" class="w-full h-full" @dblclick="dialogVisible = true"></div>
  <date-filter-dialog
    v-model="dialogVisible"
    v-model:value="dateVal"
    :type="'month'"
    :format="'YYYY年MM月'"
    :value-format="'YYYY-MM-DD'"
    @confirm="handleConfirm"
  />
</template>
<script setup lang="ts">
import dayjs from "dayjs";
import useECharts from "@/hooks/useEcharts";
import { getEchartsOption, textColor } from "@/utils/echartsConfig";
import { alarmCountByTypeApi } from "@/api/alarm";
import { AlarmCountTypeModel } from "@/api/alarm/type";
import { cloneDeep } from "lodash-es";
const props = defineProps({
  title: {
    type: String,
    default: "月告警数量统计",
  },
});
const mothAlarmTotalRef = ref();
const dialogVisible = ref(false);
const dateVal = ref<string>("");
const emits = defineEmits(["update:title"]);
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月") : dayjs().format("YYYY年MM月");
  emits("update:title", currVal + title.split("月")[1]);
}

function handleConfirm(val: string) {
  getDataList(val);
}
function getXAxisData() {
  const monthLen = dateVal.value && dateVal.value.length ? dayjs(dateVal.value).daysInMonth() : dayjs().daysInMonth(); // 获取当月有多少天
  const monthStart = dateVal.value && dateVal.value.length ? dayjs(dateVal.value).startOf("month") : dayjs().startOf("month"); // 获取当月开始时间
  const arr: string[] = [];
  for (let i = 0; i < monthLen; i++) {
    arr.push(dayjs(monthStart).add(i, "d").format("YYYY-MM-DD"));
  }
  return arr;
}
function setCharts(xData: string[], series: any[]) {
  const { setOptions } = useECharts(mothAlarmTotalRef);
  setOptions({
    ...getEchartsOption,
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
    dataZoom: [
      // 用于区域缩放
      {
        type: "inside",
        start: 0,
      },
    ],
    legend: {
      show: true,
      textStyle: {
        // 图例的公用文本样式
        color: textColor,
      },
    },
    xAxis: [
      {
        type: "category",
        data: xData,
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
    ],
    series: [...series],
  });
}
// 获取数据
function getDataList(val?: string) {
  dateVal.value = val || "";
  changeTitle(val);
  alarmCountByTypeApi({
    startTime: val ? dayjs(val).startOf("month").format("YYYY-MM-DD") : dayjs().startOf("month").format("YYYY-MM-DD"),
    endTime: val ? dayjs(val).endOf("month").format("YYYY-MM-DD") : dayjs().endOf("month").format("YYYY-MM-DD"),
  }).then((res: AlarmCountTypeModel[]) => {
    const xData = getXAxisData();
    const series: any[] = [];
    res.forEach((item: AlarmCountTypeModel) => {
      const data = series.find((serie) => serie.alarmType === item.code);
      if (!data) {
        series.push({
          name: item.code_dictText,
          alarmType: item.code,
          type: "bar",
          stack: "Ad",
          barWidth: 20,
          emphasis: {
            focus: "series",
          },
          data: cloneDeep(xData).map((x) => {
            return dayjs(item.date).format("YYYY-MM-DD") === x ? item.count : 0;
          }),
        });
      } else {
        const index = xData.findIndex((x) => dayjs(item.date).format("YYYY-MM-DD") === x);
        data.data[index] = item.count;
      }
    });
    // for (const key in monthAlarmData) {
    //   if (Object.hasOwnProperty.call(monthAlarmData, key)) {
    //     const data = {
    //       name: getDictLabel("alarm_type", key, true),
    //       type: "bar",
    //       stack: "Ad",
    //       barWidth: 20,
    //       emphasis: {
    //         focus: "series",
    //       },
    //       data: [] as number[],
    //     };
    //     const alarm = monthAlarmData[key];
    //     xData.forEach((x) => {
    //       if (!alarm[x]) {
    //         alarm[x] = 0;
    //       }
    //       data.data.push(Number(alarm[x]));
    //     });
    //     series.push(data);
    //   }
    // }

    setCharts(xData, series);
  });
}
onMounted(() => {
  getDataList();
});

defineExpose({
  getDataList,
});
</script>
