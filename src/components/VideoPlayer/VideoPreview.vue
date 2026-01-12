<!--播放试试预览视频-->
<script setup lang="ts">
import { PropType } from "vue";
import { DeviceFormModel } from "@/api/device/type";
import { useVideo } from "./useVideoPlayer";
const emits = defineEmits(["update:modelValue"]);
defineOptions({
  name: "VideoPreview",
});
const props = defineProps({
  device: {
    type: Object as PropType<DeviceFormModel>,
    default: () => ({}) as DeviceFormModel,
  },
});

/**
 * 取消 or 关闭弹窗
 */
function handleCancel() {
  emits("update:modelValue", false);
  clearPanTilt();
}

/**
 * 设备信息
 */
// function deviceDetail() {
//   router.push({ name: "detail", params: { id: props.device.id } });
// }

const optionList = [
  { label: "摄像头IP", icon: "base_device_ip", value: "deviceIp" },
  { label: "摄像头名称", icon: "base_device_name", value: "name" },
  { label: "位置", icon: "base_device_location", value: "location" },
];
const { initVideo, clearPanTilt } = useVideo("videoPlayerRef");
/**
 * 打开弹窗
 */
function handleOpen() {
  setTimeout(() => {
    initVideo(props.device);
  }, 0);
}
</script>

<template>
  <el-dialog v-bind="$attrs" destroy-on-close title="摄像头画面" draggable append-to-body width="1000px" @close="handleCancel" @opened="handleOpen">
    <div class="device-info">
      <div v-for="item in optionList" :key="item.value" class="option-item">
        <base-info-item v-bind="item" :value="device[item.value as keyof DeviceFormModel] as string" />
      </div>
      <!--<base-button class="detail_btn" type="primary" text @click="deviceDetail">设备信息</base-button>-->
    </div>
    <div class="video-preview">
      <video-player ref="videoPlayerRef" class="player" />
      <div class="pan-tilt">
        <div id="panTilt" />
      </div>
    </div>
  </el-dialog>
</template>

<style scoped lang="scss">
.device-info {
  display: flex;
  align-items: center;
  padding: 10px;
  margin-bottom: 10px;
  color: var(--el-text-color-primary);
  background-color: var(--base-color-dark);

  .option-item {
    display: flex;
    align-items: center;
    margin-right: 10px;
  }

  .detail_btn {
    margin-left: auto;
  }
}

.video-preview {
  display: flex;
  column-gap: 10px;
  height: 500px;

  .pan-tilt {
    flex-shrink: 0;
    width: 280px;
    background-color: var(--base-color-dark);
  }
}
</style>
