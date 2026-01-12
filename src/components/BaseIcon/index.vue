<script setup lang="ts">
defineOptions({
  name: "BaseIcon",
});
const props = defineProps({
  icon: {
    type: String,
    default: "",
  },
  size: {
    type: [String, Number],
    default: "1em",
  },
  color: {
    type: String,
    default: "",
  },
});
const svgIconStyle = computed(() => {
  return {
    color: props.color,
    width: props.size,
    height: props.size,
    backgroundColor: props.color,
  };
});
const isElIcon = computed(() => props.icon?.startsWith("el-icon"));
const iconComponent = computed(() => props.icon?.replace("el-icon-", ""));
</script>

<template>
  <el-icon v-if="isElIcon" :color="color" :size="size">
    <component :is="iconComponent" />
  </el-icon>
  <div v-else :style="svgIconStyle" :class="`i-svg:${icon}`" />
</template>
