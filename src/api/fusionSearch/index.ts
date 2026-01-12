import request from "@/utils/request";

/**
 * 机动车检索
 * @param data
 */
export function searchCarApi(data: any): Promise<any> {
  return request({
    url: "/integrateSearch/car",
    method: "post",
    data,
  });
}
/**
 * 机动车检索数量
 * @param data
 */
export function searchCarCountApi(data: any): Promise<any> {
  return request({
    url: "/integrateSearch/car/count",
    method: "post",
    data,
  });
}
/**
 * 人员车辆信息接口
 * @param personId
 */
export function searchPersonCarInfoApi(personId: string): Promise<any> {
  return request({
    url: `/integrateSearch/carInfo/${personId}`,
    method: "post",
  });
}

/**
 * 人脸检索
 * @param data
 */
export function searchPersonApi(data: any): Promise<any> {
  return request({
    url: "/integrateSearch/person",
    method: "post",
    data,
  });
}

/**
 * 人员数量
 * @param data
 */
export function searchPersonCountApi(data: any): Promise<any> {
  return request({
    url: "/integrateSearch/personCount",
    method: "post",
    data,
  });
}

/**
 * 图片检索
 * @param data
 */
export function photoSearchApi(data: any): Promise<any> {
  return request({
    url: "/integrateSearch/photo",
    method: "post",
    data,
  });
}
