export interface VehicleFormModel {
  carNum?: string;
  carType?: string;
  id?: string;
  memo?: string;
  orgId?: string;
  ownerId?: string;
  picture?: string;
  plateColor?: string;
  vehicleBrand?: string;
  vehicleColor?: string;
  authRegionList: RegionCertificateModel[];
  parkingLotCodeList?: string[];
  gatePassId: string;
  ownerName: string;
  ownerPhoto?: string;
  customNo?: string;
  [key: string]: any; // 其他可能的动态属性
}
export interface RegionCertificateModel {
  code: string;
  id: string;
  name: string;
}
/**
 * 车辆超速信息
 */
export interface VehicleSpeedModel {
  id?: string;
  createTime?: string;
  plateNum?: string;
  vehicleId?: string;
  deviceId?: string;
  deviceName?: string;
  ownerId?: string;
  ownerName?: string;
  orgId?: string;
  orgName?: string;
  telNo?: string;
  speedingCapture?: string;
  remark?: string;
  handleStatus?: string | number;
  handleTime?: string;
  handlerId?: string;
  happenDomainId?: string;
  happenDomainName?: string;
  [key: string]: any; // 其他可能的动态属性
}

export interface RegionModel {
  accessType?: number;
  createBy?: string;
  createDept?: string;
  createTime?: string;
  gatePassId?: string;
  id?: string;
  isDeleted?: number;
  parentDeviceId: string;
  regionCode: string;
  regionName: string;
  status?: number;
  updateBy?: string;
  updateTime?: string;
}

export interface PassPageModel {
  createTime?: string;
  id: string | undefined;
  name: string;
  otherId?: string;
  regionList: RegionModel[];
  authRegionList?: RegionCertificateModel[];
  parkingLotCodeList?: string[];
  remark?: string;
  sortNo?: number;
}

export interface PassPageParams extends PageQuery {
  accessType?: number | null;
  deviceIdList?: string[];
  name?: string;
}

export interface VehicleCountModel {
  inCount: number;
  outCount: number;
}

/**车辆白名单 */
export interface VehicleWhiteModel {
  id?: string;
  createBy?: string;
  createTime?: string;
  createDept?: string;
  updateBy?: string;
  updateTime?: string;
  status?: string;
  isDeleted?: string;
  plateNum?: string;
  ownerName?: string;
  ownerTel?: string;
  remark?: string;
  [key: string]: any; // 其他可能的动态属性
}

export interface VehicleInOutCountModel {
  date: string;
  deviceId: string;
  deviceName: string;
  inCount: number;
  outCount: number;
  plateNum: string;
}

export interface VehicleInOutCountCardModel {
  gatePassId: string;
  gatePassName: string;
  inCount: number;
  outCount: number;
}
export interface VehicleCountCardModel {
  gatePassId: string;
  gatePassId_dictText: string;
  count: number;
}
