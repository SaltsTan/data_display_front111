<!--
字典组件使用方法
<base-dict v-model="alarmStatus" type="select" code="alarm_handle_status" />
-->
<template>
  <el-select v-if="type === 'select'" filterable :model-value="value" v-bind="$attrs" @change="handleChange">
    <el-option v-for="option in dictList" :key="option.value" v-bind="option" />
  </el-select>

  <el-radio-group v-else-if="type === 'radio'" :model-value="value" v-bind="$attrs" @change="handleChange">
    <el-radio v-for="option in dictList" :key="option.value" v-bind="option" />
  </el-radio-group>

  <el-checkbox-group v-else-if="type === 'checkbox'" :model-value="value" v-bind="$attrs" @change="handleChange">
    <el-checkbox v-for="option in dictList" :key="option.value" v-bind="option" />
  </el-checkbox-group>

  <el-radio-group v-else-if="type === 'radio-button'" :model-value="value" v-bind="$attrs" @change="handleChange">
    <el-radio-button v-for="option in dictList" :key="option.value" v-bind="option" />
  </el-radio-group>
</template>

<script setup lang="ts">
import { getDictDataList } from "@/utils/dict";

defineOptions({
  name: "BaseDict",
});
/**
 * 其它参数文档
 * type 为 select：https://element-plus.org/zh-CN/component/select.html
 * type 为 radio：https://element-plus.org/zh-CN/component/radio.html
 * type 为 checkbox：https://element-plus.org/zh-CN/component/checkbox.html
 * type 为 radio-button：https://element-plus.org/zh-CN/component/radio.html
 * */
const props = defineProps({
  /**
   * 字典编码
   */
  code: {
    type: String,
    required: true,
  },
  modelValue: {
    type: [String, Number, Array],
    required: false,
  },
  /**
   * 组件类型
   */
  type: {
    type: String as PropType<"select" | "radio" | "checkbox" | "radio-button">,
    default: "select",
    validator: (value: string) => ["select", "radio", "checkbox", "radio-button"].includes(value),
  },
});

const emits = defineEmits(["update:modelValue", "change"]);
const dictList = getDictDataList(props.code); // 字典数据

/**
 * 相当于
 * dictData.value = "foo";
 * emits("update:modelValue", "foo");
 */
const dictData = useVModel(props, "modelValue", emits);

const value = computed<any>(() => {
  if (Array.isArray(dictData.value)) {
    return dictData.value.map((item) => String(item));
  } else if (typeof dictData.value === "number") {
    return String(dictData.value);
  } else {
    return dictData.value;
  }
});

/**
 * 绑定值
 * @param val
 */
function handleChange(val: any) {
  dictData.value = val;
  emits("change", val);
}
</script>
