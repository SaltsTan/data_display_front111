<template>
  <el-tooltip :content="isFullscreen ? '退出全屏' : '全屏'" placement="bottom">
    <div @click="toggle">
      <base-icon color="var(--el-text-color-primary)" :icon="isFullscreen ? 'sys_fullscreen-exit' : 'sys_fullscreen'" />
    </div>
  </el-tooltip>
</template>

<script setup lang="ts">
const { isFullscreen, toggle } = useFullscreen();
</script>

<style lang="scss" scoped></style>
