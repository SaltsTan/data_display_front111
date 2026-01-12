<template>
  <base-icon v-if="icon" size="18px" :icon="icon" />
  <!-- 菜单标题 -->
  <span v-if="title" class="ml-2">{{ title }}</span>
</template>

<script setup lang="ts">
defineProps({
  icon: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    default: "",
  },
});
</script>

<style lang="scss" scoped>
.hideSidebar {
  .el-sub-menu,
  .el-menu-item {
    .menu_icon {
      margin-left: 20px;
    }
  }
}
</style>
