<script lang="ts" setup>
import useECharts from "@/hooks/useEcharts";
import { textColor } from "@/utils/echartsConfig";
import { alarmCountByRootTypeApi } from "@/api/alarm";
import { AlarmCountTypeModel } from "@/api/alarm/type";
import FilterDialog from "@/components/DateFilterDialog/index.vue";
import { updateEchartsTotalData } from "@/components/StatEcharts/useEchartsTotal";
const props = defineProps({
  type: {
    type: String,
    default: "006",
  },
  isUseInAlarm: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: "日告警分布",
  },
});
const emits = defineEmits(["update:title"]);

const dateFilterDialog = ref(false);
const dateVal = ref<string>("");
const todayAlarmDisperseRef = ref(null);
const { setOptions } = useECharts(todayAlarmDisperseRef);
const handleConfirm = (val: string) => {
  dateVal.value = val;
  getDataList(val);
};
const { changeTitle, getStartAndEndTime } = updateEchartsTotalData(props, emits, getDataList);
const dealWithData = (res: AlarmCountTypeModel[], total: number) => {
  const legendList = res?.map((ele: AlarmCountTypeModel) => {
    return {
      name: ele.code_dictText,
      percent: ((Number(ele.count) / total) * 100).toFixed(2) + "%",
      value: Number(ele.count),
    };
  });
  changeData(legendList, total);
};
function getDataList(val?: string) {
  changeTitle(dateVal.value as string);
  const params = getStartAndEndTime(val);
  alarmCountByRootTypeApi(params).then((res: AlarmCountTypeModel[]) => {
    let total = 0;
    res.forEach((ele: AlarmCountTypeModel) => {
      total += Number(ele.count);
    });
    dealWithData(res, total);
  });
}
onMounted(() => {
  getDataList();
});
const changeData = (series: any, sum = 0) => {
  const center = !props.isUseInAlarm ? ["35%", "50%"] : ["20%", "50%"];
  setOptions({
    tooltip: {
      trigger: "item",
    },
    grid: {
      // 直角坐标系内绘图网格
      left: "0%",
      right: "3%",
      bottom: "0%",
      containLabel: true, // grid 区域是否包含坐标轴的刻度标签
      top: "20",
    },
    legend: {
      show: true,
      orient: "vertical", // 图例列表的布局朝向
      right: "10",
      top: "center",
      itemWidth: 15, // 图例标记的图形宽度
      itemHeight: 10, // 图例标记的图形高度
      itemStyle: {
        borderWidth: 0,
      },
      formatter(name: any) {
        for (let i = 0; i < series.length; i++) {
          const item = series[i];
          if (item.name === name) {
            return `{a|${name}}{b|${item.value}}{c|${item.percent}}`;
          }
        }
      },
      textStyle: {
        // 图例的公用文本样式
        color: "#829bb8",
        rich: {
          a: {
            padding: [0, 5, 0, 0],
          },
          b: {
            fontSize: 16,
            padding: [0, 5, 0, 0],
          },
          c: {
            fontSize: 16,
            fontFamily: "DFPZongYiW7",
            color: "#fff",
            padding: [-7, 0, 0, 0],
          },
        },
      },
    },
    series: [
      {
        name: "告警\n分布",
        type: "pie",
        radius: ["45%", "65%"],
        center,
        avoidLabelOverlap: false,
        label: {
          normal: {
            show: true,
            position: "center",
            formatter: function (_) {
              // 设置圆饼图中间文字排版
              return `{sum|${sum}}` + "\n\n" + "{name|告警分布}";
            },
            rich: {
              sum: {
                fontSize: 20,
                fontWeight: "bold",
                fontFamily: "DFPZongYiW7",
                color: "#00ffff",
              },
              name: {
                fontSize: 12,
                color: textColor,
              },
            },
          },
        },
        labelLine: {
          normal: {
            show: false,
          },
        },
        data: series,
      },
    ],
  });
};
defineExpose({
  getDataList,
});
</script>
<template>
  <div ref="todayAlarmDisperseRef" class="chart-box h-full w-full" v-bind="$attrs" @dblclick="dateFilterDialog = true"></div>
  <filter-dialog v-model="dateFilterDialog" v-model:value="dateVal" type="datetime" :value-format="'YYYY-MM-DD'" @confirm="handleConfirm" />
</template>

<style scoped lang="scss">
.input-box {
  position: absolute;
}
</style>
