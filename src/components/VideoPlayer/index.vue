<script lang="ts">
import { useEnv } from "@/hooks/useEnv";

const { VITE_VIDEO_MAX_NUM } = useEnv();
</script>
<script setup lang="ts">
import PlayerManager from "@/utils/icc/PlayerManager";
import { RealByUrlOpts, RecordByUrlOpts } from "@/api/device/type";

defineOptions({
  name: "VideoPlayer",
});
const props = defineProps({
  type: {
    type: String as () => "real" | "record",
    default: "real", // 播放类型：real-实时视频, record-回放视频
  },
  playerOption: {
    type: Object as PropType<any>,
    default: () => {
      return {
        el: "video-player",
        maxNum: VITE_VIDEO_MAX_NUM, // 最大播放数量
        showControl: true, // 录像回放进度条拖拽跳转
      };
    },
  },
});
const emits = defineEmits(["selectWindow", "playEnd", "change"]);
const player = ref<any>(null);

defineExpose({
  realByUrl,
  recordByUrl,
  close,
  player,
});

onMounted(() => {
  initPlayer();
});
onBeforeUnmount(() => {
  close();
  player.value = null;
});

/**
 * 初始化播放器
 * 官方文档：https://open-icc.dahuatech.com/wsplayer/#/api
 */
function initPlayer() {
  player.value = new PlayerManager({
    el: props.playerOption.el || "video-player",
    type: props.type, // 播放类型：real-实时视频, record-回放视频
    num: 1, // 初始化，页面显示的路数
    maxNum: props.playerOption.maxNum || VITE_VIDEO_MAX_NUM, // 最大展示的窗口数量，num必须小于maxNum
    prefixUrl: "lib", // 解码库所在位置的前缀
    showControl: props.playerOption.showControl === undefined ? true : props.playerOption.showControl, // 默认是否显示底部的工具栏
    openIvs: false, // 显隐智能帧
    picCapCb: true, // 抓图回调，配置在 new PlayerManager 中配置 picCapCb为true后才会触发此回调
    receiveMessageFromWSPlayer(method: string, data: any, err: any) {
      // console.log("事件回调：", method, data, err);
      switch (method) {
        case "initializationCompleted":
          // 初始化完成，可调用播放方法（适用于动态加载解码库）
          break;
        case "realSuccess": // 实时预览成功
          console.log("实时预览成功");
          emits("change", { type: method, data });
          break;
        case "realError": // 实时预览失败
          console.log("实时预览失败", err);
          emits("change", { type: method, data });
          break;
        case "notifyTalk": // 点击顶部对讲按钮，触发此回调
        case "talkSuccess": // 对讲成功 V1.3.4版本新增
          console.log("对讲成功");
          break;
        case "talkError": // 对讲失败
          console.log("对讲失败");
          break;
        case "recordSuccess": // 录像回放成功
          console.log("录像回放成功");
          break;
        case "recordError": // 录像回放失败
          console.log("录像回放失败", err);
          break;
        case "recordFinish":
          emits("playEnd", data);
          console.log("当前录像回放完成", data);
          break;
        case "selectWindowChanged": // 选中的窗口发生改变
          emits("selectWindow", data);
          emits("change", { type: method, data });
          this.currentChannelId = data.channelId;
          this.playIndex = data.playIndex;
          break;
        case "windowNumChanged": // 播放器显示的路数发生改变
          this.playNum = data;
          break;
        case "closeVideo": // 视频关闭
          // 点击关闭按钮引发的视频关闭进行提示
          // 切换视频引发的视频关闭不进行提示
          if (!data.changeVideoFlag) {
            // console.log(`窗口${data.selectIndex}的视频已关闭`);
          }
          break;
        case "statusChanged": // 视频状态发生改变
          break;
        case "getVideoFrameInfo":
          // 获取视频帧信息
          break;
        case "getAudioFrameInfo":
          // 获取视频内音频帧信息
          break;
        case "getPlayBackStreamRange":
          // 获取录像回放时长
          console.log("getPlayBackStreamRange", data);
          break;
        case "customDomInfo": // 窗口大小发生变化，视频播放时均会触发
          // 配合 player.showMsgInWindow("my-custom-dom"); 此API使用，初始化完成时执行此API, 即可触发回调
          // data.customDomId 为每一个小窗口的自定义dom的id
          // data.width 为当前窗口的宽度
          // data.height 为当前窗口的高度
          // data.currentWindowPlaying 当前窗口是否正在播放视频
          // 根据上述内容 进行水印的添加，或其他操作
          break;
        case "chromeMemoryOut":
          console.warn("浏览器资源不足！");
          break;
        case "picCap": // 抓图回调，配置在 new PlayerManager 中配置 picCapCb为true后才会触发此回调
          emits("change", { type: method, data });
          // data.channelData
          // data.selectIndex 窗口索引
          // data.base64Img 图片base64字符串
          break;
        case "errorInfo": // 错误信息提示
          console.log(data, "可打印查看错误消息");
          break;
        case "fullScreen":
          console.log("点击播放器底部的全屏按钮触发此回调");
          break;
        case "dragWindow":
          // 拖拽窗口
          console.log(`窗口${data.dragIndex}的视频拖拽到窗口${data.dropIndex}上`);
          break;
        case "switchStartTime":
          // 在调用 recordByUrl 中配置 playRecordByTime: false 后， 每次拖拽都会触发此回调，此回调需要重新获取rtsp拉流(不支持直接拖拽跳转的设备需要重新拉流，走此回调)
          break;
        case "setSeekTime":
          // 此回调不需要重新获取rtsp拉流，录像内部会自动跳转，只返回时间告知用户。如此方法跳转无效，请采用上述 switchStartTime方法
          // 在调用 recordByUrl 中配置 playRecordByTime: true 后, 录像进度条触发拖拽跳转，默认触发此回调。返回跳转后的时间
          break;
        default:
          break;
      }
    },
  });
}

