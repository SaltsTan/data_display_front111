/**
 * 视频巡逻任务
 */
export interface TaskFormModel {
  cameraCount?: string | number;
  id?: string;
  lastIndex?: string;
  name?: string;
  time?: string | number;
  totalTime?: string | number;
  taskDevices?: TaskDeviceFormModel[];
}

/**
 * 视频巡逻任务设备
 */
export interface TaskDeviceFormModel {
  id?: string;
  taskId?: string;
  deviceId?: string;
  time?: string | number;
  sortNo?: string | number;
  deviceId_dictText?: string;
  iccDeviceChannelNo?: string; // ICC设备编号
  deviceCoordinate?: any;
}

/**
 * 视频异常记录
 */
export interface VideoExceptionFormModel {
  deviceCategory?: string; // 设备类型
  deviceId?: string; // 设备ID
  deviceLocation?: string; // 设备位置
  deviceName?: string; // 设备名称
  id?: string;
  picture?: string; // 抓拍图片
  reason?: string; // 异常原因
  taskId?: string; // 任务ID
  status?: string;
  deviceCategory_dictText?: string;
  createTime?: string;
}
