export interface VehicleControlTaskModel {
  beginDate: number;
  carBckColor: number;
  carBckColorName: string;
  carColor: number;
  carColorName: string;
  carNum: string;
  carType: number;
  carTypeName: string;
  clpp: number;
  clppName: string;
  endDate: number;
  id: string;
  state: number;
  statusName: string;
  surType: number;
  surTypeName: string;
  surveyOrg: string;
  userId: number;
  userName: string;
  vagueFlag: number;
}
export interface VehicleControlPageResult<T> {
  list: T; // 数据列表
  autoCount: number; //
  totalSize: number; // 页容量
  page: number; // 当前页
  rows: number; //总数
}
export interface VehicleControlTaskPageParams extends PageQuery {
  carNum: string;
}

export interface VehicleControlDict {
  allowDelete?: number;
  allowEdit?: number;
  id?: number;
  itemCode: string;
  itemName: string;
  itemPart1?: string;
  itemPart2?: string;
  itemType?: string;
  itemTypeName?: string;
  memo?: string;
  sort?: number;
  stat?: number;
}

export interface VehicleControlDictModel {
  brandList: VehicleControlDict[];
  carColorList: VehicleControlDict[];
  carNumColorList: VehicleControlDict[];
  carTypeList: VehicleControlDict[];
  surTypeList: VehicleControlDict[];
}
