<script setup lang="ts">
import { cloneDeep } from "lodash-es";
import { unByKey } from "ol/Observable";
import { getDeviceIcon } from "@/utils";
import { useVModel } from "@vueuse/core";
import { domainInfoApi } from "@/api/domain";
import { DomainDeviceList } from "@/api/domain/type";
import { DeviceFormModel } from "@/api/device/type";
import MapToolTip from "@/components/MapToolTip/index.vue";
import {
  clearFeature,
  createdLine,
  createdPoint,
  createLayer,
  createOverlay,
  getConfigByUrl,
  handleFeatureHover,
  initMapClient,
  initMapClientInside,
  setCenter,
} from "@/utils/open-layers";
const emits = defineEmits(["update:modelValue", "confirm", "update:position"]);
const props = defineProps({
  deviceId: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    default: "",
  },
  domainId: {
    type: String,
    default: "",
  },
  position: {
    type: Array<any>,
    default: [],
  },
  inOrOutside: {
    type: [String, Number],
    default: "1",
  },
  drawType: {
    type: [String, Number],
    default: "1",
  },
});
let mapClient: any = null;
let clickEventKey: any = null;
const mapBoxRef = ref();
const deviceList = ref<any>();
const linePoints = ref<any[]>([]);
const pointIcon = ref(new URL("@/assets/images/point-green.png", import.meta.url).href);
const pointBgIcon = ref(new URL("@/assets/images/point-bg.png", import.meta.url).href);
const { deviceId, domainId } = toRefs(props);
const position = useVModel(props, "position", emits); // 设备表单数据
type LayerOption = {
  id: string;
  zIndex: number;
};
const coordinateLayer = createLayer({ id: "coordinateLayer", zIndex: 999 } as LayerOption);
const markerLayer = createLayer({ id: "markerLayer", zIndex: 998 } as LayerOption);
const initMap = () => {
  removeMap();
  console.log(domainId.value, position, deviceId.value);
  if (!domainId.value) {
    return;
  }
  domainInfoApi(domainId.value).then((res: DomainDeviceList) => {
    if (!res || !res.domain) {
      return;
    }
    deviceList.value = res.deviceList.filter((ele: DeviceFormModel) => ele.id != toRaw(deviceId.value)) || [];
    if (props.inOrOutside + "" === "2") {
      const url = res.domain.mapServiceUrl;
      const point = res.domain.mapCenterPoint;
      if (!url || !point) return;
      const mapConfig = getConfigByUrl(url);
      const center = JSON.parse(point).map((ele: any) => Number(ele));
      mapClient = initMapClientInside({
        map: mapBoxRef.value,
        mapCenter: center,
        title: mapConfig.name,
        range: mapConfig.range,
        zoom: mapConfig.insideZoom || undefined,
      });
    } else {
      mapClient = initMapClient({
        map: mapBoxRef.value,
      });
    }
    mapClient.addLayer(coordinateLayer);
    mapClient.addLayer(markerLayer);
    nextTick(() => {
      initPoint();
      initEvent();
      createOverlayOnMap();
      drawPointOnMap(toRaw(deviceList.value));
      handleFeatureEvent();
    });
  });
  // 给标记点添加点击事件
};
const overlayRef = ref();
const overlayClient = ref();
const showPopover = ref(false);
const toolContent = ref("");
function setOverLayPosition(position: [number, number] | undefined = undefined) {
  overlayClient.value?.setPosition(position);
}
function createOverlayOnMap() {
  showPopover.value = true;
  nextTick(() => {
    overlayClient.value = createOverlay({
      element: overlayRef.value.element,
      id: "tooltip",
      stopEvent: false,
      insertFirst: true,
    });
    if (mapClient) {
      mapClient.addOverlay(overlayClient.value);
      setOverLayPosition();
    }
  });
}
// 处理鼠标移入移出事件
function handleFeatureEvent() {
  handleFeatureHover({
    map: mapClient,
    handle: (e) => {
      // 鼠标移入事件
      if (e.selected.length > 0) {
        const data = e.selected[0].getProperties()?.data;
        const position = data.deviceCoordinate;
        toolContent.value = data.name || "";
        setOverLayPosition(position);
      }
      // 鼠标移出
      if (e.deselected.length > 0) {
        setOverLayPosition();
      }
    },
  });
}
const initPoint = () => {
  if (!position.value || !position.value.length) {
    coordinateLayer.getSource().clear();
    return;
  }
  if (props.drawType === "4") {
    if (position.value.every((pos) => Array.isArray(pos))) {
      linePoints.value = position.value || [];
    } else {
      linePoints.value = [];
    }
    createMapLineAll(toRaw(linePoints.value), deviceId.value);
    return;
  }
  let point = position.value;
  if (position.value.every((pos) => Array.isArray(pos))) {
    point = [];
  }
  if (point?.length) {
    createdPoint({
      layer: coordinateLayer,
      center: point,
      option: {
        image: {
          scale: 0.2,
          anchor: [0.5, 1],
          src: pointIcon.value,
        },
        text: {
          text: "",
          offsetY: -20, // Y方向偏移
        },
      },
      data: {
        id: toRaw(deviceId.value) || "add-point-id",
      },
    });
    setCenter({
      map: mapClient,
      mapCenter: point,
    });
  }
  return;
};
const initEvent = () => {
  clickEventKey = mapClient.on("click", (e: any) => {
    console.log("点击了标记点：", e, position.value);
    const point = e.coordinate;
    if (props.drawType === "4") {
      linePoints.value.push(point);
      position.value = linePoints.value;
      createMapLineAll(toRaw(linePoints.value), deviceId.value);
      return;
    }
    position.value = point;
    createdPoint({
      layer: coordinateLayer,
      center: point,
      option: {
        image: {
          scale: 0.2,
          anchor: [0.5, 1],
          src: pointIcon.value,
        },
        text: {
          text: "",
          offsetY: -20, // Y方向偏移
        },
      },
      data: {
        id: toRaw(deviceId.value) || "add-point-id",
      },
    });
  });
};
const createMapLineAll = (lines: any[], id = "", isSelf: boolean = true) => {
  lines.forEach((point: any, index: number) => {
    createdPoint({
      layer: isSelf ? coordinateLayer : markerLayer,
      center: point,
      option: {
        image: {
          scale: 0.2,
          anchor: [0.5, 1],
          src: pointBgIcon.value,
        },
        text: {
          text: index + "",
          offsetY: -20, // Y方向偏移
        },
      },
      data: {
        id: (id + "-" || "line-point-") + index,
      },
    });
  });
  if (lines.length > 1) {
    createdLine({
      layer: isSelf ? coordinateLayer : markerLayer,
      pointsData: lines,
      option: {
        color: isSelf ? "#FC3" : "#409df4",
        width: 2,
      },
      data: {
        id: id || "map-line",
      },
      isClear: true,
    });
  }
};
/**
 * 确认操作
 */
