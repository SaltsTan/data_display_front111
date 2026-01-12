import { Map } from "ol";
import { Layer } from "ol/layer";
import { Fill, Stroke } from "ol/style";
import { unByKey } from "ol/Observable";
import { allDeviceListApi } from "@/api/device";
import { cloneDeep, throttle } from "lodash-es";
import { DeviceFormModel } from "@/api/device/type";
import { getDeviceIcon, isDubbleArr } from "@/utils";
import { alarmFloorApi, alarmPageApi } from "@/api/alarm";
import { useChildTemplateRef } from "@/hooks/useCustomRef";
import { domainInfoApi, getDomainListApi } from "@/api/domain";
import { DomainDeviceList, DomainModel } from "@/api/domain/type";
import { AlarmFloorModel, AlarmFloorQueryParams, AlarmModel, AlarmQueryParams } from "@/api/alarm/type";
import {
  clearFeature,
  createCircle,
  createdLine,
  createdPoint,
  createLayer,
  createOverlay,
  createPolygon,
  createTrace,
  getConfigByUrl,
  initMapClient,
  initMapClientInside,
} from "@/utils/open-layers";
const polygonStyle = {
  // 填充色
  fill: new Fill({
    color: "rgba(255, 0, 0, 0.2)",
  }),
  // 边线颜色
  stroke: new Stroke({
    color: "rgba(255,204,51,0)",
    width: 2,
  }),
};
export interface MapCreateModel {
  map: any;
  alarmOverlay?: string;
  floorAlarmOverlay?: string;
  deviceOverlay?: string;
}
export interface AlarmOverLayModel {
  id: string;
  name: string;
  key: string;
  alarmLevel: string;
  deviceIcon: string;
  alarmTime: string;
  alarmCount: number;
  alarmTypeName: string;
  cover: string;
  icon: string;
  tagId: string;
  domain: string;
  position: number[] | string[];
}

/**
 * 创建地图hooks
 * @param option
 */
