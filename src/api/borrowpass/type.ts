import { RegionCertificateModel } from "@/api/vehicle/type";

/**
 * 借道通行车辆登记记录
 */
export interface VehicleTempPassFormModel {
  driverName?: string;
  id?: string;
  driverTel?: string | number;
  cardValidEnd?: string;
  cardValidFrom?: string;
  driverIdCardNum?: string;
  driverLicenseUrl?: string;
  passValidEnd?: string;
  passValidFrom?: string;
  signatureStatus?: number;
  signatureFileUrl?: string;
  status?: number;
  vehicleLicenseUrl?: string;
  vehicleModel?: string;
  vehicleType?: string;
  approvedPassenger?: number;
  createBy: string;
  createDept: string;
  createTime: string;
  gatePassId: string;
  isDeleted: number;
  plateColor: string;
  plateNum: string;
  regionList: VehicleTempPassRegion[];
  regionListJson: string;
  updateBy: string;
  updateTime: string;
  vehicleColor: string;
  authRegionList?: RegionCertificateModel[];
  parkingLotCodeList?: string[];
  [key: string]: any;
}
export interface VehicleTempPassRegion {
  id: string;
  code: string;
  name: string;
}
/**
 * 借道通行车辆通行记录
 */
export interface VehicleTempPassAccessFormModel {
  ownerName?: string;
  id?: string;
  ownerContact?: string | number;
  status?: number;
  accessTime?: string;
  vehicleImageUrl?: string;
  deviceName?: string;
  plateNum?: string;
}

/**
 * 借道通行车辆超速黑名单
 */
export interface VehicleSpeedBlackListFormModel {
  plateNum?: string;
  id?: string;
  remark?: string;
  gatePassType?: number;
  status?: number;
  ownerName?: string;
  ownerTel?: string;
  businessCode?: string;
}