/**
 * 将RTSP URL转换为WebSocket URL
 * @param rtspUrl RTSP格式的URL
 * @returns WebSocket格式的URL
 */
function convertRtspToWsUrl(rtspUrl: string): string {
  // 将rtsp协议替换为http，方便使用URL对象解析
  const httpUrl = rtspUrl.replace("rtsp://", "http://");
  const urlObj = new URL(httpUrl);
  // 根据端口号决定使用ws还是wss协议
  const protocol = urlObj.port === "9102" ? "wss" : "ws";
  // 构造WebSocket URL，保留路径部分
  return `${protocol}://${urlObj.host}`;
}

/**
 * 流地址方式实时预览
 */
function realByUrl(opts: RealByUrlOpts) {
  if (!opts.rtspURL) return ElMessage.warning("暂无视频信息");
  const data = {
    wsURL: convertRtspToWsUrl(opts.rtspURL),
    playerAdapter: "selfAdaption", // 是否拉伸窗口：selfAdaption-自适应、stretching-拉伸
    ...opts,
  };
  console.log("流地址方式实时预览", data);
  player.value?.realByUrl(data);
}

/**
 * 流地址方式录像回放
 * @param opts
 */
function recordByUrl(opts: RecordByUrlOpts) {
  const data = {
    playerAdapter: "selfAdaption", // 是否拉伸窗口：selfAdaption-自适应、stretching-拉伸
    ...opts,
  };
  console.log("流地址方式录像回放", data);
  player.value?.recordByUrl(data);
}

/**
 * 关闭播放器
 */
function close() {
  player.value?.close();
  player.value?.setPlayerNum(1); // 设置播放器路数
}
</script>

<template>
  <div :id="playerOption.el || 'video-player'" class="video-player" />
</template>

<style scoped lang="scss">
.video-player {
  width: 100%;
  height: 100%;
}
</style>
