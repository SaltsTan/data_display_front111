import request from "@/utils/request";

/**
 * 获取终端信息
 */
export function getForwarderApi(): Promise<any> {
  return request({
    url: "/broadcast/getForwarder",
    method: "get",
  });
}

/**
 * 获取正在运行的任务信息
 */
export function getTaskInfoApi(): Promise<any> {
  return request({
    url: "/broadcast/getTaskInfo",
    method: "get",
  });
}
/**
 * 获取音乐列表
 */
export function getMusicListApi(): Promise<any> {
  return request({
    url: "/broadcast/getMusicList",
    method: "get",
  });
}
/**
 * 获取服务器TTS语音引擎
 */
export function getEngineListApi(): Promise<any> {
  return request({
    url: "/broadcast/getEngineList",
    method: "get",
  });
}

/**
 * 添加媒体组
 * @param data
 */
export function addMediaGroupApi(data: any): Promise<any> {
  return request({
    url: "/broadcast/addMediaGroup",
    method: "post",
    data,
  });
}
/**
 * 上传媒体文件
 * @param data
 */
export function uploadMediaApi(data: any): Promise<any> {
  return request({
    url: "/broadcast/uploadMedia",
    method: "post",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
/**
 * 播放文字
 * @param data
 */
export function playTextApi(data: any): Promise<any> {
  return request({
    url: "/broadcast/playText",
    method: "post",
    data,
  });
}

/**
 * 播放音乐
 * @param data
 */
export function playMusicApi(data: any): Promise<any> {
  return request({
    url: "/broadcast/playMusic",
    method: "post",
    data,
  });
}
/**
 * 播放http音乐
 * @param data
 */
export function playHttpMusicApi(data: any): Promise<any> {
  return request({
    url: "/broadcast/playHttpMusic",
    method: "post",
    data,
  });
}

/**
 * 停止任务
 * @param taskId
 */
export function stopTaskApi(taskId: string): Promise<any> {
  return request({
    url: `/broadcast/stopTask/${taskId}`,
    method: "post",
  });
}

/**
 * 同步广播设备
 */
export function syncForwarderApi(): Promise<any> {
  return request({
    url: "/device/syncForwarder",
    method: "get",
  });
}

/**
 * 设置终端音量
 */
export function setVolumeApi(data: any): Promise<any> {
  return request({
    url: "/broadcast/setVolume",
    method: "post",
    data,
  });
}
