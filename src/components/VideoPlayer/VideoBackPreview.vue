<!--录像回放查看
channelCode: 通道号
startTime: 开始时间
endTime: 结束时间
-->
<script setup lang="ts">
import dayjs from "dayjs";
import { PropType } from "vue";
import { DialogData, useVideoBack } from "@/components/VideoPlayer/useVideoPlayer";
defineOptions({
  name: "VideoBackPreview",
});
const emits = defineEmits(["update:modelValue"]);

const props = defineProps({
  dialogData: {
    type: Object as PropType<DialogData>,
    default: () => {},
  },
});
const { initBackVideo, getVideoBackUrl, removeBackVideo, backUrlList, currentIndex } = useVideoBack("videoPlayerRef");

/**
 * 取消 or 关闭弹窗
 */
function handleCancel() {
  emits("update:modelValue", false);
  removeBackVideo();
}

onBeforeUnmount(() => {
  removeBackVideo();
});

/**
 * 打开弹窗
 */
function handleOpen() {
  nextTick(() => {
    initBackVideo(props.dialogData);
  });
}
</script>

<template>
  <el-dialog v-bind="$attrs" title="录像回放" draggable destroy-on-close append-to-body :width="'1100px'" @close="handleCancel" @open="handleOpen">
    <div class="video_back">
      <div class="file_list">
        <el-radio-group v-if="backUrlList.length" v-model="currentIndex" @change="getVideoBackUrl">
          <el-radio v-for="(item, index) in backUrlList" :key="index" :value="index">
            {{ dayjs(item.startTime, "X").format("HH:mm:ss") }} 至 {{ dayjs(item.endTime, "X").format("HH:mm:ss") }}
          </el-radio>
        </el-radio-group>
        <empty v-else />
      </div>
      <div class="video-preview">
        <video-player ref="videoPlayerRef" type="record" class="player" />
      </div>
    </div>
  </el-dialog>
</template>

<style scoped lang="scss">
.video_back {
  display: flex;

  .file_list {
    width: 200px;
    height: 500px;
    overflow-y: auto;
  }

  .video-preview {
    flex: 1;
    flex-shrink: 0;
    height: 500px;
  }
}
</style>
