<script setup lang="ts">
import AlarmTab from "./tab.vue";
import AlarmInfoPanel from "./info.vue";
import AlarmConfirm from "./confirm.vue";
import { AlarmModel } from "@/api/alarm/type";
import PersonDefence from "./person-defence.vue";
import PersonTagList from "./person-tag-list.vue";
import { useAlarmHook } from "./useAlarmDetailHook";
const emits = defineEmits(["update:modelValue", "cancel"]);
const props = defineProps({
  alarmInfo: {
    type: Object as PropType<AlarmModel>,
    default: () => {},
  },
  formDisabled: {
    type: Boolean,
    default: false,
  },
  showMap: {
    type: Boolean,
    default: false,
  },
});
defineOptions({
  name: "AlarmDetailDialog",
});
const { alarmInfo } = toRefs(props);
const { getAlarmInfo, alarmInfo: alarmInfoModel, defenseInfo, isControl, vehicleDefenseInfo } = useAlarmHook();
function handleConfirm(_: boolean) {
  handleAlarmInfo();
}
// 处理告警详情
function handleAlarmInfo() {
  getAlarmInfo(props.alarmInfo.id).then(() => {
    alarmInfo.value = {
      ...alarmInfo.value,
      ...alarmInfoModel.value,
    };
    nextTick(() => {
      if (props.showMap) {
        alarmTabRef.value?.initMap();
      }
    });
  });
}
function beforeClose(done: Function) {
  handleCancel();
  done();
}
const alarmTabRef = ref();
function handleCancel(type = false) {
  emits("cancel", type);
  emits("update:modelValue", false);
}

function handleOpen() {
  handleAlarmInfo();
}
</script>

<template>
  <el-dialog draggable v-bind="$attrs" :title="alarmInfo.device?.location || '告警详情'" :before-close="beforeClose" width="1200px" @open="handleOpen">
    <el-row>
      <el-col :span="isControl ? 11 : 13" class="!flex flex-col">
        <alarm-tab ref="alarmTabRef" v-model:alarm-info="alarmInfo" :show-map="showMap" />
        <person-tag-list v-if="isControl" class="flex-grow-1" :defence-info="defenseInfo" />
      </el-col>
      <el-col :span="isControl ? 9 : 7" class="px-2 border-b-[1px] border-t-[1px] border-r-[1px] border-[var(--el-border-color)]">
        <template v-if="isControl">
          <defence-picture :defence-info="defenseInfo" />
          <el-divider class="!my-[12px]" />
          <h3 class="form-text my-1">布控信息</h3>
          <person-defence :defence-info="defenseInfo" />
          <el-divider class="!my-[12px]" />
        </template>
        <alarm-info-panel :alarm-info="alarmInfo" :vehicle-defense-info="vehicleDefenseInfo" :is-control="isControl" />
      </el-col>
      <el-col :span="4" class="px-2 border-b-[1px] border-t-[1px] border-r-[1px] border-[var(--el-border-color)]">
        <alarm-confirm :alarm-info="alarmInfo" @submit="handleConfirm" />
      </el-col>
    </el-row>
  </el-dialog>
</template>
<style scoped lang="scss">
.alarm-info-form {
  :deep(.el-form-item__label) {
    padding-right: 5px;
  }
  :deep(.el-form-item--default) {
    margin-bottom: 0;
  }
}
.control-border {
  border: 1px solid var(--el-border-color);
  border-top: none;
}
</style>
