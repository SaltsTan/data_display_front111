<script setup lang="ts">
import formRules from "@/components/AlarmDetail/formRules";
import { AlarmModel } from "@/api/alarm/type";
import { alarmCommitApi } from "@/api/alarm";
const emits = defineEmits(["submit"]);
const props = defineProps({
  alarmInfo: {
    type: Object as PropType<AlarmModel>,
    default: () => {},
  },
  isPanel: {
    type: Boolean,
    default: false,
  },
});
defineOptions({
  name: "AlarmDetailConfirm",
});
const { alarmInfo } = toRefs(props);
const alarmFormRef = ref();

/**
 * 处理告警详情中表单提交
 * @param isOption
 */
function submitForm(isOption: boolean) {
  alarmFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      alarmCommitApi({
        alarmId: alarmInfo.value.id,
        desc: alarmInfo.value.alarmHandleDescription,
        resultCode: !isOption ? "1" : "2",
      }).then(() => {
        ElMessage.success("操作成功");
        emits("submit", isOption);
      });
    }
  });
}
</script>
<template>
  <el-form
    ref="alarmFormRef"
    :label-position="isPanel ? 'left' : 'top'"
    label-width="80px"
    :model="alarmInfo"
    :rules="alarmInfo.alarmHandleResult != 0 ? {} : formRules"
  >
    <template v-if="!isPanel">
      <h3 class="form-text my-1">操作记录</h3>
      <el-form-item>
        <el-steps direction="vertical">
          <el-step v-for="item in alarmInfo.processList" :key="item.handleTime" icon="" :title="item.handleTime + '   ' + item.content" />
        </el-steps>
      </el-form-item>
    </template>
    <h3 v-if="!isPanel" class="form-text my-1">
      告警确认
      <base-tag
        tag-type="1"
        class="tag-status"
        size="small"
        effect="dark"
        :type="alarmInfo.alarmHandleResult === 0 ? 'info' : alarmInfo.alarmHandleResult === 1 ? 'warning' : 'danger'"
      >
        {{ alarmInfo.alarmHandleResult === 0 ? "待确认" : alarmInfo.alarmHandleResult === 1 ? "误报" : "真实" }}
      </base-tag>
    </h3>
    <el-form-item :label="isPanel ? '告警确认' : ''" prop="alarmHandleDescription" :class="!isPanel ? '' : 'dialog-confirm-form'">
      <base-tag
        v-if="isPanel"
        tag-type="1"
        class="tag-status items-end"
        size="small"
        effect="dark"
        :type="alarmInfo.alarmHandleResult === 0 ? 'info' : alarmInfo.alarmHandleResult === 1 ? 'warning' : 'danger'"
      >
        {{ alarmInfo.alarmHandleResult === 0 ? "待确认" : alarmInfo.alarmHandleResult === 1 ? "误报" : "真实" }}
      </base-tag>
      <el-input
        v-model="alarmInfo.alarmHandleDescription"
        :autosize="{ minRows: 3 }"
        class="textarea-status"
        :disabled="alarmInfo.alarmHandleStatus === 3"
        clearable
        placeholder="请输入告警处理描述"
        type="textarea"
      />
    </el-form-item>
    <el-form-item v-if="alarmInfo.alarmHandleStatus !== 3">
      <div class="w-full flex-center justify-end flex-col float-end">
        <el-button size="small" class="w-full mx-0 my-1" type="primary" @click="submitForm(false)">误报</el-button>
        <el-button size="small" class="w-full !mx-0 my-1" type="primary" @click="submitForm(true)">确认</el-button>
      </div>
    </el-form-item>
  </el-form>
</template>
<style scoped lang="scss">
.el-tag.tag-status {
  position: relative;
  top: 3px;
  float: right;
}
.dialog-confirm-form {
  :deep(.el-form-item__content) {
    gap: 10px;
  }
  .el-tag.tag-status {
    top: 5px;
    margin-left: auto;
  }
}
:deep(.el-step__title) {
  font-size: 12px;
  color: var(--el-color-white);
}
:deep(.el-step__title.is-process) {
  font-weight: 100;
}
:deep(.el-step__icon) {
  width: 18px;
  height: 18px;
  background: var(--base-color);
}
:deep(.el-step__icon.is-text) {
  border: 1px solid;
}
:deep(.el-step.is-vertical) {
  .el-step__main {
    align-self: center;
  }
}
.el-step.is-vertical {
  :deep(.el-step__line) {
    top: 10px;
    left: 8px;
  }
}
</style>
