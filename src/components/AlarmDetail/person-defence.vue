<!-- 人员布控基本信息-->
<template>
  <div class="alarm-info-form flex flex-col text-[14px]">
    <base-flex-flow :flow-type="'nowrap'">
      <base-info-item label="姓名" :value="defenceInfo.name" class="w-[50%]" />
      <base-info-item label="身份证" :value="defenceInfo.cardId" class="w-[50%]" />
    </base-flex-flow>
    <base-flex-flow :flow-type="'nowrap'">
      <base-info-item label="布控库" :value="defenceInfo.groupName" />
    </base-flex-flow>
  </div>
</template>
<script setup lang="ts">
import { DefenceAlarmViewModel } from "@/components/AlarmDetail/useAlarmDetailHook";
defineProps({
  defenceInfo: {
    type: Object as PropType<DefenceAlarmViewModel>,
    default: () => ({
      name: "",
      cardId: "",
      groupName: "",
    }),
  },
});
</script>
<style lang="scss" scoped>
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
