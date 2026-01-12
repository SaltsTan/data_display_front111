import request from "@/utils/request";
import { VehicleControlDictModel, VehicleControlPageResult, VehicleControlTaskModel, VehicleControlTaskPageParams } from "@/api/vehicleControl/type";

/**
 * 车辆布控分页
 * @param params
 */
export function vehicleControlPageApi(params: VehicleControlTaskPageParams): Promise<VehicleControlPageResult<VehicleControlTaskModel[]>> {
  return request({
    url: "/vehicle/getCarSurveyPage",
    method: "get",
    params,
  });
}

/**
 * 车辆布控任务修改
 * @param data
 */
export function vehicleControlTaskUpdateApi(data: VehicleControlTaskModel) {
  return request({
    url: "/vehicle/updateCarSurvey",
    method: "post",
    data,
  });
}

/**
 * 新增车辆布控任务
 * @param data
 */
export function vehicleControlTaskAddApi(data: VehicleControlTaskModel) {
  return request({
    url: "/vehicle/createCarSurvey",
    method: "post",
    data,
  });
}

/**
 * 删除布控任务
 * @param idList
 */
export function vehicleControlTaskDeleteApi(idList: string[]) {
  return request({
    url: "/vehicle/deleteCarSurvey",
    method: "post",
    data: {
      idList,
    },
  });
}

/**
 * 批量布控
 * @param idList
 */
export function vehicleControlTaskDeployApi(idList: string[]) {
  return request({
    url: "/vehicle/enableCarSurvey",
    method: "post",
    data: {
      idList,
    },
  });
}
/**
 * 批量撤控
 * @param idList
 */
export function vehicleControlTaskReleaseApi(idList: string[]) {
  return request({
    url: "/vehicle/disableCarSurvey",
    method: "post",
    data: {
      idList,
    },
  });
}

/**
 * 获取车辆属性字典表
 */
export function getCarDictList(): Promise<VehicleControlDictModel> {
  return request({
    url: "/vehicle/getCarDict",
    method: "get",
  });
}
