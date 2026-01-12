<!--
字典组件使用方法
<base-label value="2" code="alarm_handle_status" />
-->
<script setup lang="ts">
defineOptions({
  name: "BaseLabel",
});
const props = defineProps({
  code: {
    type: String,
    default: "value",
  },
  labelCode: {
    type: String,
    default: "label",
  },
  value: {
    required: true,
    default: "",
  },
  list: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
});

const { value, list } = toRefs(props);
const dictLabel = computed(() => {
  return list.value?.find((ele) => ele[props.code] == value.value)?.[props.labelCode] ?? "";
});
</script>

<template>
  <base-tag v-bind="$attrs">{{ dictLabel }}</base-tag>
</template>
