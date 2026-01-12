import request from "@/utils/request";
import { OrgFormModel } from "@/api/organize/type";

/**
 * 查询组织机构列表树形结构
 */
export function orgTreeApi(): Promise<OrgFormModel[]> {
  return request({
    url: "/org/getTreeList",
    method: "get",
  });
}

/**
 * 添加组织
 * @param data
 */
export function addOrgApi(data: any) {
  return request({
    url: "/org",
    method: "post",
    data,
  });
}

/**
 * 修改组织
 * @param data
 */
export function updateOrgApi(data: any) {
  return request({
    url: "/org",
    method: "put",
    data,
  });
}

/**
 * 删除组织
 * @param ids
 */
export function delOrgApi(ids: string) {
  return request({
    url: `/org/${ids}`,
    method: "delete",
  });
}

/**
 * 从ICC同步组织
 */
export function syncIccOrgApi() {
  return request({
    url: "/org/sync-from-icc",
    method: "get",
  });
}

/**
 * 检查组织是否存在
 * @param params
 */
export function checkOrgOrgApi(params: any) {
  return request({
    url: "/org/checkOrg",
    method: "get",
    params,
  });
}
