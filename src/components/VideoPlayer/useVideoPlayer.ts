import PanTilt from "@/utils/icc/panTilt";
import PlayerManager from "@/utils/icc/PlayerManager";
import { useChildTemplateRef } from "@/hooks/useCustomRef";
import { CameraItem, DeviceFormModel, RealByUrlOpts, RecordByUrlOpts } from "@/api/device/type";
import { cameraOperateApi, directOperateApi, getBackVideosApi, getIccRtspUrl, getSingleBackRtspUrlApi } from "@/api/device";
import { useEnv } from "@/hooks/useEnv";
import dayjs from "dayjs";

export interface DialogData {
  channelCode: string; // 通道号
  startTime: string | number; // 开始时间
  endTime: string | number; // 结束时间
}

export interface VideoPlayerInstance {
  realByUrl: (_opts: RealByUrlOpts) => void;
  recordByUrl: (_opts: RecordByUrlOpts) => void;
  close: () => void;
  player: PlayerManager | null;
}

function initPanTilt() {
  return new PanTilt({
    el: "panTilt",
    setPtzDirection(params: any) {
      return directOperateApi(params);
    },
    setPtzCamera(params: any) {
      return cameraOperateApi(params);
    },
  });
}

/**
 * 单个视频调阅
 * @param eleId
 */
export function useVideo(eleId: string) {
  const { childRef: videoPlayerRef, refreshRef } = useChildTemplateRef<VideoPlayerInstance>(eleId);
  console.log("视频播放器", videoPlayerRef.value);
  const panTilt = ref();

  function clearPanTilt() {
    panTilt.value.setChannel(null);
  }

  /**
   * 初始化播放器
   * @param device 设备信息
   * @param usePanTilt 是否需要云台控制
   */

  async function initVideo(device: DeviceFormModel, usePanTilt: boolean = true) {
    await refreshRef();
    if (usePanTilt) {
      panTilt.value = initPanTilt();
    }
    nextTick(() => {
      getIccRtspUrl(device?.iccDeviceChannelNo).then((res) => {
        if (videoPlayerRef.value && res) {
          videoPlayerRef.value?.realByUrl({
            rtspURL: res,
            channelId: device.iccDeviceChannelNo,
            selectIndex: "0",
            streamType: 1,
          });
          if (usePanTilt) {
            panTilt.value.setChannel({
              id: device.iccDeviceChannelNo,
              cameraType: device.deviceCategory === "1767013144536911874" ? "2" : "1",
              capability: "10000000000000000",
            });
          }
        }
      });
    });
  }

  return {
    initVideo,
    clearPanTilt,
  };
}

/**
 * 单个录像回放
 * @param eleId
 */
export function useVideoBack(eleId: string) {
  const { childRef: videoPlayerRef, refreshRef } = useChildTemplateRef<VideoPlayerInstance>(eleId);
  const backUrlList = ref<any>([]);
  const currentIndex = ref(0);

  function getVideoBackUrl(index: string | number) {
    getSingleBackRtspUrlApi(backUrlList.value[index]).then((res: any) => {
      res.rtspURL = res.rtspURL.split("|")[1] || res.rtspURL;
      videoPlayerRef.value?.recordByUrl(res);
    });
  }

  async function initBackVideo(dialogData: DialogData) {
    await refreshRef();
    getBackVideosApi(dialogData).then((res) => {
      if (res?.length) {
        backUrlList.value = res;
        currentIndex.value = 0;
        getVideoBackUrl(0);
      } else {
        ElMessage.warning("暂无录像信息");
      }
    });
  }

  function removeBackVideo() {
    videoPlayerRef.value?.close();
    backUrlList.value = [];
  }

  return {
    initBackVideo,
    getVideoBackUrl,
    removeBackVideo,
    backUrlList,
    currentIndex,
  };
}

const { VITE_VIDEO_MAX_NUM } = useEnv();

export interface VideoPlayParams {
  cameraList: CameraItem[];
  streamType: string;
  recordSource?: number | null;
  startTime?: string;
  endTime?: string;
}

/**
 * 多个视频调阅
 * @param eleId
 */