export function createMap(option: MapCreateModel) {
  // const { childRef: mapRef, refreshRef } = useChildTemplateRef(option.map);
  const mapRef = option.map;
  const { childRef: alarmOverlayRef, refreshRef: alarmOverlayRefresh } = option.alarmOverlay ? useChildTemplateRef(option.alarmOverlay) : {};
  const { childRef: floorAlarmOverlayRef, refreshRef: floorAlarmOverlayRefresh } = option.floorAlarmOverlay
    ? useChildTemplateRef(option.floorAlarmOverlay)
    : {};
  const { childRef: deviceOverlayRef, refreshRef: deviceOverlayRefresh } = option.deviceOverlay ? useChildTemplateRef(option.deviceOverlay) : {};
  let overlayClient = ref(); // 弹出框实例
  let mapClient: Map | null = null;
  const markerLayer = createLayer({ id: "markerLayer", zIndex: 999 } as { id: string; zIndex: number }); // 点位图层
  const domainLayer = createLayer({ id: "domainLayer", zIndex: 998 } as { id: string; zIndex: number });
  let clickEventKey: any = null;
  const domainList = ref<DomainModel[]>([]);
  const deviceList = ref<DeviceFormModel[]>([]);
  const alarmTotal = ref();
  const alarmListData = ref<AlarmModel[]>([]);
  const mapLoading = ref(false);

  /**
   * 初始化地图
   */
  async function initMap(isInside: boolean = false, option?: any) {
    // await refreshRef();
    if (!isInside) {
      mapClient = initMapClient({
        map: mapRef.value,
      });
    } else {
      const mapConfig = getConfigByUrl(option.mapServiceUrl);
      const center = JSON.parse(option?.mapCenter || "[]").map((ele: any) => Number(ele));
      if (!mapConfig.name || !mapConfig.range || !center.length) {
        removeMap(); // 无效配置直接移除地图
        return;
      }
      mapClient = initMapClientInside({
        map: mapRef.value,
        title: mapConfig.name,
        mapCenter: center,
        range: mapConfig.range,
        zoom: mapConfig.insideZoom || undefined,
      });
    }
    setupLayers();
    await nextTick();
    initOverlay();
    setupEvents();
    updateSize(); // 确保地图视图刷新
    return mapClient;
  }

  /**
   * 在获取区域之后再初始化地图
   * @param domainId
   * @param option
   */
  async function initAfterGetDomain(domainId: string, option: any) {
    const res: DomainDeviceList = await domainInfoApi(domainId);
    if (!res || !res.domain) {
      return;
    }
    const domain = res.domain;
    deviceList.value = res.deviceList.filter((ele: any) => ele.id != toRaw(option.deviceId)) || [];
    if (domain.inOrOutside + "" === "2") {
      return initMap(true, domain);
    }
    return initMap();
  }

  /**
   * 设置图层
   */
  function setupLayers() {
    // TODO 设置地图中的层
    // TODO 对层中的点位，线路，区域进行标绘
    mapClient?.addLayer(markerLayer);
    mapClient?.addLayer(domainLayer);
  }

  /**
   * 设置覆盖物位置
   * @param position
   */
  function setOverLayPosition(position: [number, number] | undefined = undefined) {
    overlayClient.value?.setPosition(position);
  }

  /**
   * 初始化设备类型信息弹框
   */
  function initOverlay() {
    // TODO 创建告警弹框
    // TODO 创建某些点位/设备详情弹框
    if (option.deviceOverlay && deviceOverlayRefresh && deviceOverlayRef?.value) {
      deviceOverlayRefresh().then(() => {
        overlayClient.value = createOverlay({
          element: deviceOverlayRef.value.element,
          autoPan: true,
        });

        mapClient?.addOverlay(overlayClient.value); // 添加弹出框到地图
        setOverLayPosition(undefined);
      });
    }
  }
  // 监听窗口大小变化和事件
  function setupEvents() {
    window.ontransitionend = throttle(updateSize, 100);
    window.onresize = throttle(updateSize, 100);
    clickEventKey = mapClient?.addEventListener("click", handleMapClick);
  }

  /**
   * 处理地图点击事件
   * @param e
   */
  function handleMapClick(e: any): void {
    if (!mapClient) {
      return;
    }
    const feature = mapClient.forEachFeatureAtPixel(e.pixel, (f: any) => f, {
      layerFilter(_param0: Layer): boolean {
        return false;
      },
      hitTolerance: 5, // 增加点击容忍度
    });
    if (feature) {
      const props = feature.getProperties();
      // TODO 处理地图点击事件
      if (props.type === "point") {
        console.log("****");
      }
    }
    return;
  }

  /**
   * 更新窗口尺寸
   */
  function updateSize() {
    if (mapClient) {
      mapClient.updateSize();
      mapClient.render(); // 强制重新渲染
    }
  }

  /**
   * 获取设备列表数据并标绘设备
   * @param params
   * @param isClear
   */
  function getDeviceList(params: any, isClear: boolean = true): Promise<DeviceFormModel[]> {
    return new Promise((resolve, reject) => {
      mapLoading.value = true;
      allDeviceListApi(params)
        .then((res: DeviceFormModel[]) => {
          deviceList.value = [];
          if (isClear) {
            markerLayer.getSource().clear();
          }
          res.forEach((item: DeviceFormModel, index: number) => {
            if (item.deviceCoordinate && typeof item.deviceCoordinate == "string") {
              const positions = JSON.parse(item.deviceCoordinate);
              item.longitude = positions?.[0] ?? "";
              item.latitude = positions?.[1] ?? "";
              item.deviceCoordinate = positions;
              const icon = getDeviceIcon(item);
              if (!icon) return;
              if (item.drawType === 4 && isDubbleArr(positions)) {
                createTrace({
                  pointsData: positions,
                  layer: markerLayer,
                  defaultIndex: index,
                  data: item,
                });
              } else if (item.drawType === 3) {
                item.position = [positions?.[0] || "", positions?.[1] || ""];
                createdPoint({
                  layer: markerLayer,
                  center: item.position,
                  data: item,
                  option: {
                    image: {
                      src: icon,
                      scale: "0.2",
                    },
                  },
                });
              }
              deviceList.value.push(item);
            }
          });
          mapLoading.value = false;
          return resolve(cloneDeep(toRaw(deviceList.value)) as DeviceFormModel[]);
        })
        .catch((err) => {
          mapLoading.value = false;
          return reject(err);
        });
    });
  }

  /**
   * 获取告警分页列表数据并标绘
   * @param params
   * @param type
   */
  function getAlarmList(params: AlarmQueryParams, type: boolean = false) {
    if (type) {
      params.pageNo = 1;
    }
    const data: AlarmQueryParams = cloneDeep(params);
    if (alarmOverlayRefresh && alarmOverlayRef?.value) {
      mapLoading.value = true;
      alarmOverlayRefresh().then(() => {
        console.log("告警列表", alarmOverlayRef.value);
        mapLoading.value = false;
        alarmPageApi(data).then((res: PageResult<AlarmModel[]>) => {
          console.log("告警列表", res);
          alarmTotal.value = res.total;
          alarmListData.value = res.records || [];
          alarmOverlayRef.value?.addOverlay(mapClient, cloneDeep(toRaw(alarmListData.value)));
          getFloorAlarmList(params);
        });
      });
    }
  }

  /**
   * 获取室内区域的告警合计
   * @param params
   */
  function getFloorAlarmList(params: AlarmQueryParams) {
    if (floorAlarmOverlayRefresh && floorAlarmOverlayRef?.value) {
      floorAlarmOverlayRefresh().then(() => {
        alarmFloorApi({
          alarmLevel: params.alarmLevel,
          alarmType: (params.alarmTypeList as string[])?.join(","),
        } as AlarmFloorQueryParams).then((res: AlarmFloorModel[]) => {
          const alarmList: AlarmModel[] = [];
          res.forEach((item: AlarmFloorModel) => {
            alarmList.push({
              alarmCount: item.count,
              domain: item.domain,
              ...item.lastAlarmInfo,
              coordinate: item.domain.mapCenterPoint || "",
            });
          });
          console.log("alarm", alarmList, floorAlarmOverlayRef);
          floorAlarmOverlayRef.value?.addOverlay(mapClient, cloneDeep(alarmList as AlarmModel[]));
        });
      });
    }
  }

  /**
   * 获取区域列表数据并标注区域
   * @param domain
   */
  function getDomainList(
    domain: DomainModel = {
      domainUse: "2", // 2楼
      isForbidden: 1,
    }
  ) {
    getDomainListApi(domain).then((res: any) => {
      createDomainOnMap(res, domainLayer, true);
    });
  }
  // 创建区域多边形
  function createDomainOnMap(list: any, layer = domainLayer, isClear?: boolean) {
    const arr: any[] = [];
    list.forEach((item: any) => {
      if (item.domainShape !== "2") {
        item.coordinate = JSON.parse(item.coordinate) || [];
        if (typeof item.coordinate[0] != "object") {
          return;
        }
        item.lineList = [];
        item.coordinate = item.coordinate.filter((it: any) => {
          if (it.isCenter) {
            item.center = [it.longitude, it.latitude];
          } else {
            item.lineList.push([it.longitude, it.latitude]);
            return it;
          }
        });
      }
      arr.push(item);
    });
    domainList.value = arr;
    if (isClear) {
      clearFeature({ layer });
    }
    domainList.value.forEach((item: DomainModel) => {
      let style = polygonStyle;
      if (item.drawColor) {
        style = {
          // 填充色
          fill: new Fill({
            color: item.drawColor,
          }),
          // 边线颜色
          stroke: new Stroke({
            color: "rgba(255,204,51,0)",
            width: 2,
          }),
        };
      }
      // 折线
      if (item.domainShape === "3") {
        return createdLine({
          layer,
          pointsData: item.lineList,
          option: {
            color: item.drawColor || "#FC3",
            width: 6,
          },
          data: item,
        });
      } else if (item.domainShape === "2" && item.mapCenterPoint) {
        // 圆形
        console.log("item.center", item.mapCenterPoint, item.radius);
        return createCircle({
          layer,
          map: mapClient,
          center: JSON.parse(item.mapCenterPoint),
          radius: item.radius,
          circleStyle: style,
          data: item,
        });
      }
      // 创建一个区域
      createPolygon({
        layer,
        pointsData: item.lineList,
        polygonStyle: style,
        data: item,
      });
    });
  }
  // 移除地图上的组件
  function removeMap() {
    markerLayer?.getSource()?.clear();
    if (mapClient) {
      mapClient.setTarget("");
      mapClient = null;
    }
    window.onresize = null;
    window.ontransitionend = null;
    unByKey(clickEventKey);
  }
  onBeforeUnmount(() => {
    removeMap();
  });
  return {
    initMap,
    initAfterGetDomain,
    deviceList,
    alarmTotal,
    alarmListData,
    domainList,
    getDeviceList,
    getAlarmList,
    getFloorAlarmList,
    setOverLayPosition,
    mapLoading,
    getDomainList,
    domainLayer,
    createDomainOnMap,
  };
}
