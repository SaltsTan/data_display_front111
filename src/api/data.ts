import request from "@/utils/request";
import { DataModel } from "@/api/dataType";


/**
 * 数据查询
 * @param data
 */
export function datqQuery(data: any): Promise<PageResult<DataModel[]>> {
  return request({
    url: "/basic/basicData/dataQuery",
    method: "get",
    params: data,
  });
}


/**
 * 时间点查询
 * @param data
 */
export function timeQuery(channels: String,pageNo: number,pageSize: number): Promise<PageResult<String[]>> {
    const params = {
        channels: channels,
        pageNo: pageNo??1,
        pageSize: pageSize??20,
    }
    return request({
    url: "/basic/basicData/timeQuery",
    method: "get",
    params: params,
  });
}


export function getDefaultTime(paitiNo: String): Promise<DataModel[]> {
    const params = {
        paitiNo: paitiNo
    }
    return request({
    url: "/basic/basicDefaultValue/getDefaultTime",
    method: "get",
    params: params,
  });
}
export function updateDefaultTime(data: any): Promise<DataModel[]> {
    return request({
    url: "/basic/basicDefaultValue/updateDefaultTime",
    method: "post",
    data: data,
  });
}


export function setCount(count: Number): Promise<DataModel[]> {
    return request({
    url: "/basic/basicSetting/setCount",
    method: "post",
    params: {avgCount: count},
  });
}

export function getCount(): Promise<DataModel[]> {
    return request({
    url: "/basic/basicSetting/count",
    method: "get",
  });
}