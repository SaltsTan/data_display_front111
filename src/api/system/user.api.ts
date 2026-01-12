import request from "@/utils/request";
import { AxiosPromise } from "axios";

/**
 * 获取验证码
 * @param checkKey
 */
export function getCodeInfoApi(checkKey: number): AxiosPromise {
  return request({
    method: "get",
    url: `/sys/randomImage/${checkKey}`,
  });
}
/**
 * 账号密码登录
 * @param data
 */
export function loginApi(data: LoginData): Promise<LoginResult> {
  return request({
    method: "post",
    url: "/sys/login",
    data,
  });
}
/**
 * 退出登录
 */
export function logoutApi() {
  return request({
    method: "get",
    url: "/sys/logout",
  });
}
/**
 * 获取用户信息
 */
export function getUserInfoApi(): Promise<LoginResult> {
  return request({
    method: "get",
    url: "/sys/user/getUserInfo",
  });
}
/**
 * 获取菜单权限信息
 */
export function getMenuList(): Promise<MenuResult> {
  return request({
    method: "get",
    url: "/sys/permission/getUserPermissionByToken",
    headers: {
      frontMenu: 1,
    },
  });
}
/**
 * 登录请求参数
 */
export interface LoginData {
  username: string | null; // 用户名
  password: string | null; // 密码
  captcha: string | null; // 验证码
  checkKey: number | null; // 验证码刷新时间戳
  saveForm?: boolean; // 是否记住账号密码
}
/**
 * 登录响应
 */
export interface LoginResult {
  departs: string[];
  multi_depart: number;
  sysAllDictItems: DictList; // 系统字典信息
  tenantList: TenantInfo[]; // 用户部门信息
  token: string;
  userInfo: UserInfo; // 当前登录用户信息
}
/**
 * 登录用户信息
 */
export interface UserInfo {
  loginTenantId?: number;
  birthday?: string;
  email?: string;
  phone?: string;
  realname?: string;
  username?: string;
  workNo?: string;
  sex?: number;
  orgCode?: string;
  avatar?: string;
  id: string;
}

/**
 * 租户信息
 */
export interface TenantInfo {
  name: string;
}

/**
 * 菜单接口信息
 */
export interface MenuResult {
  allAuth: any;
  auth: any;
  menu: any;
  sysSafeMode: boolean;
}
