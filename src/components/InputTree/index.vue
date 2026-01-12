<!--此组件如果在父级元素中无法和父元素宽度保持一致，需要将父元素的改成相对定位才行-->
<script setup lang="ts">
import BaseTree from "@/components/BaseTree/index.vue";

defineOptions({
  name: "InputTree",
  inheritAttrs: false,
});

defineExpose({
  handleClearable, // 把清空方法暴漏出去，调用 inputTreeRef.value.handleClearable() 进行清空
});
const props = defineProps({
  value: {
    type: String,
    default: "",
  },
  treeList: {
    type: Array,
    default: () => [],
  },
  inputLoading: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    default: "请输入关键字",
  },
});
const { value, treeList } = toRefs(props);
const inputRef = ref();
const popoverRef = ref();
const baseTreeRef = ref();
const emits = defineEmits(["handleNodeClick", "getTreeList", "handleCheck"]);

/**
 * 点击树节点
 * @param data
 * @param node
 */
function handleNodeClick(data: any, node: any) {
  emits("handleNodeClick", { data, node });
  popoverRef.value?.hide();
}

/**
 * 点击复选框
 * @param data
 */
function handleCheck(data: any) {
  emits("handleCheck", data);
}

/**
 * 点击了清空按钮
 */
function handleClearable() {
  emits("handleNodeClick", {});
  emits("handleCheck", {});
  baseTreeRef.value?.handleSetCurrentKey(null);
  baseTreeRef.value?.handleSetCheckedKeys([]);
}

/**
 * Popover 打开回调，获取列表数据
 */
function handleShowPopover() {
  emits("getTreeList");
}

const isHovered = ref(false);
</script>
<template>
  <el-input
    ref="inputRef"
    v-model="value"
    class="tree-input"
    clearable
    :placeholder="placeholder"
    readonly
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <template #suffix>
      <base-icon v-if="value && isHovered" class="clear-btn" icon="el-icon-CircleClose" @click.stop="handleClearable" />
    </template>
  </el-input>
  <el-popover ref="popoverRef" trigger="click" :teleported="false" width="100%" :virtual-ref="inputRef" virtual-triggering @show.once="handleShowPopover">
    <base-tree ref="baseTreeRef" v-loading="inputLoading" v-bind="$attrs" :data="treeList" @node-click="handleNodeClick" @check="handleCheck" />
  </el-popover>
</template>
<style scoped lang="scss">
:deep(.el-tree) {
  max-height: 300px;
  overflow: auto;
}

.clear-btn {
  cursor: pointer;

  &:hover {
    color: var(--el-input-clear-hover-color);
  }
}
</style>
