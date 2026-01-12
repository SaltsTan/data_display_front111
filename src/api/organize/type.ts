export interface OrgFormModel {
  orgName?: string;
  orgPath?: string;
  supIccId?: string;
  parentOrgIndexCode?: string;
  extNo?: string;
  orgIndexCode?: string | null;
  parentOrgName?: string | null;
  iccId?: string;
  orgNo?: string;
  id?: string;
  children?: OrgFormModel[];
  [key: string]: any; // 其他可能的动态属性
}
