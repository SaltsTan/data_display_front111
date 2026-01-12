import axios, { AxiosResponse } from "axios";

const baseURL = "http://127.0.0.1:38088";

const request = axios.create({
  timeout: 90000, // 请求超时 90 秒
  headers: { "Content-Type": "application/json;charset=UTF-8" },
  baseURL,
});
/**
 * 响应拦截器
 */
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data, status } = response;
    if (status === 200 && data.code === "0") {
      return Promise.resolve(data);
    } else {
      ElMessage.error(data.message);
      return Promise.reject(data);
    }
  },
  (err) => {
    console.log("报错了：", err);
    const { code } = err;
    if (code === "ERR_NETWORK") {
      window.location.href = "cameraServicetis:1";
    }
    return Promise.reject(err);
  }
);
/**
 * 视频预览地址
 * @param cameraId
 * @return http://127.0.0.1:38088/?video=stream&camidx=0&_t=1758877235575
 */
export function getVideoPreviewApi(cameraId: string | number): string {
  return `${baseURL}/?video=stream&camidx=${cameraId}&_t=${new Date().getTime()}`;
}

/**
 * 获取设备状态
 */
export function getDeviceStatusApi(): Promise<any> {
  return request({
    url: "/video=status",
    method: "post",
  });
}

/**
 * 开启视频流
 * @param cameraId
 */
export function openVideoStreamApi(cameraId: string | number): Promise<any> {
  return request({
    url: "/video=open",
    method: "get",
    params: {
      camidx: cameraId,
    },
  });
}

/**
 * 关闭视频流
 * @param cameraId
 */
export function closeVideoStreamApi(cameraId: string | number): Promise<any> {
  return request({
    url: "/video=close",
    method: "get",
    params: {
      camidx: cameraId,
    },
  });
}

/**
 * 图像采集
 * @param data
 */
export function grabImageDataApi(data: any): Promise<any> {
  return request({
    url: "/video=grabimage",
    method: "post",
    data,
  });
}
