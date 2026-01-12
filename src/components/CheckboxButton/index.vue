<script setup lang="ts">
defineOptions({
  name: "CheckButton",
});
const emits = defineEmits(["update:modelValue", "data", "change"]);
const props = defineProps({
  /**
   * 设备表单数据
   */
  data: {
    type: Array,
    default: () => [],
  },
  valueKey: {
    type: String,
    default: "id",
  },
  labelKey: {
    type: String,
    default: "name",
  },
  showAll: {
    type: Boolean,
    default: false,
  },
});
const { data } = toRefs(props);
/**
 * 修改选中的值
 * @param item
 */
function changeValue(item: any) {
  item.isSelect = !item.isSelect;
  const value = data.value.filter((item: any) => item.isSelect).map((item: any) => item[props.valueKey]);
  if (value.length === data.value.length) {
    checkAll.value = true;
  }
  emits("update:modelValue", value);
  emits("change", item);
}
const checkAll = ref(false);
function changeAll() {
  checkAll.value = !checkAll.value;
  if (checkAll.value) {
    data.value.forEach((item: any) => {
      item.isSelect = true;
    });
  } else {
    data.value.forEach((item: any) => {
      item.isSelect = false;
    });
  }
  const value = data.value.filter((item: any) => item.isSelect).map((item: any) => item[props.valueKey]);
  emits("update:modelValue", value);
  emits("change");
}
defineExpose({
  changeAll,
});
</script>

<template>
  <div class="checkbox-button">
    <span v-if="showAll" class="checkbox-button-item" :class="{ active: checkAll }" @click="changeAll">全选</span>
    <span v-for="item in data" :key="item[valueKey]" class="checkbox-button-item" :class="{ active: item.isSelect }" @click="changeValue(item)">
      {{ item[labelKey] }}
    </span>
  </div>
</template>

<style scoped lang="scss">
.checkbox-button {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  padding: 10px;
  .checkbox-button-item {
    min-width: 60px;
    padding: 8px 10px;
    margin: 5px !important;
    font-size: 14px;
    line-height: 1;
    color: var(--text-color);
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
    background-position: right top;
    border: 1px solid var(--el-border-color);
    border-radius: 4px;
    transition: all 0.3s;
    &:hover {
      border-color: var(--el-color-primary);
    }
    &.active {
      color: var(--el-color-white);
      background: url("@/assets/icons/active.svg") no-repeat right top;
      border-color: var(--el-color-primary);
    }
  }
}
</style>
