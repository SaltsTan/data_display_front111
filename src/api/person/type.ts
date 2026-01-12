export interface PersonFormModel {
  personType?: string;
  name?: string;
  orgId?: string;
  phoneNo?: string;
  certificateType?: string;
  certificateNo?: string;
  picLocalUrl?: string;
  id?: string;
  status?: number;
  isDeleted?: string;
  gender?: string;
  jobNo?: string;
  photoIndexCode?: string;
  picUri?: string;
  serverIndexCode?: string;
  iccPersonId?: string;
  iccPersonCode?: string;
  birthday?: string;
  posCode?: string;
  orgId_dictText?: string;
  certificateType_dictText?: string;
  personType_dictText?: string;
  dataFrom?: number;
  isAuth?: boolean;
  [key: string]: any; // 其他可能的动态属性
}

/** 人员黑名单 */
export interface PersonBlackListFormModel {
  id?: string;
  idCardNo?: string;
  name?: string;
  optTime?: string;
  orgName?: string;
  phoneNo?: string;
  remark?: string;
  status?: string;
  [key: string]: any; // 其他可能的动态属性
}

export interface DevicePersonInOutCountModel {
  date: string;
  deviceId: string;
  doorName: string;
  inCount: number;
  outCount: number;
}

export interface DevicePersonAccessFrequencyModel {
  personType: string;
  personTypeName: string;
  inCount: number;
  outCount: number;
}
export interface PersonCountModel {
  personType: string;
  personType_dictText: string;
  count: number;
}
export interface InOutModel {
  in: number;
  out: number;
  key?: string;
  label?: string;
}

export interface CountModel {
  count: number;
  key?: string;
  label?: string;
}
