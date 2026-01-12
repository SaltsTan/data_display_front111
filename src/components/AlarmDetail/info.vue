<script lang="ts" setup>
import { AlarmModel } from "@/api/alarm/type";
import { getDictDataList } from "@/utils/dict";
import { getAlarmLevelClass, getAlarmStatusClass } from "@/utils/alarm";
import { VehicleDefenceAlarmViewModel } from "@/components/AlarmDetail/useAlarmDetailHook";
defineProps({
  alarmInfo: {
    type: Object as PropType<AlarmModel>,
    default: () => {},
  },
  vehicleDefenseInfo: {
    type: Object as PropType<VehicleDefenceAlarmViewModel>,
    default: () => {},
  },
  formDisabled: {
    type: Boolean,
    default: true,
  },
  showTitle: {
    type: Boolean,
    default: true,
  },
  isControl: {
    type: Boolean,
    default: false,
  },
});
defineOptions({
  name: "AlarmDetailInfo",
});
const alarmLevelList = getDictDataList("alarm_level"); // 告警级别
const alarmStatusList = getDictDataList("alarm_handle_status"); // 告警状态处理
</script>
<template>
  <h3 v-if="showTitle" class="form-text my-1">告警信息</h3>
  <div class="alarm-info-form flex flex-col text-[14px]">
    <base-info-item label="告警时间" :value="alarmInfo.alarmTime" />
    <base-flex-flow :flow-type="isControl ? 'nowrap' : 'normal'">
      <base-info-item label="告警类型" :value="alarmInfo.alarmType_dictText" :class="{ 'w-[50%]': isControl }" />
      <base-info-item label="告警级别" :class="{ 'w-[50%]': isControl }">
        <base-tag :class="getAlarmLevelClass(alarmInfo.alarmLevel)">
          {{ alarmLevelList.find((ele: any) => ele.value == alarmInfo.alarmLevel)?.label }}
        </base-tag>
      </base-info-item>
    </base-flex-flow>

    <template v-if="alarmInfo.device">
      <base-info-item label="告警位置" :value="alarmInfo.device.location" />
    </template>
    <base-info-item label="告警内容" :value="alarmInfo.alarmContent" />
    <template v-if="alarmInfo.device">
      <base-info-item label="告警设备" :value="alarmInfo.device.name" />
    </template>
    <base-info-item v-if="vehicleDefenseInfo?.carType" label="车辆类型" :value="vehicleDefenseInfo.carTypeLabel" />
    <base-info-item v-if="vehicleDefenseInfo?.carNum" label="车牌号" :value="vehicleDefenseInfo.carNum" />
    <base-info-item label="处理状态">
      <base-tag :class="getAlarmStatusClass(alarmInfo.alarmHandleStatus)">
        {{ alarmStatusList.find((ele: any) => ele.value == alarmInfo.alarmHandleStatus)?.label }}
      </base-tag>
    </base-info-item>
  </div>
</template>
<style scoped lang="scss">
@use "@/styles/alarm";
.alarm-info-form {
  :deep(.el-form-item__label) {
    padding-right: 5px;
  }
  :deep(.el-form-item--default) {
    margin-bottom: 0;
  }
  :deep(.base-info-item) {
    margin-top: 10px;
    .label {
      color: var(--el-text-color-primary);
    }
    .info_value {
      color: var(--el-color-white);
    }
  }
}
</style>
