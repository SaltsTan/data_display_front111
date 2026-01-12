/**
 * 人员布控任务
 */
export interface DefenceTaskFormModel {
  chnId?: string[];
  groups?: string;
  name?: string;
  id?: string;
  minSimilarity?: number;
  status?: string;
}

/**
 * 人员布控库
 */
export interface DefenceGroupFormModel {
  groupDetail?: string;
  groupId?: string;
  groupName?: string;
  groupType?: string;
  groupType_dictText?: string;
  id?: string;
}

/**
 * 人员布控人员信息
 */
export interface DefencePersonFormModel {
  birthday?: string;
  cardId?: string;
  cardType?: string;
  facepath?: string;
  groupId?: string;
  id?: string;
  name?: string;
  personId?: string;
  sex?: string;
  description?: string;
  cardType_dictText?: string;
  [key: string]: any;
}