export function useMultipleVideoPlayer(eleId: string) {
  const { childRef: videoPlayerRef, refreshRef } = useChildTemplateRef<VideoPlayerInstance>(eleId);
  const panTilt = ref();
  const params = ref<VideoPlayParams>({} as VideoPlayParams);
  // 当前播放的摄像机信息
  const cameraInfo = computed<CameraItem | undefined>(() => {
    return params.value.cameraList?.find((item) => item.ivsCameraCode === channelId.value);
  });
  const channelId = ref("");

  function setParams(videoParams: VideoPlayParams) {
    params.value = videoParams;
  }

  /**
   * 选择播放窗口
   * @param data
   */
  function handleSelectWindow(data: any = undefined) {
    if (panTilt.value) {
      let channelInfo: any = null; // 云台控制参数
      if (data?.channelId) {
        channelId.value = data.channelId;
        if (cameraInfo.value) {
          channelInfo = {
            id: data?.channelId,
            cameraType: cameraInfo.value.deviceCategory === "1767013144536911874" ? "2" : "1", // 1-枪机，2-球机
            capability: "10000000000000000", // 摄像头能力集, 值为接口返回，枪机需要，球机支持所有能力可不传此参数。
          };
        }
      }
      console.log("窗口数据：", data, toRaw(channelInfo));

      panTilt.value.setChannel(channelInfo);
    }
  }

  /**
   * 播放视频
   */
  async function handlePlay() {
    await refreshRef();
    if (params.value.cameraList.length === 0) return ElMessage.warning("请选择需要调阅的摄像机");
    if (params.value.cameraList.length > VITE_VIDEO_MAX_NUM) return ElMessage.warning(`最多只能选择${VITE_VIDEO_MAX_NUM}个摄像机`);
    videoPlayerRef.value?.close(); // 关闭正在播放的视频画面
    videoPlayerRef.value?.player?.setPlayerNum(params.value.cameraList.length); // 设置播放器路数

    const promises = params.value.cameraList.map((item: any, index: number) => {
      getIccRtspUrl(item.ivsCameraCode).then((res) => {
        videoPlayerRef.value?.realByUrl({
          rtspURL: res,
          channelId: item.ivsCameraCode,
          selectIndex: index + "",
          streamType: Number(params.value.streamType),
        });
      });
    });

    Promise.all(promises).finally(() => {
      videoPlayerRef.value?.player?.setSelectIndex(0);
      handleSelectWindow({ channelId: params.value.cameraList[0].ivsCameraCode, playIndex: 0 });
    });
  }

  function clearPanTilt() {
    videoPlayerRef.value?.close();
  }

  onMounted(() => {
    panTilt.value = initPanTilt();
  });
  return {
    handlePlay,
    clearPanTilt,
    handleSelectWindow,
    setParams,
    cameraInfo,
  };
}

/**
 * 多个录像回放
 * @param eleId
 */
export function useMultipleBackVideoPlayer(eleId: string) {
  const { childRef: videoPlayerRef, refreshRef } = useChildTemplateRef(eleId);
  const params = ref<VideoPlayParams>({
    cameraList: [], // 选中的摄像机
    streamType: "1", // 码流类型：0=所有码流，1=主码流， 2=辅码流，3=辅码流2
    recordSource: null, // 录像来源：1=全部，2=设备，3=中心
    startTime: dayjs().subtract(4, "h").format("X"),
    endTime: dayjs().format("X"),
  });
  const currentIndex = ref(0); // 当前播放的视频
  const currentCamera = computed(() => {
    return params.value.cameraList[currentIndex.value];
  });

  function clearPanTilt() {
    videoPlayerRef.value?.close();
    currentIndex.value = 0;
  }

  function setParams(backParams: VideoPlayParams) {
    params.value = backParams;
  }

  function playEnd(data: any) {
    const { channelData, selectIndex } = data;
    const cameraInfo = params.value.cameraList.find((item) => item.ivsCameraCode === channelData.channelId);
    if (cameraInfo) {
      cameraInfo.currentIndex++;
      if (cameraInfo.currentIndex > cameraInfo.backList.length) {
        cameraInfo.currentIndex = 0;
      }
      handlePlayBackVideo(channelData.channelId, selectIndex);
    }
  }

  function switchBackFile(e: string | number | boolean | undefined) {
    if (e === undefined) {
      return;
    }
    currentCamera.value.currentIndex = e as number;
    handlePlayBackVideo(currentCamera.value.ivsCameraCode, currentIndex.value);
  }

  async function handlePlay() {
    await refreshRef();
    if (params.value.cameraList.length === 0) return ElMessage.warning("请选择需要调阅回放的摄像机");
    if (params.value.cameraList.length > VITE_VIDEO_MAX_NUM) return ElMessage.warning(`最多只能选择${VITE_VIDEO_MAX_NUM}个摄像机`);
    const promises = params.value.cameraList.map((item: CameraItem) => {
      item.backList = [];
      item.currentIndex = 0; // 当前正在播放的录像索引
      // 查询录像信息列表
      return getBackVideosApi({
        channelCode: item.ivsCameraCode,
        startTime: params.value.startTime,
        endTime: params.value.endTime,
      }).then((res: any) => {
        if (res) {
          item.backList = res;
        }
      });
    });
    Promise.all(promises).finally(() => {
      videoPlayerRef.value?.close(); // 关闭正在播放的视频画面
      videoPlayerRef.value?.player.setPlayerNum(params.value.cameraList.length); // 设置播放器路数
      params.value.cameraList.forEach((item, index) => {
        handlePlayBackVideo(item.ivsCameraCode, index);
      });
    });
  }

  function handleSelectWindow(data: any = undefined) {
    currentIndex.value = data.playIndex;
  }

  function handlePlayBackVideo(channelId: string, index: number) {
    const cameraInfo = params.value.cameraList.find((item) => item.ivsCameraCode === channelId);
    if (cameraInfo && cameraInfo.backList.length) {
      const backInfo = cameraInfo.backList[cameraInfo.currentIndex];
      getSingleBackRtspUrlApi(backInfo).then((res: any) => {
        res.selectIndex = index;
        res.channelData = {
          channelId,
        };
        res.rtspURL = res.rtspURL.split("|")[1] || res.rtspURL;
        videoPlayerRef.value?.recordByUrl(res);
      });
      if (cameraInfo.currentIndex >= cameraInfo.backList.length) {
        cameraInfo.currentIndex = -1;
      }
    }
  }

  return {
    handlePlay,
    handlePlayBackVideo,
    setParams,
    clearPanTilt,
    playEnd,
    switchBackFile,
    handleSelectWindow,
    currentCamera,
  };
}
