import { DeviceFormModel, FloorDeviceModel } from "@/api/device/type";
import { DomainModel } from "@/api/domain/type";

export interface AlarmModel {
  alarmContent: string;
  alarmExtends?: AlarmExtendModel[];
  alarmHandleDescription: string;
  alarmHandlePerson: string;
  alarmHandlePerson_dictText?: string;
  alarmHandleResult: number;
  alarmHandleStatus: number;
  alarmHandleStatus_dictText?: string;
  alarmHandleTime: string;
  alarmLevel: string;
  alarmPicture: string;
  alarmTime: string;
  alarmType: string;
  alarmTypePrefix: string;
  alarmType_dictText: string;
  alarmVideo: string;
  alarmVideoUrl: string;
  backRecords?: any;
  blackListId: string;
  blackUrl: string;
  buildingCoordinate: string;
  coordinate: string | string[] | number[];
  createBy: string;
  createDept: string;
  createTime: string;
  device: DeviceFormModel;
  deviceCategoryCode: string;
  deviceId: string;
  gdCoordinate: string;
  gtAlarmRecordId: string;
  iccAlarmCode: string;
  id: string;
  isDeleted?: number;
  isMatchBack?: boolean;
  isMatchReal?: boolean;
  processList?: ProcessModel[];
  realVideoChannelNo?: string;
  status: number;
  updateBy: string;
  updateTime: string;
  domain?: DomainModel;
  alarmCount?: number;
  position?: number[] | string[];
  alarmPictureList?: string[];
  extend: string;
}
export interface ProcessModel {
  content: string;
  handleTime: string;
}
export interface AlarmExtendModel {
  alarmId: string;
  createBy: string;
  createTime: string;
  id: string;
  propertyId: string;
  updateBy: string;
  updateTime: string;
  value: string;
}
export interface AlarmQueryParams extends PageQuery {
  alarmContent?: string;
  alarmHandleDescription?: string;
  alarmHandlePerson?: string;
  alarmHandleResult?: number;
  alarmHandleStatus?: number;
  alarmHandleTime?: string;
  alarmLevel?: string;
  alarmLevelExclude?: string;
  alarmPicture?: string;
  alarmTime?: string;
  alarmType?: string;
  alarmTypeList?: string | string[];
  blackListId?: string;
  blackUrl?: string;
  createBy?: string;
  createDept?: string;
  createTime?: string;
  deviceId?: string;
  deviceIp?: string;
  devIds?: string[];
  endTime?: string;
  gtAlarmRecordId?: string;
  iccAlarmCode?: string;
  id?: string;
  inOrOutside?: number;
  isDeleted?: number;
  startTime?: string;
  status?: number;
  updateBy?: string;
  updateTime?: string;
}

export interface AlarmFloorModel {
  count: number;
  domain: DomainModel;
  lastAlarmInfo: AlarmModel;
}

export interface AlarmIndoorParams {
  domainId: string;
  alarmLevel: string;
  alarmTypeList: string[];
}

export interface AlarmFloorParams {
  floorId: string;
  alarmLevel: string;
  alarmTypeList: string[];
}
export interface AlarmFloorQueryParams {
  alarmLevel: string;
  alarmType: string;
}

export interface FloorAlarmListModel {
  alarmList: AlarmModel[];
  deviceList: FloorDeviceModel[];
}

export interface AlarmCommitModel {
  alarmId: string;
  desc: string;
  resultCode: string;
}

export interface AlarmCountLevelModel {
  count: number;
  levelKey: number;
  levelName: string;
}

export interface AlarmCountTypeModel {
  code: number;
  count: string;
  date: string;
  code_dictText: string;
}
// 今日告警处理总数
export interface AlarmCurrentTotalModel {
  beingProcessedCount: number;
  pendingCount: number;
  processedCount: number;
}
