<!-- 使用方法
<base-info-item label="设备名称" value="新公寓4号楼右前侧" />
<base-info-item label="设备编号">
  <div class="info_value">使用插槽填写内容</div>
</base-info-item>
-->
<script setup lang="ts">
import { PropType } from "vue";

defineOptions({
  name: "BaseInfoItem",
});

const slots = useSlots();

const props = defineProps({
  icon: {
    type: String,
    default: "",
  },
  label: {
    default: "",
  },
  value: {
    type: [String, Number] as PropType<string | number | undefined | null>,
    default: "",
  },
  labelWidth: {
    type: String,
    default: "auto",
  },
  // https://developer.mozilla.org/zh-CN/docs/Web/CSS/text-align-last
  labelAlign: {
    type: String as PropType<"start" | "end" | "left" | "right" | "center" | "justify">,
    default: "start",
  },
  align: {
    type: String,
    default: "flex-start",
  },
});
/**
 * label的样式
 */
const labelStyle = computed<any>(() => {
  return {
    width: props.labelWidth,
    "text-align-last": props.labelAlign,
    "text-align": props.labelAlign,
  };
});
</script>

<template>
  <div class="base-info-item" :style="{ alignItems: align }">
    <div class="info_label">
      <base-icon v-if="icon" class="mr-1" :icon="icon" />
      <span class="label" :style="labelStyle">{{ label }}</span>
    </div>
    <div class="info_value">
      <slot v-if="slots.default" />
      <template v-else>{{ value }}</template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.base-info-item {
  &:last-child {
    margin-bottom: 0;
  }

  display: flex;
  //align-items: flex-start;
  margin-bottom: 10px;

  .info_label {
    display: flex;
    flex-shrink: 0;
    align-items: center;

    .label {
      position: relative;
      flex-shrink: 0;
      margin-right: 4px;
      //width: 100px;
      //text-align: justify;
      //text-align-last: justify;

      &:after {
        position: absolute;
        right: -8px;
        font-weight: bold;
        content: ":";
      }
    }
  }

  :deep(.info_value) {
    margin-left: 10px;
    color: var(--text-color);
    hyphens: auto;
    word-break: break-all;
    overflow-wrap: break-word;
    white-space: normal;
  }
}
</style>
