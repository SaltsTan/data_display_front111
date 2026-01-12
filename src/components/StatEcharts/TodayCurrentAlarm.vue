<template>
  <div ref="todayCurrentAlarmRef" v-bind="$attrs" class="today-current-alarm flex flex-center" @dblclick="dialogVisible = true">
    <div class="left today-alarm-info">
      <div class="top alarm-item">
        <img src="@/assets/images/alarm_total/alarm_left_top.png" alt="" />
        <p class="flex flex-center info justify-center">
          <span class="num mx-1">{{ configList?.[0]?.alarmLevelRate }}</span>
          <span class="label">{{ configList?.[0]?.name }}</span>
          <span class="drop mx-1" />
        </p>
      </div>
      <div class="bottom mt alarm-item">
        <img src="@/assets/images/alarm_total/alarm_left_bottom.png" alt="" />
        <p class="flex flex-center info justify-center">
          <span class="num mx-1">{{ configList?.[1]?.alarmLevelRate }}</span>
          <span class="label">{{ configList?.[1]?.name }}</span>
          <span class="drop mx-1" />
        </p>
      </div>
    </div>
    <div class="echarts-box">
      <div ref="todayCurrentAlarmEchartRef" class="echarts" />
    </div>
    <div class="round-container">
      <div class="round-box forward">
        <img src="@/assets/images/alarm_total/alarm_out.png" class="round" alt="" />
      </div>
      <div class="round-box reversal">
        <img src="@/assets/images/alarm_total/alarm_in.png" class="round" alt="" />
      </div>
    </div>
    <div class="right today-alarm-info">
      <div class="top alarm-item">
        <img src="@/assets/images/alarm_total/alarm_right_top.png" alt="" />
        <p class="flex flex-center info justify-center">
          <span class="num mx-1">{{ configList?.[2]?.alarmLevelRate }}</span>
          <span class="label">{{ configList?.[2]?.name }}</span>
          <span class="drop mx-1" />
        </p>
      </div>
      <div class="bottom mt alarm-item">
        <img src="@/assets/images/alarm_total/alarm_right_bottom.png" alt="" />
        <p class="flex-center info j-center">
          <span class="num mx-1">{{ configList?.[3]?.alarmLevelRate }}</span>
          <span class="label">{{ configList?.[3]?.name }}</span>
          <span class="drop mx-1" />
        </p>
      </div>
    </div>
  </div>
  <date-filter-dialog v-model="dialogVisible" type="datetime" :value-format="'YYYY-MM-DD HH:mm:ss'" @confirm="handleConfirm" />
