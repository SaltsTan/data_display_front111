import request from "@/utils/request";

/**
 * 表单字段重复校验
 * @param params
 */
export function duplicateCheckApi(params: any): Promise<any> {
  return request({
    url: "/sys/duplicate/check",
    method: "get",
    params,
  });
}

/**
 *修改密码
 */
export function updatePassword(data: any) {
  return request({
    method: "put",
    url: "/sys/user/changePassword",
    data,
  });
}