const handleConfirm = () => {
  emits("confirm", { position: cloneDeep(toRaw(position.value)) });
  beforeClose();
};
const beforeClose = () => {
  emits("update:modelValue", false);
};
const deviceFeatures = ref<any[]>([]);
function drawPointOnMap(list: any[]) {
  if (!mapClient || !markerLayer) {
    console.warn("Map or layer not initialized");
    return;
  }
  deviceFeatures.value = [];
  list.forEach(async (item: any) => {
    if (item.id == deviceId.value) {
      return;
    }
    if (item.deviceCoordinate) {
      item.deviceCoordinate = typeof item.deviceCoordinate == "string" ? JSON.parse(item.deviceCoordinate || "[]") : item.deviceCoordinate;
      if (!item.deviceCoordinate || !item.deviceCoordinate.length) {
        return;
      }
      if (item.drawType != "4") {
        const src = getDeviceIcon(item);
        const festure = createdPoint({
          layer: markerLayer,
          center: item.deviceCoordinate,
          data: item,
          option: {
            image: {
              src: src,
              scale: 0.2,
            },
          },
        });
        deviceFeatures.value.push(festure);
        return;
      }
      if (item.id) {
        createMapLineAll(item.deviceCoordinate, item.id, false);
      }
    }
  });
}

function removeMap() {
  markerLayer?.getSource()?.clear();
  coordinateLayer?.getSource()?.clear();
  if (mapClient) {
    mapClient.setTarget(undefined);
    mapClient = null;
  }
  window.onresize = null;
  window.ontransitionend = null;
  unByKey(clickEventKey);
  linePoints.value = [];
}
function handleAction(type: boolean, index: number) {
  if (type) {
    linePoints.value = [];
  } else {
    linePoints.value.splice(index, 1);
  }
  clearFeature({
    layer: coordinateLayer,
    id: deviceId.value,
  });
  createMapLineAll(toRaw(linePoints.value), deviceId.value);
}
/**
 * 确认取消
 */
const handleCancel = () => {
  beforeClose();
};
onBeforeUnmount(() => {
  removeMap();
});
</script>
<template>
  <el-dialog v-bind="$attrs" append-to-body :before-close="beforeClose" class="dialog" :title="title" width="1200px" @open="initMap">
    <el-row class="h-full">
      <el-col :span="drawType == '4' ? 16 : 24" class="h-full">
        <div ref="mapBoxRef" class="super-map-box map-coordinate" />
      </el-col>
      <el-col v-if="drawType == '4'" :span="drawType == '4' ? 8 : 0">
        <el-table :data="linePoints" stripe height="450" v-bind="$attrs">
          <el-table-column type="index" label="序号" align="center" width="80" />
          <el-table-column show-overflow-tooltip label="经度" align="center">
            <template v-slot="{ $index }">
              <span>{{ linePoints[$index][0] }}</span>
            </template>
          </el-table-column>
          <el-table-column show-overflow-tooltip label="纬度" align="center">
            <template v-slot="{ $index }">
              <span>{{ linePoints[$index][1] }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="80">
            <template v-slot="{ $index }">
              <el-button size="small" text icon="Delete" title="删除" @click="handleAction(false, $index)" />
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>
    <template #footer>
      <el-button type="primary" @click="handleConfirm">确 定</el-button>
      <el-button @click="handleCancel">取 消</el-button>
    </template>
    <map-tool-tip v-if="showPopover" ref="overlayRef" :content="toolContent" />
  </el-dialog>
</template>
<style scoped lang="scss">
.map-coordinate {
  height: 500px;
}
</style>
