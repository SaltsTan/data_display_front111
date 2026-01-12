<script setup lang="ts">
import { closeVideoStreamApi, getDeviceStatusApi, getVideoPreviewApi, grabImageDataApi } from "@/components/CameraDialog/api";

defineOptions({
  name: "CameraDialog",
});
const emits = defineEmits(["update:modelValue", "confirm"]);

const videoUrl = ref("");
const cameraId = 0; // 摄像头ID：0=文档采集、1=人像采集、2=第二人像采集
const isCameraOnline = ref(false); // 摄像头是否在线

onMounted(getDeviceStatus);
const isRefresh = ref(false);
/**
 * 获取设备状态
 */
function getDeviceStatus() {
  isRefresh.value = true;
  getDeviceStatusApi()
    .then((res) => {
      isCameraOnline.value = res["video" + cameraId] !== "no";
      if (!isCameraOnline.value) return ElMessage.warning("请检查摄像头是否已连接！");
    })
    .finally(() => {
      isRefresh.value = false;
    });
}
/**
 * 弹窗打开
 */
function handleOpen() {
  videoUrl.value = getVideoPreviewApi(cameraId);
}

/**
 * 取消 or 关闭弹窗
 */
function handleCancel() {
  emits("update:modelValue", false);
  closeVideoStreamApi(cameraId);
}

const saveLoading = ref(false);

/**
 * 确认拍照
 */
function handleConfirm() {
  const data = {
    camidx: cameraId,
    image_process_info: {
      cut_type: "1", // 切边方式：0=不切边、1=自动切边、2=自定义切边
      reduce_shadow: "1", // 去除阴影：0=不去除、1=去除
      remove_black_edge: "1", // 去除黑边：0=不去除、1=去除
      rect_correct: "1", // 形变校正：0=不校正、1=校正
      document_type: "1", // 文档类型：0=白底文档、1=彩色、2=证件卡片
      correct_idcard_direction: "0", // 身份证校正方向：0=不校正、1=校正
    },
    image_storage_info: {
      xdpi: "300",
      ydpi: "300",
      jpg_quality: "100", // 图像存储质量：10-100
    },
  };
  saveLoading.value = true;
  grabImageDataApi(JSON.stringify(data))
    .then((res) => {
      console.log("拍照结果：", res);
      ElMessage.success("抓拍成功");
      emits("confirm", res.images);
    })
    .finally(() => {
      saveLoading.value = false;
    });
}
</script>

<template>
  <el-dialog draggable title="图像识别" width="600px" v-bind="$attrs" @close="handleCancel" @open="handleOpen">
    <img v-if="isCameraOnline" :src="videoUrl" alt="" class="camera_img" />
    <empty v-else description="暂无摄像头信息">
      <base-button :loading="isRefresh" icon="Refresh" @click="getDeviceStatus">重试</base-button>
    </empty>
    <template #footer>
      <el-button :loading="saveLoading" :disabled="!isCameraOnline" type="primary" @click="handleConfirm">抓 拍</el-button>
      <el-button @click="handleCancel">取 消</el-button>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss">
.camera_img {
  display: block;
  width: 568px;
  height: 355px;
}
</style>
