<script lang="ts" setup>
import { cloneDeep, throttle } from "lodash-es";
import { unByKey } from "ol/Observable";
import { DomainModel } from "@/api/domain/type";
const markerLayer = createLayer({ id: "markerLayer" });
const emits = defineEmits(["update:modelValue", "confirm"]);
import { createdPoint, createLayer, getConfigByUrl, initMapClientInside } from "@/utils/open-layers";
const props = defineProps({
  parentDomainName: {
    type: String,
    default: "",
  },
  dialogData: {
    type: {} as PropType<DomainModel>,
    default: () => {},
  },
});
/**
 * 关闭弹窗
 */
function beforeClose(done: Function) {
  handleCancel();
  done();
}
/**
 * 取消 or 关闭弹窗
 */
function handleCancel() {
  emits("update:modelValue", false);
}
function dialogOpen() {
  initMap();
}
let mapClient: any = null;
const mapBoxRef = ref();
async function initMap() {
  removeMap(); // 无效配置直接移除地图
  mapClient?.setTarget(undefined); // 卸载地图
  let mapServiceUrl = props.dialogData.mapServiceUrl;
  let mapCenter = props.dialogData.mapCenterPoint;
  if (!mapServiceUrl || !mapCenter) return;
  const mapConfig = getConfigByUrl(mapServiceUrl);
  if (!mapConfig.name || !mapConfig.range) {
    return;
  }
  const center = JSON.parse(mapCenter).map((ele: any) => Number(ele));
  // 等待地图实例完全初始化
  mapClient = initMapClientInside({
    map: mapBoxRef.value,
    title: mapConfig.name,
    mapCenter: center,
    range: mapConfig.range,
    zoom: mapConfig.insideZoom || undefined,
  });
  if (mapClient) {
    // 确保地图渲染完成
    nextTick(async () => {
      if (center) {
        drawPoint(center);
      }
      setupLayers();
      setupEvents();
      updateSize(); // 确保地图视图刷新
    });
  }
  // });
}
function clearLayer() {
  markerLayer.getSource().clear();
}
function updateSize() {
  if (mapClient) {
    mapClient.updateSize();
    mapClient.render(); // 强制重新渲染
  }
}
let clickEventKey: any = null;
function setupEvents() {
  window.ontransitionend = throttle(updateSize, 100);
  window.onresize = throttle(updateSize, 100);

  clickEventKey = mapClient?.addEventListener("click", handleMapClick);
  if (mapClient) {
    // handleMapPointermove(mapClient, (pos: any, feature: any) => {
    //   if (feature) {
    //     const props = feature.getProperties();
    //     titleInfo.value = props.data?.name || "";
    //     setTitleOverLayPosition(pos);
    //   } else {
    //     setTitleOverLayPosition();
    //   }
    //   return;
    // });
  }
}
const pointIcon = ref(new URL("@/assets/images/point-green.png", import.meta.url).href);
const currPoint = ref([]);
function drawPoint(coordinate: any) {
  currPoint.value = coordinate;
  createdPoint({
    layer: markerLayer,
    center: coordinate,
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
      id: props.dialogData.id || "domain-point",
    },
  });
}
function handleMapClick(e: any) {
  console.log("e", e);
  const feature = mapClient.forEachFeatureAtPixel(e.pixel, (f: any) => f, {
    hitTolerance: 5, // 增加点击容忍度
  });
  if (!feature) {
    drawPoint(e.coordinate);
  }
}
function setupLayers() {
  if (markerLayer) {
    clearLayer(); // 清空旧图层
    // 确保图层就绪
    markerLayer.setVisible(true);
    markerLayer.setZIndex(999);
    const mapLayers = mapClient.getLayers().getArray();
    if (!mapLayers.includes(markerLayer)) {
      mapClient.addLayer(markerLayer);
    }
  } else {
    mapClient.addLayer(markerLayer);
  }
}
function removeMap() {
  window.onresize = null;
  window.ontransitionend = null;
  unByKey(clickEventKey);
  mapClient = null;
}
function handleConfirm() {
  emits("confirm", cloneDeep(toRaw(currPoint.value)));
  emits("update:modelValue", false);
}
onBeforeUnmount(() => {
  removeMap();
});
</script>

<template>
  <el-dialog v-bind="$attrs" :before-close="beforeClose" class="dialog" :title="parentDomainName + dialogData.domainName" width="1000px" @open="dialogOpen">
    <div ref="mapBoxRef" class="super-map-box" />
    <template #footer>
      <el-button type="primary" @click="handleConfirm">确 认</el-button>
      <el-button @click="handleCancel">取 消</el-button>
    </template>
  </el-dialog>
</template>
