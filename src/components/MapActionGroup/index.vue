<script setup lang="ts">
defineOptions({
  name: "MapActionGroup",
});
const emits = defineEmits(["change"]);
defineProps({
  /**
   * 全屏状态
   */
  fullscreenStatus: {
    type: Boolean,
    default: false,
  },
  /**
   * 是否显示定位按钮
   */
  isCenter: {
    type: Boolean,
    default: true,
  },
  /**
   * 是否显示全屏按钮
   */
  isFullscreen: {
    type: Boolean,
    default: true,
  },
  /**
   * 是否显示放大按钮
   */
  isZoomIn: {
    type: Boolean,
    default: true,
  },
  /**
   * 是否显示缩小按钮
   */
  isZoomOut: {
    type: Boolean,
    default: true,
  },
});
</script>

<template>
  <div class="map-action-group">
    <div class="action">
      <slot />
      <!--      <base-button v-if="isCenter" @click="emits('change', 'center')">-->
      <!--        <base-icon class="mr-1" icon="gis_center" />-->
      <!--        区域定位-->
      <!--      </base-button>-->
      <base-button v-if="isFullscreen" @click="emits('change', 'fullscreen')">
        <base-icon class="mr-1" :icon="fullscreenStatus ? 'sys_fullscreen-exit' : 'sys_fullscreen'" />
        {{ fullscreenStatus ? "退出全屏" : "全 屏" }}
      </base-button>
      <base-button v-if="isZoomIn" @click="emits('change', 'zoomIn')">
        <base-icon class="mr-1" icon="gis_zoom_out" />
        放大
      </base-button>
      <base-button v-if="isZoomOut" @click="emits('change', 'zoomOut')">
        <base-icon class="mr-1" icon="gis_zoom_in" />
        缩小
      </base-button>
    </div>
  </div>
</template>

<style lang="scss">
/* 地图右上角操作区域 */
.map-action-group {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 10;
  min-width: 420px;

  .action {
    position: relative;
    display: flex;
    align-items: center;
    padding: 5px;
    background: var(--base-color-dark);
    border-radius: var(--el-border-radius-base);
    /* 筛选面板 */
    .action-panel {
      position: absolute;
      top: calc(100% + 10px);
      left: 0;
      width: 100%;
      overflow: auto;
      cursor: default;
      background: var(--base-color-dark);
      border-radius: var(--el-border-radius-base);
      transition: all 0.3s;
    }

    /* 选中时箭头向上并高亮显示 */
    .active {
      .down {
        transform: rotate(-180deg);
      }
    }

    /* 右侧箭头 */
    .down {
      margin-left: 0.25rem;
      font-size: 10px;
      vertical-align: baseline;
      transition: all 0.3s;
      will-change: transform;
    }
  }
}
</style>
