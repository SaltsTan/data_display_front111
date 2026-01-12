import request from "@/utils/request";
import {
  PassPageModel,
  PassPageParams,
  RegionCertificateModel,
  VehicleCountCardModel,
  VehicleCountModel,
  VehicleFormModel,
  VehicleInOutCountCardModel,
  VehicleInOutCountModel,
  VehicleSpeedModel,
  VehicleWhiteModel,
} from "@/api/vehicle/type";
/**
 * 车辆列表分页
 * @param data
 */
export function vehiclePageApi(data: any): Promise<PageResult<VehicleFormModel[]>> {
  return request({
    url: "/vehicle/page",
    method: "post",
    data,
  });
}

/**
 * 查询所有车辆
 * @param data
 */
export function vehicleListApi(data: any): Promise<VehicleFormModel[]> {
  return request({
    url: "/vehicle/list",
    method: "post",
    data,
  });
}
/**
 * 新增车辆
 * @param data
 */
export function vehicleAddApi(data: VehicleFormModel): Promise<any> {
  return request({
    url: "/vehicle/add",
    method: "post",
    data,
  });
}

/**
 * 编辑车辆
 * @param data
 */
export function vehicleEditApi(data: VehicleFormModel): Promise<any> {
  return request({
    url: "/vehicle/edit",
    method: "put",
    data,
  });
}

/**
 * 删除车辆
 * @param ids
 */
export function vehicleDeleteApi(ids: string): Promise<any> {
  return request({
    url: `/vehicle/${ids}`,
    method: "delete",
  });
}

/**
 * 查询车辆详情
 * @param id
 */
export function vehicleDetailApi(id: string): Promise<any> {
  return request({
    url: `/vehicle/${id}`,
    method: "post",
  });
}
/**
 * 车辆通行记录列表分页
 * @param params
 */
export function vehicleAccessRecordPageApi(params: any): Promise<PageResult<[]>> {
  return request({
    url: "/vehicle/accessRecordPage",
    method: "get",
    params,
  });
}

/**
 * 车辆道闸控制
 * @param data
 */
export function vehicleAccessControlApi(data: any): Promise<any> {
  return request({
    url: "/device/sluiceControl",
    method: "post",
    data,
  });
}

/**
 * 车辆道闸全开
 * @param code
 */
export function vehicleOpenGateApi(code: string): Promise<any> {
  return request({
    url: `/device/openGate/${code}`,
    method: "get",
  });
}
/**
 * 车辆道闸恢复
 * @param code
 */
export function vehicleCloseGateApi(code: string): Promise<any> {
  return request({
    url: `/device/closeGate/${code}`,
    method: "post",
  });
}

/**
 * 停车场列表
 */
export function parkingLotApi(): Promise<RegionCertificateModel[]> {
  return request({
    url: "/vehicle/parkingLot",
    method: "get",
  });
}

/**
 * 车辆授权
 * @param data
 */
export function vehicleAuthAddApi(data: any): Promise<any> {
  return request({
    url: "/vehicle/auth",
    method: "post",
    data,
  });
}

/**
 * 查询车辆授权详情
 * @param id
 */
export function vehicleAuthDetailApi(id: string): Promise<[]> {
  return request({
    url: `/vehicle/auth/${id}`,
    method: "get",
  });
}

/**
 * 车辆超速记录分页查询
 * @param params
 */
export function vehicleSpeedApi(params: any): Promise<PageResult<[]>> {
  return request({
    url: "/vehicleSpeed/page",
    method: "get",
    params,
  });
}

/**
 * 车辆超速记录详情分页查询
 * @param params
 */
export function vehicleSpeedInfoApi(params: any): Promise<PageResult<VehicleSpeedModel[]>> {
  return request({
    url: "/vehicleSpeed/info/page",
    method: "get",
    params,
  });
}

/**
 * 车辆超速处理
 * @param data
 */
export function vehicleSpeedHandleApi(data: any): Promise<any> {
  return request({
    url: "/vehicleSpeed/handle",
    method: "post",
    data,
  });
}
// 获取证件区域分页数据
export function gatePassPageApi(data: PassPageParams): Promise<PageResult<PassPageModel[]>> {
  return request({
    url: "/vehicle/gatePass/page",
    method: "POST",
    data,
  });
}

export function allGatePassApi(): Promise<PassPageModel[]> {
  return request({
    url: `/vehicle/gatePass/list`,
    method: "get",
  });
}
export function addGatePassApi(data: PassPageModel) {
  return request({
    url: "/vehicle/gatePass",
    method: "post",
    data,
  });
}

export function updateGatePassApi(data: PassPageModel) {
  return request({
    url: "/vehicle/gatePass",
    method: "put",
    data,
  });
}

export function deletePassApi(idList: string[]) {
  return request({
    url: "/vehicle/gatePass",
    method: "delete",
    data: idList,
  });
}

export function vehicleAccessCountApi(time?: string): Promise<VehicleCountModel> {
  return request({
    url: `/vehicle/todayCount`,
    method: "get",
    params: {
      time,
    },
  });
}

/**车辆白名单-分页 */
export function vehicleWhiteListPageApi(params: any): Promise<PageResult<VehicleWhiteModel[]>> {
  return request({
    url: "/vehicle/whiteList/page",
    method: "get",
    params,
  });
}

/**车辆白名单-添加or修改 */
export function addVehicleWhiteListAddOrUpdateApi(data: VehicleWhiteModel): Promise<any> {
  return request({
    url: "/vehicle/whiteList/addOrUpdate",
    method: "post",
    data,
  });
}

/**
 * 车辆白名单-批量删除
 * @param ids
 */
export function vehicleWhiteListRemoves(ids: string): Promise<any> {
  return request({
    url: `/vehicle/whiteList/remove/${ids}`,
    method: "post",
  });
}

/**
 * 获取车主其它车辆授权时间
 * @param ownerId
 */
export function personCarTimeApi(ownerId: string): Promise<any> {
  return request({
    url: `/vehicle/getPersonCarTime/${ownerId}`,
    method: "get",
  });
}

/**
 * 根据车辆证件类型统计进出数量
 * @param params
 */
export function vehicleInOutCountByCardApi(params: { startTime: string; endTime: string }): Promise<VehicleInOutCountCardModel[]> {
  return request({
    url: `/vehicle/getVehicleInOutCountByCard`,
    method: "get",
    params,
  });
}

/**
 * 车辆根据证件类型统计数量
 * @param params
 */
export function vehicleCountByCardApi(params: { startTime: string; endTime: string }): Promise<VehicleCountCardModel[]> {
  return request({
    url: `/vehicle/getVehicleCountByCard`,
    method: "get",
    params,
  });
}

/**
 * 车辆通行次数根据天查询
 * @param params
 */
export function vehicleInOutCountByDayApi(params: { startTime: string; endTime: string }): Promise<VehicleInOutCountModel[]> {
  return request({
    url: `/vehicle/inOutCountByDay`,
    method: "get",
    params,
  });
}

export function vehicleInOutCountByHourApi(params: { startTime: string; endTime: string }): Promise<VehicleInOutCountModel[]> {
  return request({
    url: `/vehicle/inOutCountByHour`,
    method: "get",
    params,
  });
}

export function vehicleInOutCountByFacilityApi(params: { startTime: string; endTime: string }): Promise<VehicleInOutCountModel[]> {
  return request({
    url: `/vehicle/inOutCountByFacility`,
    method: "get",
    params,
  });
}
