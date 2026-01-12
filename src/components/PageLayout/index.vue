<script setup>
defineOptions({
  name: "PageLayout",
});
defineProps({
  showLeft: {
    // 是否显示左侧边栏
    type: Boolean,
    default: true,
  },
  leftWidth: {
    // 左侧边栏宽度
    type: String,
    default: "300px",
  },
  showPageTitle: {
    type: Boolean,
    default: true,
  },
  pageTitle: {
    type: String,
    default: "筛选面板",
  },
  showRight: {
    // 是否显示右侧边栏
    type: Boolean,
    default: false,
  },
  rightWidth: {
    // 右侧边栏宽度
    type: String,
    default: "210px",
  },
  showPanel: {
    // 是否显示右侧面板
    type: Boolean,
    default: false,
  },
  leftPanelWidth: {
    type: String,
    default: "300px",
  },
  panelWidth: {
    // 右侧侧滑宽度
    type: String,
    default: "300px",
  },
  targetPanel: {
    // 是否显示右侧面板
    type: Boolean,
    default: false,
  },

  showLeftPanel: {
    type: Boolean,
    default: false,
  },
  targetLeftPanel: {
    type: Boolean,
    default: false,
  },
});
defineEmits(["update:targetPanel", "update:targetLeftPanel"]);
const slots = useSlots();
</script>

<template>
  <div class="page-layout relative">
    <!--左侧筛选-->
    <div v-if="showLeft" class="page-layout-left relative" :style="{ width: leftWidth }">
      <el-scrollbar>
        <slot v-if="slots['page-title']" name="page-title" :title="pageTitle" />
        <div v-else-if="showPageTitle" class="page-left-title">
          {{ pageTitle }}
        </div>
        <slot name="left" />
      </el-scrollbar>
    </div>
    <!--中间内容-->
    <div class="page-layout-main relative p-10px overflow-x-hidden overflow-y-auto">
      <slot />
    </div>
    <!--右侧列表-->
    <div v-if="showRight" class="page-layout-right relative" :style="{ width: rightWidth }">
      <el-scrollbar>
        <slot name="right" />
      </el-scrollbar>
    </div>

    <!--TODO 左右面板待优化-->
    <!--右侧面板-->
    <div v-if="showPanel" class="right-panel absolute" :style="{ width: panelWidth, transform: `translateX(${targetPanel ? '0' : panelWidth})` }">
      <el-button
        class="toggle-btn toggle-right-btn"
        :icon="targetPanel ? 'DArrowRight' : 'DArrowLeft'"
        type="primary"
        @click="$emit('update:targetPanel', !targetPanel)"
      />
      <el-scrollbar>
        <slot name="right-panel" />
      </el-scrollbar>
    </div>
    <!--左侧面板-->
    <div
      v-if="showLeftPanel"
      class="left-panel relative"
      :style="{ width: leftPanelWidth, transform: `translateX(${targetLeftPanel ? '0' : '-' + leftPanelWidth})` }"
    >
      <el-button
        class="toggle-btn toggle-left-btn"
        :icon="targetLeftPanel ? 'DArrowLeft' : 'DArrowRight'"
        type="primary"
        @click="$emit('update:targetLeftPanel', !targetLeftPanel)"
      />
      <el-scrollbar>
        <slot name="left-panel" />
      </el-scrollbar>
    </div>
  </div>
</template>

<style scoped lang="scss">
.page-layout {
  display: flex;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  :deep(.select-group) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;

    .el-select,
    .el-cascader {
      min-width: 110px;
      max-width: 150px;

      .el-select__wrapper,
      .el-input__wrapper {
        background: transparent;
        box-shadow: none;
      }
    }
  }

  :deep(.page-layout-left) {
    .page-left-title {
      display: flex;
      align-items: center;
      padding: 1rem;
      color: var(--el-text-color-primary);
    }
  }

  // 左右边栏
  .page-layout-left,
  .page-layout-right {
    overflow: auto;
    background: var(--base-color);

    :deep(.btn-group) {
      position: sticky;
      bottom: 0;
      z-index: 2000;
      background: var(--base-color);
    }
  }

  // 中间内容
  .page-layout-main {
    flex: 1;
    padding: 10px;
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--base-color-dark);

    :deep(.btn-action) {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
    }
  }

  .left-panel {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 999;
    background: var(--base-color);
    border-left: 1px solid var(--base-color);
    transition: all 0.3s;
    // 面板按钮
    .toggle-btn {
      position: absolute;
      top: 50%;
      right: -30px;
      width: 20px !important;
      height: 30px !important;
      padding: 0;
      font-size: 10px;
      background-color: #1c2a40;
      border: none;
      // width: 30px;
      // height: 50px;
      transform: translateY(-50%);
    }

    .toggle-left-btn {
      border-radius: 0 15px 15px 0;
    }
  }

  // 右侧面板
  .right-panel {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
    background: var(--base-color);
    border-left: 1px solid var(--base-color);
    transition: all 0.3s;
    // 面板按钮
    .toggle-btn {
      position: absolute;
      top: 50%;
      left: -30px;
      width: 20px !important;
      height: 30px !important;
      padding: 0;
      font-size: 10px;
      background-color: #1c2a40;
      border: none;
      border-radius: 15px 0 0 15px;
      transform: translateY(-50%);
    }
  }
}

.toggle-left-btn {
  right: -20px !important;
}

.toggle-right-btn {
  left: -20px !important;
}
</style>
