export interface SmsTemplateModel {
  id?: string;
  createBy?: string;
  createDept?: string;
  createTime?: string;
  isDeleted?: number;
  orgCode: string | string[];
  overSpeedKph: number;
  sendTarget: number | string;
  signature: string;
  status: number;
  templateCode: string;
  templateContent: string;
  templateName: string;
  updateBy?: string;
  updateTime?: string;
  violationCount: number;
  violationEvent: string | string[];
  whiteListEnabled: number | string;
  whiteListType: number | string;
  whiteListEnabled_dictText?: string;
  whiteListType_dictText?: string;
  violationEvent_dictText?: string;
  orgName?: string;
}

export interface SmsTemplatePageParams extends PageQuery, SmsTemplateModel {}

export interface SmsRecordModel {
  businessId: string;
  createBy?: string;
  createDept?: string;
  createTime: string;
  id?: string;
  isDeleted?: number;
  orgId: string | null;
  orgName: string | null;
  ownerId: string | null;
  ownerName: string | null;
  ownerTel?: string;
  plateNum: string;
  sendContent: string;
  sendReason: string;
  sendTime: string;
  speed: number;
  status: number;
  updateBy?: string;
  updateTime?: string;
  vehicleId: string;
}

export interface SmsRecordParams extends PageQuery {
  orgId?: string;
  orgName?: string;
  ownerId?: string;
  ownerName?: string;
  ownerTel?: string;
  plateNum?: string;
  sendContent?: string;
  sendReason?: string;
  sendTime?: string;
  speed?: number | undefined | null;
  status?: number | undefined | null;
}
