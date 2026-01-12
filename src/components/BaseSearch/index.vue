<script setup lang="ts">
import { PropType } from "vue";
import { FormInstance } from "element-plus";
defineOptions({
  name: "BaseSearch",
});

defineProps({
  searchItems: {
    type: Array as PropType<SearchItems>,
    default: () => [],
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  params: {
    type: Object,
    default: () => {},
    required: true,
  },
});

const emits = defineEmits(["search", "reset", "handleSelectChange", "handleRadioChange"]);
const formRef = ref<FormInstance>();

/**
 * 搜索
 */
function handleSearch() {
  emits("search", true);
}

/**
 * 重置 Form 表单
 * @param formEl
 */
function handleReset(formEl: FormInstance | undefined) {
  formEl?.resetFields();
  emits("reset");
}
</script>

<template>
  <el-form ref="formRef" :model="params" label-position="top" class="px-10px pt-10px" @keyup.enter="handleSearch">
    <el-form-item v-for="item in searchItems" v-bind="item" :key="item.prop">
      <slot v-if="item.slot" :name="item.slot" />
      <template v-else-if="item.prop">
        <MyInput v-if="item.component === 'MyInput'" v-bind="item.componentProps" v-model="params[item.prop]" clearable />
        <BaseDict v-else-if="item.component === 'BaseDict'" v-bind="item.componentProps as any" v-model="params[item.prop]" clearable />
        <ElInput v-else-if="item.component === 'ElInput'" v-bind="item.componentProps" v-model="params[item.prop]" clearable />
        <ElSelect
          v-else-if="item.component === 'ElSelect'"
          v-bind="item.componentProps"
          v-model="params[item.prop]"
          clearable
          @change="emits('handleSelectChange', { value: $event, config: item })"
        >
          <ElOption
            v-for="option in item.componentProps?.options || []"
            :key="option[item.componentProps?.props?.value || 'value']"
            :label="option[item.componentProps?.props?.label || 'label']"
            :value="option[item.componentProps?.props?.value || 'value']"
          />
        </ElSelect>
        <ElRadioGroup
          v-else-if="item.component === 'ElRadioGroup'"
          v-model="params[item.prop]"
          v-bind="item.componentProps"
          clearable
          @change="emits('handleRadioChange', { value: $event, config: item.componentProps })"
        >
          <ElRadioButton v-for="option in item?.componentProps?.options" :key="option.value" clearable :label="option.label" :value="option.value" />
        </ElRadioGroup>
        <!--TODO 使用 component 无法在渲染时动态导入组件-->
        <!--<component :is="item.component" v-bind="item.componentProps" v-model="params[item.prop]" />-->
      </template>
    </el-form-item>
  </el-form>
  <div class="btn-group py-4 flex-center">
    <el-button :loading="isLoading" type="primary" @click="handleSearch">查 询</el-button>
    <el-button @click="handleReset(formRef)">重 置</el-button>
  </div>
</template>
