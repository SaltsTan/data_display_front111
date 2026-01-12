export interface LineQueryParams {
  deptId: string;
  lineName: string;
  deptName?: string;
}
export interface LineFormModel {
  deptId: string;
  deptName: string;
  id: string;
  lineId?: number;
  lineName: string;
  mapId?: string;
  pointList?: PointModel[];
  pointMapList: PointMapModel[];
  linePoints?: any[];
  syncTime?: string;
  mapColor: string;
}

export interface PointModel {
  id: string;
  latitude: string;
  longitude: string;
  mapId: string;
  pointName: string;
  pointNo: string;
  deptId?: string;
  deptName?: string;
  lineId?: string;
  lineName?: string;
}
export interface PointMapModel {
  latitude: number;
  lineId: string;
  longitude: number;
}

export interface ClockinModel {
  id: string;
  patrolTime: string;
  deviceNumber: string;
  deviceName: string;
  pointCard: string;
  pointName: string;
  deptNo: string;
  eventNum: number;
  uploadTime?: string;
  syncTime?: string;
  deptId?: string;
  deptName?: string;
  pointId?: string;
}
// 打卡记录参数
export interface RecordPageParams extends PageQuery {
  deptId: string;
  endTime: string;
  lineId: string;
  pointId: string;
  startTime: string;
  deptName?: string;
}
