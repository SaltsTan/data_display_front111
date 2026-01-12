<template>
  <!--告警列表-->
  <div v-if="alarmList.length" class="alarm-list">
    <alarm-item v-for="item in alarmList" :key="item.id" :alarm-info="item" :class="{ active: item.id === alarmInfo.id }" @click="handleAlarmInfo(item)" />
    <pagination
      v-model:current-page="params.pageNo"
      v-model:page-size="params.pageSize"
      layout="total, prev, pager, next"
      :total="alarmTotal"
      :pager-count="4"
      @change="emits('getAlarmList')"
    />
  </div>
  <el-empty v-else />
</template>
<script setup lang="ts">
import AlarmItem from "./AlarmItem.vue";
import { AlarmModel, AlarmQueryParams } from "@/api/alarm/type";
import { PropType } from "vue";
defineProps({
  alarmList: {
    type: [] as PropType<AlarmModel[]>,
    default: () => [],
  },
  params: {
    type: {} as PropType<AlarmQueryParams>,
    default: () => {},
  },
  alarmTotal: {
    type: Number,
    default: 0,
  },
  alarmInfo: {
    type: {} as PropType<AlarmModel>,
    default: () => {},
  },
});
const emits = defineEmits(["getAlarmList", "handleAlarmInfo"]);
function handleAlarmInfo(alarm: AlarmModel) {
  emits("handleAlarmInfo", alarm);
}
</script>
<style lang="scss" scoped>
.pagination {
  justify-content: center !important;
}
</style>
