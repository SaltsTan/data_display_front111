<template>
  <div ref="vehicleEchartsRef" class="w-full h-full" @dblclick="dateFilterDialog = true" />
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" @confirm="handleConfirm" />
</template>
<script lang="ts" setup>
import useECharts from "@/hooks/useEcharts";
import DateFilter from "@/components/DateFilterDialog/index.vue";
import { alarmCountByLevelApi } from "@/api/alarm";
import dayjs from "dayjs";
import { AlarmCountLevelModel } from "@/api/alarm/type";
import { textColor } from "@/utils/echartsConfig";
const props = defineProps({
  alarmType: {
    type: String,
    default: "",
  },
  isUseInAlarm: {
    type: Boolean,
    default: true,
  },
  title: {
    type: String,
    default: "日告警统计",
  },
});
const emits = defineEmits(["update:title"]);
const vehicleEchartsRef = ref();
const dateFilterDialog = ref(false);
const dateVal = ref("");
const { setOptions } = useECharts(vehicleEchartsRef);
function changeTitle(val?: string) {
  const title = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
  emits("update:title", currVal + title.split("日")[1]);
}
const dealWithData = (res: AlarmCountLevelModel[], total: number) => {
  if (res.length) {
    const legendList = res.map((ele: AlarmCountLevelModel) => {
      return {
        code: ele.levelKey,
        name: ele.levelName,
        percent: total ? ((Number(ele.count) / total) * 100).toFixed(2) + "%" : "0%",
        value: Number(ele.count),
      };
    });
    changeData(legendList, total);
  }
};
const getDataList = (val?: string) => {
  const data = {
    startTime: val ? dayjs(val).startOf("day").format("YYYY-MM-DD HH:mm:ss") : dayjs().format("YYYY-MM-DD 00:00:00"),
    endTime: val ? dayjs(val).endOf("day").format("YYYY-MM-DD HH:mm:ss") : dayjs().format("YYYY-MM-DD 23:59:59"),
    alarmType: props.alarmType,
  };
  changeTitle(dateVal.value as string);
  alarmCountByLevelApi(data).then((res: AlarmCountLevelModel[]) => {
    let total = 0;
    res.forEach((ele: AlarmCountLevelModel) => {
      total += Number(ele.count);
    });
    dealWithData(res, total);
  });
};
const changeData = (series: any, sum = 0) => {
  const center = !props.isUseInAlarm ? ["50%", "50%"] : ["35%", "50%"];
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
      show: props.isUseInAlarm,
      orient: "vertical", // 图例列表的布局朝向
      right: "15%",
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
            return `{a|${name}}{c|${item.percent}}`;
          }
        }
      },
      textStyle: {
        // 图例的公用文本样式
        color: "#829bb8",
        rich: {
          a: {
            padding: [0, 10, 0, 0],
          },
          c: {
            fontSize: 16,
            fontFamily: "DFPZongYiW7",
            color: "#fff",
          },
        },
      },
    },
    series: [
      {
        name: "告警总数",
        type: "pie",
        radius: ["60%", "80%"],
        center: center,
        avoidLabelOverlap: false,
        percentPrecision: 2, //  饼图百分比数值的精度
        label: {
          normal: {
            show: true,
            position: "center",
            formatter: function (_) {
              // 设置圆饼图中间文字排版
              return `{sum|${sum}}` + "\n\n" + "{name|告警总数}";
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
        data: series,
      },
    ],
  });
};
onMounted(() => {
  getDataList();
});
function handleConfirm(val: string) {
  dateVal.value = val;
  getDataList(val);
}
</script>
