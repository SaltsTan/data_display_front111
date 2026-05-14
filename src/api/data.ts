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
export function getFactorValue(paitiNo: String): Promise<DataModel[]> {
  const params = {
    paitiNo: paitiNo
  }
  return request({
    url: "/basic/basicDefaultValue/getFactor",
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

export function updateFactor(data: any): Promise<DataModel[]> {
  return request({
    url: "/basic/basicDefaultValue/updateFactor",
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

/**
 * 【新增】后端计算形变数据
 * @param rowBodyNo 排体号
 * @param time1 时间点 1
 * @param time2 时间点 2
 */
export function calculateDeformation(data: {
  rowBody: string;
  time1: string;
  time2: string;
}): Promise<any> {
  return request({
    url: "/deformation/calculateSingle",
    method: "post",
    data: data,
  });
}

/**
 * 【新增】形变数据点类型
 */
export interface SensorDataPoint {
  x: number;      // X 坐标（垂直河道方向）
  y: number;      // Y 坐标（河道方向）
  strain: number; // 微应变 (με)
  deformation: number; // 形变 (mm)
  channel: string;     // 通道名称
  pointIndex: number;  // 点位索引
}

// ==================== 排体变形可视化 (曲面) 相关 ====================

/**
 * 曲面网格数据传输对象
 */
export interface SurfaceMeshVO {
  rowBody: string;
  gridWidth: number;
  gridHeight: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  zGrid: number[][];
  largeULeft: number[][];
  largeURight: number[][];
  largeUBottom: number[][];
  smallULeft: number[][];
  smallURight: number[][];
  smallUBottom: number[][];
  hasBrokenCable: boolean;
  ghostCableIndices: number[];
}

/**
 * 曲面计算请求参数
 */
export interface SurfaceRequest {
  time1: string;
  time2: string;
  rowBody?: string;
}

/**
 * 获取单个排体的曲面网格数据
 */
export function getSurfaceSingle(data: SurfaceRequest): Promise<SurfaceMeshVO> {
  return request({
    url: "/surface/segmented/single",
    method: "post",
    data: data,
  });
}

/**
 * 获取全部排体(19~25)的曲面网格数据
 */
export function getSurfaceAll(data: { time1: string; time2: string }): Promise<Record<string, SurfaceMeshVO>> {
  return request({
    url: "/surface/segmented/all",
    method: "post",
    data: data,
  });
}
