import request from "@/utils/request";
import { TaskDeviceFormModel, TaskFormModel, VideoExceptionFormModel } from "@/api/security/type";

/**
 * 低空设备控制发送命令
 * @param deviceId
 * @param params
 */
export function laCommandApi(deviceId: string, params: any) {
  return request({
    url: `/la/command/${deviceId}`,
    method: "post",
    params,
  });
}

/**
 * 低空指令操作记录分页列表查询
 * @param params
 */
export function laCommandRecordApi(params: any): Promise<PageResult<any[]>> {
  return request({
    url: "/la/laCommandRecord/list",
    method: "get",
    params,
  });
}

/**
 * 视频巡逻任务表所有
 * @param params
 */
export function videoPatrolTaskListApi(params?: any): Promise<TaskFormModel[]> {
  return request({
    url: "/video/videoPatrolTask/list",
    method: "get",
    params,
  });
}

/**
 * 新增视频巡逻任务
 * @param data
 */
export function videoPatrolTaskAddApi(data: any): Promise<any> {
  return request({
    url: "/video/videoPatrolTask/add",
    method: "post",
    data,
  });
}

/**
 * 编辑视频巡逻任务
 * @param data
 */
export function videoPatrolTaskEditApi(data: any): Promise<any> {
  return request({
    url: "/video/videoPatrolTask/edit",
    method: "post",
    data,
  });
}

/**
 * 删除视频巡逻任务
 * @param ids
 */
export function videoPatrolTaskDeleteApi(ids: string): Promise<any> {
  return request({
    url: `/video/videoPatrolTask/deleteBatch`,
    method: "delete",
    params: { ids },
  });
}

/**
 * 根据巡逻任务id查询关联的设备列表
 * @param params
 */
export function TaskDeviceListApi(params: any): Promise<TaskDeviceFormModel[]> {
  return request({
    url: "/video/videoTaskDevice/list",
    method: "get",
    params,
  });
}

/**
 * 视频巡逻异常记录分页接口
 * @param params
 */
export function videoExceptionPageApi(params: any): Promise<VideoExceptionFormModel[]> {
  return request({
    url: "/video/videoException/list",
    method: "get",
    params,
  });
}

/**
 * 视频巡逻异常记录编辑接口
 * @param data
 */
export function videoExceptionEditApi(data: any): Promise<any> {
  return request({
    url: "/video/videoException/edit",
    method: "post",
    data,
  });
}

/**
 * 批量删除视频异常记录
 */
export function videoExceptionDeleteApi(ids: string): Promise<any> {
  return request({
    url: "/video/videoException/deleteBatch",
    method: "delete",
    params: { ids },
  });
}

/**
 * 新增视频异常记录
 * @param data
 */
export function videoExceptionAddApi(data: any): Promise<any> {
  return request({
    url: "/video/videoException/add",
    method: "post",
    data,
  });
}

/**
 * 更新任务当前播放的序号
 * @param taskId
 * @param params
 */
export function editPatrolTaskIndexApi(taskId: string, params: any): Promise<any> {
  return request({
    url: `/video/videoPatrolTask/updateIndex/${taskId}`,
    method: "post",
    params,
  });
}
