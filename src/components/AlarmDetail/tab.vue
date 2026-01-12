<template>
  <el-tabs v-model="activeName" type="border-card" class="alarm-tab" @tab-change="changeTab">
    <el-tab-pane v-if="showMap" label="告警地图" name="map" style="height: var(--alarm-dialog-height)">
      <div ref="mapRef" class="super-map-box map-container" />
    </el-tab-pane>
    <el-tab-pane label="告警图片" name="picture" style="height: var(--alarm-dialog-height)">
      <div class="player-box">
        <el-image class="image" fit="cover" :preview-src-list="[alarmInfo.alarmPicture]" :src="alarmInfo.alarmPicture" style="width: 100%" />
      </div>
    </el-tab-pane>
    <el-tab-pane label="实时视频" name="real" style="height: var(--alarm-dialog-height)">
      <video-player ref="videoPlayer" class="player" />
      <div class="pan-tilt">
        <div id="panTilt" />
      </div>
    </el-tab-pane>
    <el-tab-pane label="告警录像" name="record" style="height: var(--alarm-dialog-height)">
      <video-player ref="videoBackPlayer" type="record" class="player" />
    </el-tab-pane>
  </el-tabs>
  <alarm-overlay ref="alarmOverlayRef" />
</template>
<script setup lang="ts">
import { Map } from "ol";
import { cloneDeep } from "lodash-es";
import { domainInfoApi } from "@/api/domain";
import { TabPaneName } from "element-plus";
import { AlarmModel } from "@/api/alarm/type";
import { DomainDeviceList } from "@/api/domain/type";
import { getConfigByUrl, initMapClient, initMapClientInside } from "@/utils/open-layers";
import { useVideo, useVideoBack } from "@/components/VideoPlayer/useVideoPlayer";
const props = defineProps({
  alarmInfo: {
    type: Object as PropType<AlarmModel>,
    default: () => {},
  },
  showMap: {
    type: Boolean,
    default: true,
  },
});
defineOptions({
  name: "AlarmDetailTab",
});
const { alarmInfo } = toRefs(props);
const isOutside = computed(() => {
  return alarmInfo.value?.device?.inOrOutside + "" === "1";
});
const activeName = ref<string>("map");
const mapRef = ref();
let mapClient: Map | null = null;
const alarmOverlayRef = ref();
async function initMap() {
  removeMap();
  if (isOutside.value) {
    mapClient = initMapClient({
      map: mapRef.value,
    });
    afterInitMap();
  } else {
    if (alarmInfo.value?.device?.domainId) {
      const domainId = alarmInfo.value?.device?.domainId;
      const res: DomainDeviceList = await domainInfoApi(domainId);
      if (res?.domain) {
        const { mapServiceUrl, mapCenterPoint } = res.domain;
        if (!mapServiceUrl || !mapCenterPoint) {
          return removeMap();
        }
        const mapConfig = getConfigByUrl(mapServiceUrl);
        if (!mapConfig.name || !mapConfig.range) {
          return removeMap(); // 无效配置直接移除地图
        }
        const center = JSON.parse(mapCenterPoint).map((ele: any) => Number(ele));
        // 等待地图实例完全初始化
        mapClient = initMapClientInside({
          map: mapRef.value,
          title: mapConfig.name,
          mapCenter: center,
          range: mapConfig.range,
          zoom: mapConfig.insideZoom || undefined,
        });
        afterInitMap();
      }
    }
  }
}
function afterInitMap() {
  alarmInfo.value.coordinate = ((alarmInfo.value.coordinate || alarmInfo.value.device?.deviceCoordinate) ?? "") as string | string[];
  createAlarmOverlay(cloneDeep([toRaw(alarmInfo.value)]));
}
function createAlarmOverlay(overlayList: AlarmModel[]) {
  nextTick(() => {
    alarmOverlayRef.value?.addOverlay(mapClient, cloneDeep(overlayList));
  });
}
function removeMap() {
  window.onresize = null;
  window.ontransitionend = null;
  mapClient?.setTarget("");
  mapClient = null;
}
const { initVideo } = useVideo("videoPlayer");
function changeTab(data: TabPaneName) {
  if (data === "map") {
    nextTick(() => {
      initMap();
    });
  } else if (data === "real") {
    initVideo(props.alarmInfo.device);
  } else if (data === "record") {
    const { initBackVideo } = useVideoBack("videoBackPlayer");
    initBackVideo({
      startTime: "",
      endTime: "",
      channelCode: "",
    });
  }
}

onMounted(() => {
  if (!props.showMap) {
    activeName.value = "picture";
  }
});
defineExpose({
  initMap,
});
</script>
<style scoped lang="scss">
.el-tabs--border-card {
  --el-text-color-secondary: var(--el-text-color-primary);
  background: transparent;
  :deep(.el-tabs__header) {
    color: var(--el-color-white);
    background-color: transparent;
    border-bottom: 1px solid var(--base-color-dark);
    .el-tabs__item.is-active {
      background-color: #1c2a40;
    }
  }
  :deep(.el-tabs__content) {
    height: 100%;
    padding: 0;
  }
}
.alarm-tab {
  .super-map-box {
    height: var(--alarm-dialog-height);
  }
}
.player-box {
  position: relative;
  width: 100%;
  height: var(--alarm-dialog-height);
  .image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .video-play-btn {
    position: absolute;
    bottom: 20px;
    left: 20px;
    z-index: 10;
    padding: 10px;
    font-size: 24px;
    border: 1px solid;
    border-radius: 50%;
  }

  .player {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
