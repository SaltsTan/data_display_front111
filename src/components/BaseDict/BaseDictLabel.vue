<!--
字典组件使用方法
<base-dict-label value="2" code="alarm_handle_status" />
-->
<script setup lang="ts">
import { getDictLabel } from "@/utils/dict";

defineOptions({
  name: "BaseDictLabel",
});
const props = defineProps({
  code: {
    type: String,
    required: true,
  },
  value: {
    required: true,
    default: "",
  },
  labelPrefix: {
    type: String,
    default: "",
  },
  labelSuffix: {
    type: String,
    default: "",
  },
});

const dictLabel = computed(() => {
  try {
    return getDictLabel(props.code, props.value) || "";
  } catch {
    return "";
  }
});
</script>

<template>
  <base-tag v-bind="$attrs">{{ labelPrefix }}{{ dictLabel }}{{ labelSuffix }}</base-tag>
</template>
