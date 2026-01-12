<template>
  <div ref="popupRef" class="map-tool-tip">
    <span>{{ content }}</span>
  </div>
</template>
<script setup lang="ts">
defineProps({
  content: {
    type: String,
    default: "这是悬浮提示内容！",
  },
});
const popupRef = ref<HTMLElement | null>(null);
defineExpose({
  element: popupRef,
});
</script>
<style lang="scss" scoped>
.map-tool-tip {
  position: absolute;
  bottom: 20px;
  left: -20px;
  width: 200px;
  padding: 10px;
  color: var(--el-text-color-primary);
  word-break: break-all;
  white-space: wrap;
  cursor: default;
  background-color: var(--base-color);
  border-radius: var(--el-border-radius-base);
  border-bottom-left-radius: 0;
  &:before {
    position: absolute;
    bottom: -20px;
    left: 0;
    content: "";
    border-color: var(--base-color) transparent transparent transparent;
    border-style: solid;
    border-width: 20px 0 0 20px;
  }
}
</style>
