<template>
  <div v-bind="$attrs" class="today-alarm-total h-full flex flex-center justify-between">
    <div class="today-alarm-item mb-2 flex flex-center justify-center">
      <img src="@/assets/images/alarm_total/alarm_total_one.png" alt="" />
      <span class="num one">{{ todayAlarmTotal }}</span>
      <span class="tips">今日报警总数</span>
    </div>
    <div class="today-alarm-item mb-2 flex flex-center justify-center">
      <img src="@/assets/images/alarm_total/alarm_total_four.png" alt="" />
      <span class="num two mb-2">{{ processedCount }}</span>
      <span class="tips">已处理</span>
    </div>
    <div class="today-alarm-item mb-2 flex flex-center justify-center">
      <img src="@/assets/images/alarm_total/alarm_total_five.png" alt="" />
      <span class="num three mb-2">{{ pendingCount }}</span>
      <span class="tips">未处理</span>
    </div>
  </div>
  <!--  <date-filter-dialog v-model="dialogVisible" type="datetime" :value-format="'YYYY-MM-DD HH:mm:ss'" @confirm="handleConfirm" />-->
</template>
<script setup lang="ts">
import dayjs from "dayjs";
import { alarmCurrentTotalApi } from "@/api/alarm";
import { AlarmCurrentTotalModel } from "@/api/alarm/type";
const todayAlarmTotal = ref(0);
const processedCount = ref(0);
const pendingCount = ref(0);
const dialogVisible = ref(false);
const props = defineProps({
  title: {
    type: String,
    default: "日告警占比",
  },
});
const emits = defineEmits(["update:title"]);
function changeTitle(val?: string) {
  const tmpTitle = props.title;
  const currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
  emits("update:title", currVal + tmpTitle.split("日")[1]);
}
// function handleConfirm(val: string) {
//   getDataList(val);
// }

function getDataList(val?: string) {
  dialogVisible.value = false;
  changeTitle(val);
  // TODO 获取数据设置值
  alarmCurrentTotalApi().then((res: AlarmCurrentTotalModel) => {
    processedCount.value = res.processedCount;
    pendingCount.value = res.beingProcessedCount;
    todayAlarmTotal.value = Number(res.processedCount) + Number(res.beingProcessedCount) + Number(res.pendingCount);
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
.today-alarm-total {
  .today-alarm-item {
    position: relative;
    width: 30%;

    img {
      width: 80%;
    }

    .num {
      position: absolute;
      right: 0;
      left: 0;
      font-size: 20px;
      text-align: center;

      &.one {
        color: var(--base-screen-border-color);
      }

      &.two {
        color: var(--base-success-color);
      }

      &.three {
        //color: $orange;
        color: var(--base-danger-color);
      }
    }

    .tips {
      position: absolute;
      bottom: -20px;
      font-size: 12px;
      color: var(--text-color);
      text-align: center;
    }
  }
}
.large-screen {
  .today-alarm-item {
    img {
      width: 100%;
      max-width: 100px;
    }
  }
}
</style>
