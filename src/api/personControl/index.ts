import request from "@/utils/request";
import { DefenceGroupFormModel, DefencePersonFormModel, DefenceTaskFormModel } from "@/api/personControl/type";

/**
 * 布控任务-分页列表查询
 * @param params
 */
export function defenceTaskListApi(params: any): Promise<PageResult<DefenceTaskFormModel[]>> {
  return request({
    url: "/defence/defenceTask/list",
    method: "get",
    params,
  });
}
/**
 * 布控任务-添加
 * @param data
 */
export function defenceTaskAddApi(data: any): Promise<any> {
  return request({
    url: "/defence/defenceTask/add",
    method: "post",
    data,
  });
}
/**
 * 布控任务-删除
 * @param ids
 */
export function defenceTaskDeleteApi(ids: string): Promise<any> {
  return request({
    url: "/defence/defenceTask/deleteBatch",
    method: "delete",
    params: { ids },
  });
}
/**
 * 布控任务-编辑
 * @param data
 */
export function defenceTaskEditApi(data: any): Promise<any> {
  return request({
    url: "/defence/defenceTask/edit",
    method: "post",
    data,
  });
}

/**
 * 布控任务-布控
 * @param id
 */
export function defenceTaskDeployApi(id: string): Promise<any> {
  return request({
    url: `/defence/defenceTask/deploy/${id}`,
    method: "post",
  });
}

/**
 * 布控任务-撤控
 * @param id
 */
export function defenceTaskCancelApi(id: any): Promise<any> {
  return request({
    url: `/defence/defenceTask/cancel/${id}`,
    method: "post",
  });
}

/**
 * 人员布控库-列表查询
 * @param params
 */
export function defenceGroupListApi(params: any = {}): Promise<DefenceGroupFormModel[]> {
  return request({
    url: "/defence/defencePersonGroup/list",
    method: "get",
    params,
  }).then((res: any) => {
    return res.filter((item: DefenceGroupFormModel) => !["3", "4"].includes(item.groupType as string));
  });
}
/**
 * 人员布控库-同步人员库
 */
export function defenceGroupSyncApi(): Promise<any> {
  return request({
    url: "/defence/defencePersonGroup/sync",
    method: "get",
  });
}

/**
 * 人员布控人员信息-分页列表查询
 * @param params
 */
export function defencePersonPageApi(params: any): Promise<PageResult<DefencePersonFormModel[]>> {
  return request({
    url: "/defence/defencePersonInfo/list",
    method: "get",
    params,
  });
}

/**
 * 人员布控人员信息-添加
 * @param data
 */
export function defencePersonAddApi(data: any): Promise<any> {
  return request({
    url: "/defence/defencePersonInfo/add",
    method: "post",
    data,
  });
}

/**
 * 人员头像上传
 * @param data
 */
export function defencePersonUploadApi(data: any): Promise<any> {
  return request({
    url: "/defence/defencePersonInfo/upload",
    method: "post",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

/**
 * 人员布控人员信息-编辑
 * @param data
 */
export function defencePersonEditApi(data: any): Promise<any> {
  return request({
    url: "/defence/defencePersonInfo/edit",
    method: "post",
    data,
  });
}

/**
 * 人员布控人员信息-批量删除
 * @param ids
 */
export function defencePersonDeleteApi(ids: string): Promise<any> {
  return request({
    url: "/defence/defencePersonInfo/deleteBatch",
    method: "delete",
    params: { ids },
  });
}
/**
 * 人员布控人员信息-根据ID查询
 * @param id
 */
export function defencePersonInfoApi(id: string): Promise<DefencePersonFormModel> {
  return request({
    url: "/defence/defencePersonInfo/queryById",
    method: "get",
    params: { id },
  });
}

/**
 * 人员布控人员信息-同步人员
 * @param groupId
 */
export function defencePersonSyncApi(groupId: string): Promise<any> {
  return request({
    url: "/defence/defencePersonInfo/sync",
    method: "get",
    params: { groupId },
  });
}

/**
 * 以图搜图-创建任务
 * @param data
 */
export function iccCreateTaskApi(data: any): Promise<any> {
  return request({
    url: "/iccPerson/createTask",
    method: "post",
    data,
  });
}

/**
 * 以图搜图-任务进度查询
 * @param taskId
 */
export function iccTaskStatusApi(taskId: string): Promise<any> {
  return request({
    url: `/iccPerson/getTaskStatus/${taskId}`,
    method: "get",
  });
}

/**
 * 以图搜图-结果分页
 * @param data
 */
export function iccResultPageApi(data: any): Promise<any> {
  return request({
    url: "/iccPerson/resultPage",
    method: "post",
    data,
  });
}

/**
 * 条件检索
 * @param params
 */
export function iccFaceSearchApi(params: any): Promise<any> {
  return request({
    url: "/iccPerson/search",
    method: "get",
    params,
  });
}
/**
 * 人体检索
 * @param params
 */
export function iccBodySearchApi(params: any): Promise<any> {
  return request({
    url: "/iccPerson/bodySearch",
    method: "get",
    params,
  });
}
