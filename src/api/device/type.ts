export interface DevicePageQueryParam extends PageQuery, DeviceFormModel {}

export interface DeviceFormModel {
  buildingId?: string;
  carportStatus?: number;
  createBy?: string;
  createDept?: string;
  createTime?: string;
  description?: string;
  deviceAmount?: number;
  deviceBrand?: string;
  deviceBrand_dictText?: string;
  deviceCategory?: string;
  deviceCategoryCode?: string;
  deviceCategory_dictText?: string;
  deviceCategoryIcon?: string;
  deviceCategoryMapDisPlay?: string;
  deviceCoordinate?: string | number | number[];
  deviceDataType?: string;
  deviceDataType_dictText?: string;
  deviceDate?: string;
  deviceIp?: string;
  deviceModel?: string;
  devicePort?: string;
  deviceProtocol?: string;
  deviceSn?: string;
  deviceUse?: string | string[];
  deviceUse_dictText?: string;
  domainId?: string;
  domainId_dictText?: string;
  doorStatus?: number;
  facilityOrDevice?: string;
  facilityOrDevice_dictText?: string;
  fireDeviceSn?: string;
  hikIndexCode?: string;
  iccDeviceChannelNo?: string;
  iccDeviceNo?: string;
  id?: string;
  inOrOutside?: string;
  inOrOutside_dictText?: string;
  iotTerminalId?: number;
  isDeleted?: number;
  ivsDeviceCode?: string;
  lastRepairDate?: string;
  location?: string;
  name?: string | null;
  online?: string;
  online_dictText?: string;
  platform?: string;
  status?: number;
  tongfDoorId?: string;
  updateBy?: string;
  updateTime?: string;
  waterAssetNo?: string;
  waterDeviceNo?: string;
  deviceRefLevel?: string | null | undefined;
  deviceRefType?: string | null | undefined;
  isDisabled?: boolean | null | undefined;
  drawType?: string | number;
  position?: string | string[] | number[];
  longitude?: number | string;
  latitude?: number | string;
  busExtDeviceChannelNo?: string;
  busExtDeviceNo?: string;
}

export interface DeviceExtendItem {
  createBy?: string;
  createTime?: string;
  deviceId?: string;
  extra1?: string;
  extra2?: string;
  id?: string;
  propertyId?: string;
  updateBy?: string;
  updateTime?: string;
  value?: string;
}

export interface DeviceFullModel {
  device: DeviceFormModel;
  extendedList?: DeviceExtendItem[];
  deviceCategoryName?: string;
}

/**
 * 设备故障查询参数
 */
export interface DeviceFaultQuery extends PageQuery {
  disposalPersonName?: null; // 故障处理人
  deviceFaultType?: null; // 故障类型
  recordAuditStatus?: null | number | string; // 状态
  disposalStartTime?: null; // 开始时间
  disposalFinishTime?: null; // 结束时间
  deviceId: null | string | number;
}

/**
 * 设备关联
 */
export interface DeviceRefQuery extends PageQuery {
  deviceParentId?: string;
}

/**
 * 摄像机树结构
 */
export interface CameraItem {
  id: number | string;
  name: string;
  parentId: string;
  sort: number;
  type: string;
  children: string | null | CameraItem[];
  deviceCode: string;
  ivsCameraCode: string;
  deviceCategory: string; // 摄像机类型
  currentIndex: number; // 当前播放的索引
  backList: any[]; // 录像列表
  isOnline: number | null; // 在线状态
}

/**
 * 流地址方式实时预览
 */
export interface RealByUrlOpts {
  rtspURL: string;
  wsURL?: string;
  channelId?: string;
  selectIndex?: string;
  playerAdapter?: string;
  channelData?: any;
  streamType?: number;
}

/**
 * 流地址方式录像回放
 */
export interface RecordByUrlOpts {
  rtspURL?: string;
  wsURL?: string;
  channelId?: string;
  selectIndex?: string;
  playerAdapter?: string;
  startTime?: string;
  endTime?: string;
  channelData?: any;
  records?: any[];
}

export interface FloorIndoorModel {
  alarmLevel: string;
  coordinate: string;
  createBy: string;
  createDept: string;
  createTime: string;
  dataCount: number;
  description: string;
  domainName: string;
  domainShape: string;
  domainUse: string;
  id: string;
  inOrOutside: number;
  isDeleted: number;
  isForbidden: number;
  mapCenterPoint: string;
  mapServiceUrl: string;
  parentId: string;
  radius: number;
  sort: number;
  status: number;
  subList: FloorIndoorModel[];
  updateBy: string;
  updateTime: string;
}

export interface FloorDeviceModel {
  buildingId: string;
  createBy: string;
  createDept: string;
  createTime: string;
  description: string;
  deviceAmount: number;
  deviceBrand: string;
  deviceCategory: string;
  deviceCategoryIcon: string;
  deviceCategoryMapDisPlay: string;
  deviceCoordinate: string;
  deviceDataType: string;
  deviceDate: string;
  deviceIp: string;
  deviceModel: string;
  devicePort: string;
  deviceProtocol: string;
  deviceSn: string;
  deviceUse: string;
  domainId: string;
  doorStatus: number;
  drawType: number;
  facilityOrDevice: string;
  iccDeviceChannelNo: string;
  iccDeviceNo: string;
  id: string;
  inOrOutside: number;
  isDeleted: number;
  lastRepairDate: string;
  location: string;
  name: string;
  online: string;
  platform: string;
  status: number;
  updateBy: string;
  updateTime: string;
}

export interface DeviceFaultPageParams extends PageQuery {
  alarmId?: string;
  createBy?: string;
  createDept?: string;
  createTime?: string;
  deviceFaultCode?: string;
  deviceFaultType?: string;
  deviceId?: string;
  disposalFinishTime?: string;
  disposalPersonName?: string;
  disposalStartTime?: string;
  failureCause?: string;
  faultDescription?: string;
  faultInfoSource?: string;
  faultSolution?: string;
  handlePersonId?: string;
  id?: string;
  isDeleted?: number;
  maintainId?: string;
  recordAuditStatus?: number;
  remark?: string;
  status?: number;
  updateBy?: string;
  updateTime?: string;
  workOrderId?: string;
}

export interface DeviceFaultModel {
  alarmId: string;
  createBy: string;
  createDept: string;
  createTime: string;
  device: string;
  deviceFaultCode: string;
  deviceFaultType: string;
  deviceFaultTypeName: string;
  deviceId: string;
  deviceName: string;
  disposalFinishTime: string;
  disposalPersonName: string;
  disposalStartTime: string;
  failureCause: string;
  failureCauseName: string;
  faultDescription: string;
  faultInfoSource: string;
  faultInfoSourceName: string;
  faultSolution: string;
  handlePersonId: string;
  id: string;
  isDeleted: number;
  maintainId: string;
  recordAuditStatus: number;
  remark: string;
  staffName: string;
  status: number;
  updateBy: string;
  updateTime: string;
  workOrderId: string;
  recordAuditStatus_dictText?: string;
}

export interface DeviceOnlineCountModel {
  deviceCategory: string;
  deviceCategory_dictText?: string;
  offlineCount: number;
  onlineCount: number;
  label?: string;
  total: number;
}
