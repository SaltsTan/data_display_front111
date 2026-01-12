<script setup lang="ts">
import dayjs from "dayjs";
import AlarmInfo from "./info.vue";
import { cloneDeep } from "lodash-es";
import AlarmConfirm from "./confirm.vue";
import { AlarmModel } from "@/api/alarm/type";
import { DeviceFormModel } from "@/api/device/type";
import VideoPreview from "@/components/VideoPlayer/VideoPreview.vue";
import { DialogData } from "@/components/VideoPlayer/useVideoPlayer";
import { useAlarmHook } from "@/components/AlarmDetail/useAlarmDetailHook";
defineEmits(["update:modelValue", "confirm", "cancel"]);
const props = defineProps({
  drawerData: {
    type: Object as PropType<AlarmModel>,
    default: () => {},
  },
  isOption: {
    type: Boolean,
    default: true,
  },
});
defineOptions({
  name: "AlarmDetailPanel",
});
const { drawerData } = toRefs(props);
const alarmFormRef = ref();
const videoVisible = ref(false);
const videoBackVisible = ref(false);
const realVideo = ref<DeviceFormModel>({});
const videoBackInfo = ref<DialogData>({} as DialogData);

const { getAlarmInfo, alarmInfo: alarmInfoModel } = useAlarmHook();
function videoDialogVisible(row: AlarmModel) {
  realVideo.value = cloneDeep(toRaw(row).device);
  videoVisible.value = true;
}
function showVideoPlayBackVisible(row: AlarmModel) {
  videoBackInfo.value = {
    startTime: dayjs(row.alarmTime).subtract(15, "s").format("X"),
    endTime: dayjs(row.alarmTime).add(15, "s").format("X"),
    channelCode: row.device?.iccDeviceChannelNo ?? "",
  };
  videoBackVisible.value = true;
}
function handleAlarmInfo() {
  getAlarmInfo(props.drawerData.id).then(() => {
    drawerData.value = {
      ...drawerData.value,
      ...alarmInfoModel.value,
    };
    alarmFormRef.value?.clearValidate();
  });
}
// 显示图片列表
const showPicList = computed(() => {
  return props.drawerData?.alarmPictureList || [];
});
const pictureIndex = ref(0);
defineExpose({
  alarmFormRef,
  handleAlarmInfo,
});
</script>
<template>
  <div style="padding: 20px">
    <div v-if="showPicList.length" class="alarm_picture">
      <el-image v-if="showPicList.length" preview-teleported :src="showPicList[pictureIndex]" class="cover" fit="cover" :preview-src-list="showPicList" />
      <div class="cover_list">
        <div v-for="(item, index) in showPicList" :key="index" :class="{ active: pictureIndex === index }" class="cover_item" @click="pictureIndex = index">
          <img alt="" :src="item" class="picture" />
        </div>
      </div>
      <div class="option my-2 flex-center justify-start">
        <el-button class="flex-center" link @click="videoDialogVisible(drawerData)">
          <base-icon class="mr-1" icon="shi_ping" color="#4080FF" />
          <span class="form-text">实时视频</span>
        </el-button>
        <el-button class="flex-center" link @click="showVideoPlayBackVisible(drawerData)">
          <base-icon class="mr-1" icon="hui_fang" color="#4080FF" />
          <span class="form-text">录像回放</span>
        </el-button>
      </div>
    </div>
    <el-tabs :model-value="'detail'">
      <el-tab-pane label="告警详情" name="detail">
        <alarm-info :alarm-info="drawerData" :show-title="false" />
      </el-tab-pane>
    </el-tabs>
    <el-tabs :model-value="'handle'">
      <el-tab-pane v-if="isOption" label="告警处理" name="handle">
        <alarm-confirm :alarm-info="drawerData" :is-panel="true" />
      </el-tab-pane>
    </el-tabs>
    <video-preview v-model="videoVisible" v-model:device="realVideo" />
    <!--录像回放弹窗-->
    <video-back-preview v-model="videoBackVisible" :dialog-data="videoBackInfo as DialogData" />
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/alarm";
.j-around {
  justify-content: space-around;
}
.route-btn {
  position: relative;
  top: -2px;
}
.alarm-panel-detail {
  color: var(--el-color-white);
  .el-tag {
    --el-tag-text-color: var(--el-color-white);
    border: none;
  }
  .el-tag-2 {
    --el-tag-text-color: var(--text-color-dark);
  }
  .el-form-item--default {
    margin-bottom: 0;
  }
}
.alarm_picture {
  .cover {
    width: 100%;
    height: 150px;
  }

  .cover_list {
    display: flex;

    .cover_item {
      width: 90px;
      height: 60px;
      margin-right: 10px;
      border: 2px solid transparent;

      &.active {
        border-color: var(--el-color-primary);
      }

      .picture {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
}
</style>
