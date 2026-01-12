<script setup lang="ts">
import { PropType } from "vue";
import { QueryTypeEnum } from "@/components/MyInput/types";

const emits = defineEmits(["update:modelValue"]);
defineOptions({
  name: "MyInput",
});

const props = defineProps({
  /**
   * 查询类型
   */
  queryType: {
    type: String as PropType<QueryTypeEnum>,
    default: "like",
  },
  /**
   * 绑定的值
   */
  modelValue: {
    type: [String, Object] as PropType<string | null | undefined>,
    default: undefined,
  },
});
const inputValue = ref(""); // 绑定的值

watch(
  () => props.modelValue,
  () => {
    initInputValue();
  },
  { immediate: true }
);
watch(
  () => props.queryType,
  () => {
    changeInputValue(props.modelValue);
  },
  { immediate: true }
);

/**
 * 初始化筛选框的值
 */
function initInputValue() {
  if (props?.modelValue) {
    let text = props?.modelValue;
    switch (props.queryType) {
      case QueryTypeEnum.QUERY_LIKE:
        if (text.indexOf("*") !== -1) {
          text = text.substring(1, text.length - 1);
        }
        break;
      case QueryTypeEnum.QUERY_NE:
        text = text.substring(1);
        break;
      case QueryTypeEnum.QUERY_GE:
        text = text.substring(2);
        break;
      case QueryTypeEnum.QUERY_LE:
        text = text.substring(2);
        break;
      default:
    }
    inputValue.value = text;
  } else {
    inputValue.value = "";
  }
}

/**
 * 监听输入事件
 * @param event
 */
function changeInputValue(event: any) {
  inputValue.value = event;
  if (event) {
    switch (props.queryType) {
      case QueryTypeEnum.QUERY_LIKE:
        emits("update:modelValue", `*${inputValue.value}*`);
        break;
      case QueryTypeEnum.QUERY_NE:
        emits("update:modelValue", `!${inputValue.value}`);
        break;
      case QueryTypeEnum.QUERY_GE:
        emits("update:modelValue", `>=${inputValue.value}`);
        break;
      case QueryTypeEnum.QUERY_LE:
        emits("update:modelValue", `<=${inputValue.value}`);
        break;
      case QueryTypeEnum.QUERY_EQ:
        emits("update:modelValue", `${inputValue.value}`);
        break;
      default:
    }
  } else {
    emits("update:modelValue", null);
  }
}
</script>

<template>
  <el-input v-bind="$attrs" :model-value="inputValue" @input="changeInputValue" />
</template>
