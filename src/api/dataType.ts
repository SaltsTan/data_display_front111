export interface DataModel {
  Index?: string;
  Time?: string;
  deviceid?: string;
  channel?: string;
  number?: string;
  distance?: string;
  wavelength?: string;
  temperature?: string;
  strain?: string;
  [key: string]: any; // 其他可能的动态属性
}