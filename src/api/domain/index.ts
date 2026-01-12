import request from "@/utils/request";
import { DomainDeviceList, DomainModel, DomainTreeModel, DomainTreeParams } from "./type";
// 区域分类树形结构
export function getDomainTree(params: DomainTreeParams): Promise<DomainTreeModel[]> {
  return request({
    url: "/domain/list",
    method: "get",
    params,
  });
}
export function domainDeviceTree(params: any) {
  return request({
    url: "/domain/device/list",
    method: "get",
    params,
  });
}
/**
 * 根据区域ID获取区域信息以及下面的设备列表
 */
export function domainInfoApi(domainId: string): Promise<DomainDeviceList> {
  return request({
    url: `/domain/${domainId}`,
    method: "get",
  });
}
/**
 * 新增区域
 * @param data
 */
export function createDomain(data: DomainModel) {
  return request({
    url: "/domain/addDomain",
    method: "post",
    data,
  });
}

/**
 * 修改区域
 * @param data
 */
export function updateDomain(data: DomainModel) {
  return request({
    url: "/domain/updateDomain",
    method: "post",
    data,
  });
}

/**
 * 通过ID删除区域
 * @param domainId
 */
export function deleteDomain(domainId: string) {
  return request({
    url: `/domain/deleteDomain/${domainId}`,
    method: "delete",
  });
}
/**
 * 获取区域信息数据列表
 */
export function getDomainListApi(params: DomainModel): Promise<DomainModel[]> {
  return request({
    url: "/domain/getDomainList",
    method: "get",
    params,
  });
}
/**
 * 获取每个楼栋的告警信息
 */
export function alarmByFloor(params: any) {
  return request({
    url: "/alarm/getAlarmByFloor",
    method: "get",
    params,
  });
}

export function getDomainByUseApi(domainUse: string) {
  return request({
    url: `/domain/listByUse`,
    method: "get",
    params: { domainUse },
  });
}
