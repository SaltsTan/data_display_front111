import { DeviceFormModel } from "@/api/device/type";

export interface DomainTreeParams {
  domainUse?: string;
  isForbidden?: number;
}
export interface CoordinateModel {
  latitude: number;
  longitude: number;
  isCenter: boolean;
}
export interface DomainModel {
  coordinate?: string | CoordinateModel[] | any;
  createBy?: string;
  createDept?: string;
  createTime?: string;
  description?: string;
  domainName?: string;
  domainShape?: string;
  domainUse?: string;
  id?: string;
  inOrOutside?: number | string;
  isDeleted?: number;
  isForbidden?: number;
  mapCenterPoint?: string;
  mapServiceUrl?: string;
  parentId?: string;
  radius?: number;
  sort?: number;
  status?: number;
  updateBy?: string;
  updateTime?: string;
  lineList?: (number | string)[][];
  center?: (string | number)[] | string;
  drawColor?: string;
}

export interface DomainTreeModel extends DomainModel {
  children: DomainTreeModel[];
}
export interface DeviceDomainTreeParams {
  deviceCategory?: string;
  deviceUse?: string;
  domainUse?: string;
  isForbidden?: string;
}

export interface DomainDeviceList {
  deviceList: DeviceFormModel[];
  domain: DomainModel;
}
