import request from "@/utils/request";
import { PersonFormModel, PersonBlackListFormModel, DevicePersonInOutCountModel, DevicePersonAccessFrequencyModel, PersonCountModel } from "@/api/person/type";

/**
 * 获取人员列表
 * @param data
 */
export function personPageApi(data: any): Promise<PageResult<[]>> {
  return request({
    url: "/person/page",
    method: "post",
    data,
  });
}
/**
 * 获取人员列表
 * @param params
 */
export function personListApi(params: any): Promise<PageResult<PersonFormModel[]>> {
  return request({
    url: "/person/list",
    method: "get",
    params,
  });
}

/**
 * 添加人员
 * @param data
 */
export function personAddApi(data: any) {
  return request({
    url: "/person/add",
    method: "post",
    data,
  });
}

/**
 * 修改人员
 * @param data
 */
export function personEditApi(data: any) {
  return request({
    url: "/person/edit",
    method: "put",
    data,
  });
}

/**
 * 批量删除人员
 * @param ids
 */
export function personDeleteApi(ids: string) {
  return request({
    url: `/person/${ids}`,
    method: "delete",
  });
}

/**
 * 人员类型统计
 */
export function personTypeStatusApi() {
  return request({
    url: "/person/personTypeSta",
    method: "get",
  });
}
/**
 * 获取所有人员
 */
export function getFullListApi(params: any): Promise<PersonFormModel[]> {
  return request({
    url: "/person/fullList",
    method: "get",
    params,
  });
}

/**
 * 人员授权接口
 * @param data
 */
export function personAuthApi(data: any): Promise<any[]> {
  return request({
    url: "/person/personAuth",
    method: "post",
    data,
  });
}

/**
 * 授权记录追溯接口
 * @param data
 */
export function authTimeLineApi(data: any): Promise<any[]> {
  return request({
    url: "/authRecord/timeline",
    method: "post",
    data,
  });
}

/**
 * 获取人员授权通道集合
 * @param id
 */
export function authListApi(id: string): Promise<any[]> {
  return request({
    url: `/person/personAuth/${id}`,
    method: "get",
  });
}

/**
 * 授权记录分页查询接口
 * @param data
 */
export function authRecordApi(data: any): Promise<PageResult<[]>> {
  return request({
    url: "/authRecord/page",
    method: "post",
    data,
  });
}
/**
 * 授权状态刷新
 * @param id
 */
export function authRefreshApi(id: string) {
  return request({
    url: `/authRecord/refresh/${id}`,
    method: "get",
  });
}
/**
 * 获取人员通行记录
 * @param params
 */
export function personAccessRecordPageApi(params: any): Promise<PageResult<[]>> {
  return request({
    url: "/personAccessRecord/accessRecordPage",
    method: "get",
    params,
  });
}
/**
 * 大华门禁控制
 * @param data
 */
export function accessControlApi(data: any) {
  return request({
    url: "/personAccessRecord/command",
    method: "post",
    data,
  });
}

/**
 * 人员通行总人数统计
 */
export function accessCountApi(): Promise<any[]> {
  return request({
    url: "/personAccessRecord/todayComeInCount",
    method: "post",
  });
}

/**
 * 移除授权
 * @param data
 */
export function removeAuthApi(data: any): Promise<any[]> {
  return request({
    url: "/person/removeAuth",
    method: "delete",
    data,
  });
}

/**
 * 人员黑名单-分页
 */
export function blackListPersonPageApi(params: any): Promise<PageResult<PersonBlackListFormModel[]>> {
  return request({
    url: "/blacklist/person/page",
    method: "get",
    params,
  });
}

/**
 * 人员门禁通行频次查询
 * @param personId
 * @param params
 */
export function accessFrequencyApi(personId: string, params: any): Promise<any[]> {
  return request({
    url: `/personAccessRecord/frequency/${personId}`,
    method: "get",
    params,
  });
}
// 按天获取门禁进出数
export function personDayInOutCountApi(params: { startTime: string; endTime: string }): Promise<DevicePersonInOutCountModel[]> {
  return request({
    url: "/personAccessRecord/getPersonInOutCount/day",
    method: "get",
    params,
  });
}
// 按小时获取当前天门禁进出数
export function personHourInOutCountApi(params: { startTime: string; endTime: string }): Promise<DevicePersonInOutCountModel[]> {
  return request({
    url: "/personAccessRecord/getPersonInOutCount/hour",
    method: "get",
    params,
  });
}
// 人员门禁通行次数根据设施查询
export function personFacilityInOutCountApi(params: { startTime: string; endTime: string }): Promise<DevicePersonInOutCountModel[]> {
  return request({
    url: "/personAccessRecord/inOutCountByFacility",
    method: "get",
    params,
  });
}
// 人员门禁通行频次根据人员类型查询
export function personTypeInOutCountApi(params: { startTime: string; endTime: string }): Promise<DevicePersonAccessFrequencyModel[]> {
  return request({
    url: "/personAccessRecord/inOutCountByPersonType",
    method: "get",
    params,
  });
}
/**
 * 人员根据人员类型统计数量
 * @param params
 */
export function personCountByTypeApi(params: { startTime: string; endTime: string }): Promise<PersonCountModel[]> {
  return request({
    url: `/person/personTypeSta`,
    method: "get",
    params,
  });
}
