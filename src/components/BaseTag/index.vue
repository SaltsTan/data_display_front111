<!--
标签组件
<base-tag :type="row.online == 1 ? 'success' : 'danger'" label="标签文本"/>
-->
<script setup lang="ts">
defineOptions({
  name: "BaseTag",
});
defineProps({
  tagType: {
    type: String as PropType<"1" | "2">,
    default: "2", // 1=el-tag、2=自定义tag
  },
  label: {
    type: String,
    default: "",
  },
});
const slots = useSlots();
</script>

<template>
  <el-tag v-if="tagType === '1'" v-bind="$attrs">
    <slot v-if="slots.default" />
    <template v-else>{{ label }}</template>
  </el-tag>
  <div v-else class="common-tag" :class="$attrs.type" v-bind="$attrs">
    <slot v-if="slots.default" />
    <label v-else>{{ label }}</label>
  </div>
</template>

<style scoped lang="scss">
.common-tag {
  font-size: 14px;
  font-weight: normal;

  + .common-tag {
    margin-left: 12px;
  }
}

.common-tag.success {
  color: var(--base-success-color);
}

.common-tag.warning {
  color: var(--base-warning-color);
}

.common-tag.danger {
  color: var(--base-danger-color);
}

.common-tag.info {
  color: var(--base-info-color);
}
</style>
