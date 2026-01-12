<script setup lang="ts">
import type { EpPropMergeType } from "element-plus/es/utils/vue/props/types";
import dayjs from "dayjs";
const props = defineProps({
  value: {
    type: [] as PropType<string | string[]>,
    default: "",
  },
  timeLabel: {
    type: String,
    default: "选择时间",
  },
  type: {
    type: String as PropType<
      EpPropMergeType<StringConstructor, "week" | "month" | "monthrange" | "year" | "date" | "datetime" | "datetimerange" | "daterange", unknown>
    >,
    default: "date",
  },
  valueFormat: {
    type: String,
    default: "YYYY-MM-DD",
  },
  format: {
    type: String,
    default: "YYYY-MM-DD",
  },
  dateTitle: {
    type: String,
    default: "筛选管理",
  },
});
const emits = defineEmits(["update:modelValue", "confirm"]);
const { timeLabel, type, valueFormat, value, dateTitle } = props;
const dateFormRef = ref();
const date = ref<string | string[]>();
onMounted(() => {
  date.value = value || dayjs().format(valueFormat);
});
const beforeClose = (done: any) => {
  handleCancel();
  done();
};
const handleCancel = () => {
  emits("update:modelValue", false);
};
const confirm = () => {
  emits("confirm", date.value);
  handleCancel();
};
const initData = () => {
  if (!value || !value.length) {
    date.value = dayjs().format(valueFormat);
    if (type === "daterange" || type === "datetimerange") {
      date.value = [dayjs().startOf("day").format(valueFormat), dayjs().endOf("day").format(valueFormat)];
    }
  }
};
</script>
<template>
  <el-dialog append-to-body v-bind="$attrs" :before-close="beforeClose" :title="dateTitle" :width="'450px'" @open="initData">
    <el-form ref="dateFormRef" class="form-filter" label-position="top">
      <el-form-item :label="timeLabel">
        <el-date-picker v-model="date" class="!w-full" clearable :type="type" :value-format="valueFormat" :format="format" placeholder="请选择时间" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="confirm">确 定</el-button>
      <el-button @click="handleCancel">取 消</el-button>
    </template>
  </el-dialog>
</template>
<style scoped lang="scss"></style>
