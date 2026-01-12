<!--
使用方法
<base-button>按钮</base-button>
-->
<script setup lang="ts">
import { ComponentInstance } from "vue";
import { ElButton } from "element-plus";
defineOptions({
  name: "BaseButton",
});

const vm = getCurrentInstance();

function changeRef(exposed: any) {
  if (vm) {
    vm.exposed = exposed;
  }
}

defineExpose({} as ComponentInstance<typeof ElButton>);

const defaultProps = {
  text: true,
  type: "primary",
};
</script>

<template>
  <component :is="h(ElButton, { ...defaultProps, ...$attrs, ref: changeRef }, $slots)" />
</template>

<style scoped lang="scss">
.el-button {
  height: initial !important;

  &:hover {
    background: var(--base-color-light) !important;
  }

  &:not(.is-disabled) {
    &:hover {
      color: var(--el-color-primary-dark-2);
      background-color: transparent;
    }
  }
}
</style>