</template>
<script setup lang="ts">
import { alarmCountByLevelApi } from "@/api/alarm";
import { updateEchartsTotalData } from "./useEchartsTotal";
const dialogVisible = ref(false);
const configList = ref<any[]>([
  { value: 1, alarmLevel: "1", alarmLevelRate: "0%", itemStyle: { color: "#1561b7" }, name: "提示" },
  { value: 2, alarmLevel: "2", alarmLevelRate: "0%", itemStyle: { color: "#fff000" }, name: "一般" },
  { value: 3, alarmLevel: "3", alarmLevelRate: "0%", itemStyle: { color: "#ff9000" }, name: "重要" },
  { value: 4, alarmLevel: "4", alarmLevelRate: "0%", itemStyle: { color: "#f10000" }, name: "紧急" },
]);
function handleConfirm(val: string) {
  getDataList(val);
}
import useECharts from "@/hooks/useEcharts";
import { AlarmCountLevelModel } from "@/api/alarm/type";
const todayCurrentAlarmEchartRef = ref();
const props = defineProps({
  title: {
    type: String,
    default: "日告警占比",
  },
  alarmType: {
    type: String,
    default: "",
  },
});
const emits = defineEmits(["update:title"]);
const { changeTitle, getStartAndEndTime } = updateEchartsTotalData(props, emits, getDataList);
const { setOptions } = useECharts(todayCurrentAlarmEchartRef);
function setCharts(alarmList: AlarmCountLevelModel[]) {
  let sum: number = 0;
  configList.value.forEach((item) => {
    let dayAlarmCount = 0; // 告警数量
    alarmList.forEach((it: AlarmCountLevelModel) => {
      if (item.alarmLevel == it.levelKey) {
        dayAlarmCount = it.count;
        item.value = it.count;
      }
    });
    sum += dayAlarmCount;
  });
  configList.value.forEach((item) => {
    item.alarmLevelRate = sum ? ((item.value / sum) * 100).toFixed(2) + "%" : "0";
  });
  setOptions({
    tooltip: {
      trigger: "item",
    },
    title: {
      text: sum || "0",
      subtext: "告警总数",
      x: "center",
      y: "center",
      itemGap: 0,
      textStyle: {
        color: "#00FFFF",
      },
      subtextStyle: {
        color: "#fff",
        fontSize: 12,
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
        data: configList,
      },
    ],
  });
}
function getDataList(val?: string) {
  changeTitle(val);
  const params = getStartAndEndTime(val);
  alarmCountByLevelApi({
    ...params,
  }).then((res) => {
    setCharts(res);
  });
}
onMounted(() => {
  getDataList();
});
defineExpose({
  getDataList,
});
</script>
<style lang="scss" scoped>
.today-current-alarm {
  position: relative;
  justify-content: space-around;
  height: 100%;
  .round-container {
    position: absolute;
    right: 0;
    left: 0;
    width: 30%;
    padding-top: 30%;
    margin: auto;
    pointer-events: none;

    .round-box {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      margin: auto;

      &.reversal {
        animation: reversal 6s linear infinite normal;

        .round {
          width: 85%;
          height: 85%;
        }
      }

      &.forward {
        animation: forward 6s linear infinite normal;
      }

      .round {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 100%;
        margin: auto;
        font-size: 0;
      }
    }
  }
  .echarts-box {
    position: absolute;
    right: 0;
    left: 0;
    z-index: 10;
    width: 25%;
    padding-top: 25%;
    margin: auto;

    .echarts {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      margin: auto;
    }
  }
  .today-alarm-info {
    width: 25%;

    .alarm-item {
      position: relative;
      z-index: 5;

      img {
        width: 100%;
        height: 100%;
        object-fit: scale-down;
      }

      .info {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        gap: 2px;
        margin: auto;
        color: var(--el-color-white);
        white-space: nowrap;
        .mx-1 {
          margin-right: 2px;
          margin-left: 2px;
        }
        .num {
          font-size: 14px;
        }
        span {
          margin-bottom: 4px;
          font-size: 14px;
        }

        .scale {
          margin: 0;
          font-family: initial;
          font-size: 14px;
        }

        .drop {
          display: inline-block;
          flex: none;
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .label {
          font-weight: 700;
          color: #879cb9;
        }
      }
    }

    &.left {
      .info {
        justify-content: flex-end;
        margin-right: 15px;
        .num {
          font-size: 14px;
        }
      }

      .top {
        .drop {
          background: var(--alarm-level-1);
        }
      }

      .bottom {
        .drop {
          background: var(--alarm-level-2);
        }
      }
    }

    &.right {
      .info {
        flex-direction: row-reverse;
        justify-content: flex-end;
        margin-left: 15px;
      }

      .top {
        .drop {
          background: var(--alarm-level-3);
        }
      }

      .bottom {
        .drop {
          background: var(--alarm-level-4);
        }
      }
    }
  }
}
.today-full-screen {
  justify-content: space-between;
  .round-container {
    width: 45%;
    padding-top: 45%;
  }
  .echarts-box {
    width: 35%;
    padding-top: 35%;
  }
}
@keyframes forward {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes reversal {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(-360deg);
  }
}

//大屏下的样式
.large-screen {
  .today-current-alarm {
    justify-content: space-between;
    padding: 0 20px 10px;

    .round-container {
      width: 33%;
      padding-top: 33%;
    }

    .echarts-box {
      width: 28%;
      padding-top: 28%;
    }

    .today-alarm-info {
      width: 35%;
    }
  }
}
</style>
