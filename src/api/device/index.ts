import request from "@/utils/request";
import {
  DevicePageQueryParam,
  DeviceFullModel,
  DeviceFormModel,
  CameraItem,
  FloorIndoorModel,
  FloorDeviceModel,
  DeviceFaultPageParams,
  DeviceFaultModel,
  DeviceOnlineCountModel,
} from "./type";
/**
 * 获取设备分页列表
 */
export function devicePageApi(params: DevicePageQueryParam): Promise<PageResult<DeviceFormModel[]>> {
  return request({
    url: "/device/page",
    method: "get",
    params,
  });
}
// 设备新增
export function deviceAddApi(data: DeviceFullModel) {
  return request({
    url: "/device/",
    method: "post",
    data,
  });
}
// 设备更新
export function deviceUpdateApi(data: DeviceFullModel) {
  return request({
    url: "/device/",
    method: "put",
    data,
  });
}
// 根据ID查询设备详情
export function deviceByIdApi(deviceId: string): Promise<DeviceFullModel> {
  return request({
    url: `/device/${deviceId}`,
    method: "get",
    params: {
      deviceId,
    },
  });
}
// 删除设备
export function deviceDelApi(ids: string) {
  return request({
    url: "/device/remove",
    method: "delete",
    params: { ids },
  });
}
// 获取设备分类
export function deviceCategoryByTree() {
  return request({
    url: "/device/deviceCategory/tree",
    method: "get",
    params: {
      status: "Y",
    },
  });
}
/**
 * 根据设备类型获取设备特殊属性
 * @param categoryId
 */
export function deviceCategoryProps(categoryId: string) {
  return request({
    url: "/device/basicDeviceCategoryProperties/props",
    method: "get",
    params: { categoryId },
  });
}
/**
 * 获取所有设备列表
 */
export function allDeviceListApi(params: any): Promise<DeviceFormModel[]> {
  return request({
    url: "/device/deviceList",
    method: "get",
    params,
  });
}

/**
 * 通过设备id查询关联列表
 */
export function deviceRefByPageApi(params: any): Promise<PageResult<any>> {
  return request({
    url: "/deviceRef/page",
    method: "get",
    params,
  });
}

/**
 * 批量删除设备关联关系
 * @param ids
 */
export function removeDeviceRefs(ids: string) {
  return request({
    url: "/deviceRef/remove",
    method: "delete",
    params: { ids },
  });
}

/**
 * 批量添加设备关联关系
 * @param data
 */
export function createDeviceRefs(data: any) {
  return request({
    url: "/deviceRef/addDeviceRefList",
    method: "post",
    data,
  });
}
/**
 * 根据设施id、关联类型、设备用途。查询关联的设备
 */
export function getRelDeviceListApi(params: any): Promise<DeviceFormModel[]> {
  return request({
    url: "/deviceRef/getRelDeviceList",
    method: "get",
    params,
  });
}

/**
 * 获取设备类型列表
 */
export function deviceCategoryList(params?: any) {
  return request({
    url: "/device/deviceCategory/list",
    method: "get",
    params: {
      ...params,
      status: "Y",
    },
  });
}

/**
 * 获取所有设备列表
 */
export function getAllIotDeviceList(params: any): Promise<DeviceFormModel[]> {
  return request({
    url: "/device/deviceList",
    method: "get",
    params,
  });
}

/**
 * 设备树列表
 * @param params
 */
export function deviceTree(params: any): Promise<CameraItem[]> {
  return request({
    url: "/device/areaCameraTree",
    method: "get",
    params,
  });
}
/**
 * 获取实时视频rtsp
 */
export function getIccRtspUrl(channelCode: string | undefined): Promise<string> {
  return request({
    url: "/device/getRtspUrl",
    method: "get",
    params: {
      channelCode,
    },
  });
}
/**
 * 获取录像rtsp路径
 */
export function getRecordRtspUrl(data: any) {
  return request({
    url: "/device/getBackRtspUrl",
    method: "post",
    data,
  });
}

/**
 * 根据通道号获取一段时间内的录像列表
 * @param params
 */
export function getBackVideosApi(params: any): Promise<any[] | null> {
  return request({
    url: "/device/getBackVideos",
    method: "get",
    params,
  });
}

/**
 * 获取录像回放视频流地址
 * @param data
 */
export function getSingleBackRtspUrlApi(data: any) {
  return request({
    url: "/device/getSingleBackRtspUrl",
    method: "post",
    data,
  });
}

/**
 * 控制云台方向
 * @param data
 */
export function directOperateApi(data: any) {
  return request({
    url: "/device/directOperate",
    method: "post",
    data,
  });
}

/**
 * 控制云台镜头
 * @param data
 */
export function cameraOperateApi(data: any) {
  return request({
    url: "/device/cameraOperate",
    method: "post",
    data,
  });
}

/**
 * 获取楼层所有设备列表
 */
export function getDeviceFloorApi(floorId: string): Promise<FloorDeviceModel[]> {
  return request({
    url: `/device/floor/${floorId}`,
    method: "get",
  });
}
/**
 * 获取室内区域树
 */
export function getDeviceIndoorDomainApi(domainId: string): Promise<FloorIndoorModel> {
  return request({
    url: `/device/indoorDomain/${domainId}`,
    method: "get",
  });
}

export function deviceFaultPageApi(params: DeviceFaultPageParams): Promise<PageResult<DeviceFaultModel[]>> {
  return request({
    url: "/devicefaults/page",
    method: "get",
    params,
  });
}
//设备类别在线状态统计
export function onlineStatusByCategoryApi(): Promise<DeviceOnlineCountModel[]> {
  return request({
    url: "/device/onlineStatusByCategory",
    method: "get",
  });
}
