<script setup lang="ts">
import { getDictLabel } from "@/utils/dict";
import { alarmStatusTxt } from "@/utils";
import dayjs from "dayjs";
defineOptions({
  name: "AlarmItem",
});
defineProps({
  alarmInfo: {
    type: Object,
    required: true,
    default: () => {},
  },
});
</script>

<template>
  <div class="alarm-item">
    <div class="alarm-info-detail">
      <span>【{{ alarmInfo.alarmType_dictText }}】{{ alarmInfo.alarmContent }}</span>
      <base-tag tag-type="1" :class="['ml-10px', 'el-tag-' + (alarmInfo.alarmLevel || 1)]" :color="`var(--alarm-level-${alarmInfo.alarmLevel || 1})`">
        {{ getDictLabel("alarm_level", alarmInfo.alarmLevel) }}
      </base-tag>
    </div>
    <div class="alarm-info-detail alarm-gray my-1">
      <span>时间：{{ dayjs(alarmInfo.alarmTime).format("YYYY-MM-DD HH:mm:ss") }}</span>
      <span class="status ml-10px" :style="`color: var(--alarm-status-${alarmInfo.alarmHandleStatus})`">
        {{ alarmInfo.alarmHandleStatus_dictText || alarmStatusTxt(alarmInfo.alarmHandleStatus) }}
      </span>
    </div>
    <div class="alarm-info-detail alarm-gray">位置：{{ alarmInfo.device && (alarmInfo.device.location || alarmInfo.device.name) }}</div>
  </div>
</template>

<style scoped lang="scss">
.active {
  .alarm-gray {
    color: #829bb8 !important;
  }
}
.alarm-item {
  padding: 10px;
  cursor: pointer;
  background: #1c2a40;
  border-bottom: 1px solid #132135;
  transition: all 0.3s;
  &:hover,
  &.active {
    background: #394962;
  }
  .alarm-info-detail {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    font-size: 14px;
    color: var(--text-color);
    &.alarm-gray {
      color: rgba(130, 155, 184, 0.5);
    }
    .el-tag {
      --el-tag-text-color: var(--el-color-white);
      border: none;
    }
    .el-tag-2 {
      --el-tag-text-color: var(--text-color-dark);
    }
    .status {
      white-space: nowrap;
    }
  }
}
</style>
