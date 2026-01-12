<script setup lang="ts">
import { unByKey } from "ol/Observable";
import { getDeviceIcon } from "@/utils";
import { cloneDeep, throttle } from "lodash-es";
import { DomainModel } from "@/api/domain/type";
import BaseOverlay from "@/components/BaseOverlay/index.vue";
import AlarmDetailDialog from "@/components/AlarmDetail/dialog.vue";
import BaseInfoItem from "@/components/BaseOverlay/BaseInfoItem.vue";
import DomainItem from "@/components/FloorDeviceDialog/DomainItem.vue";
import { AlarmOverLayModel } from "@/hooks/useOneMap";
import { getDeviceFloorApi, getDeviceIndoorDomainApi } from "@/api/device";
import { AlarmIndoorParams, AlarmModel, FloorAlarmListModel } from "@/api/alarm/type";
import { DeviceFormModel, FloorDeviceModel, FloorIndoorModel } from "@/api/device/type";
import { floorAlarmListApi, getAlarmIndoorDomainApi, alarmTypeByTreeApi } from "@/api/alarm";
import { createdPoint, createLayer, createOverlay, getConfigByUrl, initMapClientInside, setDeviceCenter } from "@/utils/open-layers";
defineOptions({
  name: "FloorDeviceDialog",
});
const emits = defineEmits(["update:modelValue", "confirm"]);
const props = defineProps({
  dialogData: {
    type: {} as PropType<DomainModel>,
    default: () => {},
  },
  params: {
    type: Object,
    default: () => {},
  },
  isShowDevice: {
    type: Boolean,
    default: true,
  },
});
let mapClient: any = null;
const markerLayer = createLayer({ id: "markerLayer" });
const mapRef = ref();
const alarmTypeList = ref([]); // 告警详情列表
const alarmOverlayRef = ref();
let alarmTimer: any = null;
const deviceInfo = ref<DeviceFormModel>({} as DeviceFormModel);
const overlayRef = ref();
const showPopover = ref(false);
const overlayClient = ref();
const videoDialogVisible = ref(false);
/**
 * 关闭弹出框
 * @param position
 */
function setOverLayPosition(position: [number, number] | undefined = undefined) {
  overlayClient.value?.setPosition(position);
}
function getAlarmTypeList() {
  alarmTypeByTreeApi().then((res: any) => {
    alarmTypeList.value = res;
  });
}
getAlarmTypeList();

const floorList = ref<FloorIndoorModel[]>([]);

/**
 * 弹窗打开回调，通过楼栋ID查询楼层信息
 */
function dialogOpen() {
  floorList.value = [];
  if (props.isShowDevice) {
    props.dialogData.id &&
      getDeviceIndoorDomainApi(props.dialogData.id).then((res: any) => {
        if (res?.subList) {
          const data = res?.subList;
          if (data?.[0]?.domainUse === "4") {
            selectFloorInfo(data[0]);
          } else if (data?.[0].subList?.[0].domainUse === "4") {
            selectFloorInfo(data?.[0].subList[0]);
          }
          floorList.value = data;
        }
      });
  } else {
    const params = {
      domainId: props.dialogData.id,
      alarmLevel: props.params.alarmLevel,
      alarmTypeList: props.params.alarmTypeList || [],
    };
    getAlarmIndoorDomainApi(params as AlarmIndoorParams).then((res: any) => {
      if (res?.subList) {
        const data = res?.subList;
        if (data?.[0]?.domainUse === "4") {
          selectFloorInfo(data[0]);
        } else if (data?.[0].subList?.[0].domainUse === "4") {
          selectFloorInfo(data?.[0].subList[0]);
        }
        floorList.value = data;
      }
    });
  }
}
let clickEventKey: any = null;
function setupEvents() {
  window.ontransitionend = throttle(updateSize, 100);
  window.onresize = throttle(updateSize, 100);
  clickEventKey = mapClient?.addEventListener("click", handleMapClick);
}
function clearLayer() {
  markerLayer.getSource().clear();
}
function initOverlay() {
  showPopover.value = true;

  nextTick(() => {
    overlayClient.value = createOverlay({
      element: overlayRef.value.element,
    });
    if (mapClient) {
      mapClient.addOverlay(overlayClient.value);
      setOverLayPosition();
    }
  });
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
    return;
  }
  mapClient.addLayer(markerLayer);
}
function handleMapClick(e: any) {
  const feature = mapClient.forEachFeatureAtPixel(e.pixel, (f: any) => f, {
    hitTolerance: 5, // 增加点击容忍度
  });
  if (feature) {
    const props = feature.getProperties();
    if (props.type === "point") {
      console.log("点位信息：", JSON.parse(JSON.stringify(props.data)));
      deviceInfo.value = props.data;
      if (props.data.deviceCategoryCode?.startsWith("001")) {
        //设备展示类型
        return (videoDialogVisible.value = true);
      }
      //其他展示类型
      let position = props.data.deviceCoordinate;
      return setOverLayPosition(position);
    }
  }
  setOverLayPosition();
}
function removeMap() {
  window.onresize = null;
  window.ontransitionend = null;
  unByKey(clickEventKey);
  mapClient = null;
}
function updateSize() {
  if (mapClient) {
    mapClient.updateSize();
    mapClient.render(); // 强制重新渲染
  }
}
const floorInfo = ref<FloorIndoorModel>({} as FloorIndoorModel); // 楼层信息
/**
 * 点击选择楼层信息
 * @param info
 */
