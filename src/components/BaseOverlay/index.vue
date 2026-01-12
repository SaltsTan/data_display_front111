<!-- 使用方法
<base-overlay ref="popupRef" :data="deviceInfo" @close="popup.setPosition(null)" />
const popupRef = ref();
const popup = ref();
popup.value = new Overlay({ element: popupRef.value.element, autoPan: true });
map.addOverlay(popup.value)
popup.value.setPosition(props.data.deviceCoordinate);
-->
<script setup lang="ts">
import { DeviceFormModel } from "@/api/device/type";
import { PropType } from "vue";
import BaseInfoItem from "@/components/BaseOverlay/BaseInfoItem.vue";

defineOptions({
  name: "BaseOverlay",
});
const emits = defineEmits(["close"]);
defineProps({
  title: {
    type: String,
    default: "设施信息",
  },
  width: {
    type: String,
    default: "400px",
  },
  data: {
    type: Object as PropType<DeviceFormModel>,
    default: () => ({}) as DeviceFormModel,
  },
});
const slots = useSlots();
const popupRef = ref<HTMLElement | null>(null);
defineExpose({
  element: popupRef,
});
</script>

<template>
  <div ref="popupRef" class="base-overlay" :style="{ width }">
    <div class="overlay-title">
      <el-text type="primary" size="large" line-clamp="1">{{ title }}</el-text>
      <el-button title="关闭" icon="CloseBold" class="close-btn" @click="emits('close')" />
    </div>
    <div class="overlay-info">
      <slot v-if="slots.default" />
      <template v-else>
        <base-info-item label="设备名称" :value="data.name" />
        <base-info-item label="安装位置" :value="data.location" />
        <base-info-item label="设备编号" :value="data.id" />
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.base-overlay {
  position: absolute;
  bottom: 20px;
  left: -20px;
  padding: 10px;
  color: var(--el-text-color-primary);
  cursor: default;
  background-color: var(--base-color);
  border-radius: var(--el-border-radius-base);
  border-bottom-left-radius: 0;

  /* 左下角箭头 */
  &:before {
    position: absolute;
    bottom: -20px;
    left: 0;
    content: "";
    border-color: var(--base-color) transparent transparent transparent;
    border-style: solid;
    border-width: 20px 0 0 20px;
  }

  .overlay-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;

    /* 关闭按钮 */
    .close-btn {
      height: inherit;
      padding: 5px;
      color: var(--el-color-white);
      background-color: transparent;
      border: none;

      &:hover {
        color: var(--el-color-primary);
        background-color: var(--base-color-light);
      }
    }
  }
}
</style>
