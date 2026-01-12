import axios, { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { useUserStoreHook } from "@/store";
import signMd5Utils from "@/utils/signMd5Utils";
import router from "@/router";
import { useEnv } from "@/hooks/useEnv";

const { VITE_PROXY_URL } = useEnv();
const request = axios.create({
  timeout: 90000, // 请求超时 90 秒
  headers: { "Content-Type": "application/json;charset=UTF-8" },
  baseURL: VITE_PROXY_URL,
});

/**
 * 请求拦截器
 */
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 给 GET 请求加上时间戳参数，避免从缓存中拿数据。
    if (config.method === "get") {
      const params = config.params || {};
      config.params = Object.assign(params, { _t: new Date().getTime() });
    }
    const userStore = useUserStoreHook();
    if (userStore.loginStatus) {
      config.headers["X-Access-Token"] = userStore.token; // token
      config.headers["X-TIMESTAMP"] = new Date().getTime(); // 时间戳
      config.headers["X-Sign"] = signMd5Utils.getSign(config.url, config.params); // 签名
      config.headers["X-Tenant-Id"] = userStore.userInfo.loginTenantId; // 租户id
      config.headers["X-Version"] = "v3"; // 版本
      config.headers["frontMenu"] = 1; //标识是前台请求
    }

    return config;
  },
  (error) => {
    return Promise.reject(new Error(error || "Error"));
  }
);

/**
 * 响应拦截器
 */
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response;

    if (!data) {
      return Promise.reject(new Error("请求出错，请稍候重试！"));
    }
    // 响应数据为二进制流处理(Excel导出)
    if (data instanceof ArrayBuffer || data instanceof Blob) {
      return data;
    }
    const { code, result, message, success } = data;
    if (success && Reflect.has(data, "code") && (code === 0 || code === 200)) {
      return result;
    }

    handleError(data.code, message);
    return Promise.reject(message || "Error");
  },
  (error) => {
    const { response, message } = error || {};
    const { data } = response;
    const errorMsg = response?.data?.message || message || "Error";

    handleError(data.code || data.status, errorMsg);
    return Promise.reject(errorMsg);
  }
);

/**
 * 错误处理
 * @param code 错误状态码
 * @param message 错误消息
 */
function handleError(code: string | number, message: string) {
  const userStore = useUserStoreHook();
  switch (code) {
    case 401:
      userStore.resetStore().finally(() => {
        setTimeout(() => {
          router.push(`/login?redirect=${router.currentRoute.value.fullPath}`);
        }, 300);
      });
      break;
    default:
  }
  ElMessage.error(message);
}

export default request;
