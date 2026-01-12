import request from "@/utils/request";
import {
  AlarmCommitModel,
  AlarmCountLevelModel,
  AlarmCountTypeModel,
  AlarmCurrentTotalModel,
  AlarmFloorModel,
  AlarmFloorParams,
  AlarmFloorQueryParams,
  AlarmIndoorParams,
  AlarmModel,
  AlarmQueryParams,
  FloorAlarmListModel,
} from "@/api/alarm/type";
import { FloorIndoorModel } from "@/api/device/type";
// 告警分页功能
export function alarmPageApi(params: AlarmQueryParams): Promise<PageResult<AlarmModel[]>> {
  return request({
    url: "/alarm/page",
    method: "get",
    params,
  });
}
/**
 * 获取告警类型树
 */
export function alarmTypeByTreeApi() {
  return request({
    url: "/alarm/basicAlarmType/treeList",
    method: "get",
  });
}

/**
 * 获取室内区域树
 */
export function getAlarmIndoorDomainApi(params: AlarmIndoorParams): Promise<FloorIndoorModel> {
  return request({
    url: `/alarm/indoorDomain/${params.domainId}`,
    method: "get",
    params,
  });
}

/**
 * 获取楼层告警列表
 */
export function floorAlarmListApi(params: AlarmFloorParams): Promise<FloorAlarmListModel> {
  return request({
    url: `/alarm/floor/${params.floorId}`,
    method: "get",
    params,
  });
}

export function alarmDetailApi(id: string): Promise<AlarmModel> {
  return request({
    url: "/alarm/detail",
    method: "get",
    params: { id },
  });
}
// 获取区域告警数据
export function alarmFloorApi(params: AlarmFloorQueryParams): Promise<AlarmFloorModel[]> {
  return request({
    url: "/alarm/getAlarmByFloor",
    method: "get",
    params,
  });
}
// 删除告警记录
export function alarmDelApi(ids: string) {
  return request({
    url: "/alarm/remove",
    method: "post",
    params: { ids },
  });
}

export function alarmCommitApi(data: AlarmCommitModel) {
  return request({
    url: "/alarm/commit",
    method: "post",
    data,
  });
}
// 安保事件分页查询
export function alarmSecurityPageApi(params: AlarmQueryParams): Promise<PageResult<AlarmModel[]>> {
  return request({
    url: "/alarm/security/page",
    method: "get",
    params,
  });
}
// 告警级别统计
export function alarmCountByLevelApi(params: { startTime: string; endTime: string; alarmType?: string }): Promise<AlarmCountLevelModel[]> {
  return request({
    url: "/alarm/countByLevel",
    method: "get",
    params,
  });
}
// 根据告警类型统计
export function alarmCountByTypeApi(params: { startTime: string; endTime: string }): Promise<AlarmCountTypeModel[]> {
  return request({
    url: "/alarm/dayCountByType",
    method: "get",
    params,
  });
}
// 根据告警根类型统计
export function alarmCountByRootTypeApi(params: { startTime: string; endTime: string }): Promise<AlarmCountTypeModel[]> {
  return request({
    url: "/alarm/countByRootType",
    method: "get",
    params,
  });
}
// 当天告警统计
export function alarmCurrentTotalApi(): Promise<AlarmCurrentTotalModel> {
  return request({
    url: "/alarm/today",
    method: "get",
  });
}
