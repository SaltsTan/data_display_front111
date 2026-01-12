import request from "@/utils/request";
import { VehicleSpeedBlackListFormModel, VehicleTempPassAccessFormModel, VehicleTempPassFormModel } from "@/api/borrowpass/type";

/**
 * 借道通行车辆登记记录分页
 */
export function vehicleTempPassPageApi(params: any): Promise<PageResult<VehicleTempPassFormModel[]>> {
  return request({
    url: "/vehicleTempPass/page",
    method: "get",
    params,
  });
}

/**
 * 借道通行车辆登记及修改
 */
export function vehicleTempPassAddOrEditApi(data: any): Promise<any> {
  return request({
    url: "vehicleTempPass/insertOrUpdate",
    method: "post",
    data,
  });
}

/**
 * 借到通行车辆通行记录分页
 */

export function vehicleTempPassAccessPageApi(params: any): Promise<VehicleTempPassAccessFormModel[]> {
  return request({
    url: "/vehicle/accessRecordPage",
    method: "get",
    params,
  });
}

/**
 * 黑名单分页
 */
export function blacklistPageApi(params: any): Promise<PageResult<VehicleSpeedBlackListFormModel[]>> {
  return request({
    url: "/blacklist/vehicle/page",
    method: "get",
    params,
  });
}

/**
 * 黑名单添加和移出
 */
export function blackListAddOrRemoveApi(data: any): Promise<any> {
  return request({
    url: "/blacklist/addOrRemove",
    method: "post",
    data,
  });
}

/**
 * 黑名单追溯记录
 * @param businessCode
 */
export function blackListRecordsLineApi(businessCode: string) {
  return request({
    url: `/blacklist/record/${businessCode}`,
    method: "get",
  });
}
/**
 * 车辆通行证类型
 */
export function passTypeListApi(): Promise<VehicleTempPassFormModel[]> {
  return request({
    url: `/vehicle/gatePass/list`,
    method: "get",
  });
}
/**
 * 车辆通行区域
 */
export function passAreaApi(id: string) {
  return request({
    url: `/vehicle/gatePass/${id}`,
    method: "get",
  });
}
