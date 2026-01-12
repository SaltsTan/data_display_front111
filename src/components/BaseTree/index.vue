<script setup lang="ts">
import { TreeInstance } from "element-plus";

defineOptions({
  name: "BaseTree",
});
const treeRef = ref<TreeInstance>();

defineExpose({
  handleSetCurrentKey,
  handleSetCheckedKeys,
  treeRef,
});

const emits = defineEmits(["node-click", "check-change", "check"]);

const prop = defineProps({
  props: {
    default: () => ({ children: "children", label: "orgName" }),
  },
  treeHeight: {
    type: String,
    default: "auto",
  },
});

const filterText = ref();

watchEffect(
  () => {
    treeRef.value?.filter(filterText.value);
  },
  {
    flush: "post", // watchEffect会在DOM挂载或者更新之前就会触发，此属性控制在DOM元素更新后运行
  }
);

/**
 * 组织树筛选方法
 * @param value
 * @param data
 */
function filterNodeMethod(value: string, data: any) {
  if (!value) return true;
  return data[prop.props.label].includes(value);
}

/**
 * 点击复选框
 * @param data
 */
function handleCheckChange(data: any) {
  const node = treeRef.value?.getCheckedNodes();
  const keys = treeRef.value?.getCheckedKeys();
  emits("check-change", { data, node, keys });
}

/**
 * 设置当前选中节点
 * @param key
 */
function handleSetCurrentKey(key: any) {
  treeRef.value?.setCurrentKey(key);
}

/**
 * 设置目前选中的节点
 * @param keys
 */
function handleSetCheckedKeys(keys: (string | number)[]) {
  treeRef.value?.setCheckedKeys(keys);
}
/**
 * 点击节点复选框之后触发
 * @param data
 * @param currentData
 */
function handleCheck(data: any, currentData: any) {
  emits("check", { data, currentData });
}
</script>

<template>
  <div class="base_tree">
    <div class="flex-center">
      <el-input v-model="filterText" placeholder="请输入关键字" clearable class="mb-10px" />
      <slot name="inputBtn" />
    </div>
    <el-tree
      ref="treeRef"
      v-bind="$attrs"
      class="tree"
      :style="{ height: treeHeight }"
      check-strictly
      :expand-on-click-node="false"
      highlight-current
      node-key="id"
      :props="props"
      :filter-node-method="filterNodeMethod"
      @node-click="emits('node-click', $event)"
      @check="handleCheck"
      @check-change="handleCheckChange"
    >
      <template #empty>
        <empty />
      </template>
    </el-tree>
  </div>
</template>

<style lang="scss" scoped>
.tree {
  overflow: auto;
}
</style>