function selectFloorInfo(info: any) {
  floorInfo.value = cloneDeep(info);
  console.log("楼层信息：", floorInfo.value);
  const { mapCenterPoint, mapServiceUrl } = floorInfo.value;
  if (mapRef.value && mapCenterPoint && mapServiceUrl) {
    initMap(mapServiceUrl, mapCenterPoint);
  }
}

function initMap(mapServiceUrl: string, mapCenter: string) {
  mapClient?.setTarget(undefined); // 卸载地图
  removeMap();
  if (!mapServiceUrl || !mapCenter) return;
  const mapConfig = getConfigByUrl(mapServiceUrl);
  if (!mapConfig.name || !mapConfig.range) {
    removeMap(); // 无效配置直接移除地图
    return;
  }
  const center = JSON.parse(mapCenter).map((ele: any) => Number(ele));
  // 等待地图实例完全初始化
  mapClient = initMapClientInside({
    map: mapRef.value,
    title: mapConfig.name,
    mapCenter: center,
    range: mapConfig.range,
    zoom: mapConfig.insideZoom || undefined,
  });
  mapClient &&
    nextTick(async () => {
      setupLayers();
      initOverlay();
      setupEvents();
      updateSize(); // 确保地图视图刷新
      getAlarmOrDeviceList();
    });
}
function drawPointOnMap(list: FloorDeviceModel[]) {
  if (!mapClient || !markerLayer) {
    console.warn("Map or layer not initialized");
    return;
  }
  list.forEach(async (item: FloorDeviceModel) => {
    if (item.deviceCoordinate) {
      const pos = JSON.parse(item.deviceCoordinate || "[]");
      if (!pos.length || pos.length != 2) {
        return;
      }
      const src = getDeviceIcon(item);
      console.log("src", src);
      item.deviceCoordinate = pos;
      createdPoint({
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
    }
  });
}
const alarmList = ref<AlarmModel[]>([]);
function getAlarmOrDeviceList() {
  const info = floorInfo.value;
  if (props.isShowDevice) {
    getDeviceFloorApi(info.id).then((res: FloorDeviceModel[]) => {
      const markers = cloneDeep(res);
      markerLayer?.getSource()?.clear();
      if (markers?.length) {
        drawPointOnMap(markers);
      }
    });
  } else {
    floorAlarmListApi({
      floorId: info.id,
      alarmLevel: props.params.alarmLevel,
      alarmTypeList: props.params.alarmTypeList || [],
    }).then((res: FloorAlarmListModel) => {
      if (res?.deviceList?.length) {
        const markers = cloneDeep(res.deviceList);
        markerLayer?.getSource()?.clear();
        if (markers?.length) {
          drawPointOnMap(markers);
        }
      }
      if (res?.alarmList?.length) {
        res.alarmList.forEach((ele: AlarmModel) => {
          ele.coordinate = (ele.coordinate || ele.device?.deviceCoordinate) ?? "";
        });
        alarmList.value = res.alarmList;
        mapClient && createAlarmOverlay(res.alarmList);
      }
    });
  }
}
function createAlarmOverlay(overlayList: AlarmModel[]) {
  nextTick(() => {
    alarmOverlayRef.value?.addOverlay(mapClient, cloneDeep(overlayList));
  });
}
const dialogVisible = ref(false);
const alarmInfo = ref<AlarmModel>({} as AlarmModel);
function handleAlarm(item: AlarmOverLayModel) {
  const result = alarmList.value?.find((alarm) => alarm.id == item.id);
  console.log("告警信息：", result);
  alarmInfo.value = cloneDeep(toRaw(result)) as AlarmModel;
  if (alarmInfo.value.coordinate) {
    const data = alarmInfo.value.device;
    const positions = JSON.parse(data.deviceCoordinate || "");
    setDeviceCenter({ map: mapClient, center: positions, drawType: Number(data.drawType || 0) });
  }
  dialogVisible.value = true;
}
/**
 * 关闭弹窗
 */
function beforeClose(done: Function) {
  handleCancel();
  clearTimeout(alarmTimer);
  alarmTimer = null;
  done();
}

/**
 * 取消 or 关闭弹窗
 */
function handleCancel() {
  emits("update:modelValue", false);
}
/**
 * 返回楼层标题
 */
const floorTitle = computed(() => {
  return props.dialogData.domainName + (floorInfo.value?.domainName ?? "");
});
</script>

<template>
  <el-dialog
    draggable
    v-bind="$attrs"
    :before-close="beforeClose"
    class="dialog floor-device-dialog"
    :title="dialogData.domainName"
    width="1200px"
    @open="dialogOpen"
  >
    <el-row :gutter="16">
      <el-col class="floor-device" :span="5">
        <div class="floor-list-box h-full">
          <template v-if="floorList.length">
            <div v-for="item in floorList" :key="item.id" :class="item.domainUse === '4' ? 'floor-flex-list' : ''" @click.stop="selectFloorInfo(item)">
              <template v-if="item.domainUse === '4'">
                <div class="floor-item" :class="{ active: floorInfo.id === item.id }">
                  <domain-item :data="item" :list="item.subList" />
                </div>
              </template>
              <template v-else>
                <div class="unit-item">{{ item.domainName }}</div>
                <div v-if="item.subList && item.subList.length" class="floor-list p-2">
                  <div
                    v-for="item1 in item.subList"
                    :key="item1.id"
                    class="floor-item"
                    :class="{ active: floorInfo.id === item1.id }"
                    @click.stop="selectFloorInfo(item1)"
                  >
                    <template v-if="item1.domainUse === '4'">
                      <domain-item :data="item1" :list="item1.subList" />
                    </template>
                  </div>
                </div>
              </template>
            </div>
          </template>
          <el-empty v-else />
        </div>
      </el-col>
      <el-col class="h-full floor-map-box" :span="19">
        <span class="floor-label">{{ floorTitle }}</span>
        <div ref="mapRef" class="super-map-box floor-map" />
      </el-col>
    </el-row>
    <!--地图弹窗框-->
    <base-overlay
      v-if="showPopover"
      ref="overlayRef"
      width="300px"
      class="text-[14px]"
      title="设备详情"
      :data="deviceInfo"
      @close="setOverLayPosition(undefined)"
    >
      <template #default>
        <base-info-item label="设备名称" :label-width="'80px'" label-align="end" :value="deviceInfo.name" />
        <base-info-item label="设备位置" :label-width="'80px'" label-align="end" :value="deviceInfo.location" />
        <base-info-item label="设备类型" :label-width="'80px'" label-align="end" :value="deviceInfo.deviceCategory_dictText" />
        <base-info-item label="设备用途" :label-width="'80px'" label-align="end" :value="deviceInfo.deviceUse_dictText" />
      </template>
    </base-overlay>
    <!--实时视频弹窗-->
    <video-preview v-model="videoDialogVisible" v-model:device="deviceInfo" />
    <alarm-overlay ref="alarmOverlayRef" @handleAlarm="handleAlarm" />
    <alarm-detail-dialog v-model="dialogVisible" :alarm-info="alarmInfo" :show-map="false" />
  </el-dialog>
</template>

<style scoped lang="scss">
.floor-device-dialog {
  --floor-dialog-height: 600px;
  user-select: none;
  .floor-device {
    height: var(--floor-dialog-height);
    padding-left: 0 !important;
    .floor-list-box {
      overflow: auto;
      background-color: var(--app-dark-bg-1);

      .floor-list {
        display: flex;
        flex-wrap: wrap;
      }
    }
    .floor-flex-list {
      display: inline-block;
      margin: 5px;
    }
    .floor-item {
      position: relative;
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 45px;
      height: 45px;
      margin: 5px;
      font-size: 16px;
      color: var(--text-color);
      cursor: pointer;
      border: 2px solid var(--el-border-color);
      border-radius: 50%;
      transition: all 0.3s;
      /* 鼠标选中和悬停效果 */
      &:hover,
      &.active {
        color: var(--el-color-white);
        border-color: var(--el-color-primary);
      }

      &.active {
        background-color: var(--el-color-primary);
      }
    }
    .unit-item {
      // width: 100%;
      padding: 5px 5px;
      font-size: 16px;
      color: var(--text-color);
      background-color: var(--base-color-light);
    }
  }
  .floor-map-box {
    position: relative;
    height: var(--floor-dialog-height);
    background-color: #1c2a40;
    .floor-label {
      position: absolute;
      top: 10px;
      right: 20px;
      z-index: 10;
      color: var(--el-color-white);
    }
  }
}
.alarm-bg {
  width: 100%;
}
.alarm-tips {
  position: relative;
  width: 200px;
  cursor: pointer;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
.alarm-tips .alarm-icon {
  position: absolute;
  top: 48%;
  left: 23px;
  font-size: 30px;
  color: #fff;
  transform: translateY(-50%);
}
</style>
