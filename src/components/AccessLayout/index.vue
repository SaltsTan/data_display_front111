<template>
  <el-tabs v-if="type === 0" model-value="record" class="m-[10px]">
    <el-tab-pane :label="titleObj.record" name="record">
      <slot name="record" />
    </el-tab-pane>
    <el-tab-pane :label="titleObj.door" name="door">
      <slot name="door" />
    </el-tab-pane>
  </el-tabs>
  <div v-else class="secution-box">
    <p class="access-record-title text-white">{{ titleObj.record }}</p>
    <div class="secution-inner">
      <slot name="record" />
    </div>
  </div>
</template>
<script lang="ts" setup>
defineProps({
  type: {
    type: Number,
    default: 0,
  },
  titleObj: {
    type: Object,
    default: () => {
      return {
        record: "通行记录",
        door: "开关控制",
      };
    },
  },
});
</script>
<style lang="scss" scoped>
.el-tabs {
  height: calc(100% - 220px - 40px);
}
:deep(.el-tabs__content) {
  overflow-y: auto;
}
.secution-box {
  height: 100%;
  .access-record-title {
    padding: 0 10px;
    font-size: 14px;
    color: #fff;
  }
  .secution-inner {
    height: calc(100% - 30px);
    overflow-y: auto;
  }
}
</style>
