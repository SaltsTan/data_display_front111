<script setup lang="ts">
import { Overlay } from "ol";
import { AlarmModel } from "@/api/alarm/type";
import { setCenter } from "@/utils/open-layers";
import { getAlarmCover, getAlarmIcon, getDeviceIcon } from "@/utils";
import { AlarmOverLayModel } from "@/hooks/useOneMap";
const props = defineProps({
  isArea: {
    type: Boolean,
    default: false,
  },
  name: {
    type: String,
    default: "alarmIcon",
  },
  isInStore: {
    type: Boolean,
    default: false,
  },
});
const emits = defineEmits(["handleAlarm", "refresIcon", "handleDomain"]);

const isOriginArr: string[] = [];
const floorOverlayRef = ref<any>({});
const overlayList = ref<AlarmOverLayModel[]>([]);
function getKey() {
  return Date.now() + "" + Math.random() * 10000000000;
}
function setMapRef(el: Element | ComponentPublicInstance | null, item: any) {
  if (el) {
    floorOverlayRef.value[item.tagId] = el;
  }
}
const getIcon = computed(() => {
  return (deviceIcon: string) => {
    return deviceIcon ? "alarm-icon" : "alarm-icon-origin";
  };
});
const getOrigin = computed(() => {
  return (deviceIcon: string) => {
    return deviceIcon ? "" : "origin";
  };
});
const getIconColor = computed(() => {
  return (alarmLevel: string) => {
    return alarmLevel + "" === "2" ? "#132135" : "#fff";
  };
});

function addOverlay(mapClient: any, alarmList: AlarmModel[]) {
  if (alarmList?.length) {
    alarmList.forEach((item) => {
      if (item.coordinate) {
        let position = JSON.parse(item.coordinate);
        if (props.isArea && !position.length) {
          let pos = JSON.parse(item.domain?.coordinate).map((ele) => [ele.lontitude, ele.latitude]);
          const midIndex = Math.round((pos.length - 1) / 2);
          position = [pos[midIndex]?.longitude, pos[midIndex]?.latitude];
        } else if (!position || !position.length) {
          return;
        }

        item.coordinate = position;
        item.position = position as number[];
        if (props.isArea) {
          return;
        }
        if (item.device?.drawType === 4) {
          const midIndex = Math.round((position.length - 1) / 2);
          item.position = position[midIndex];
        }
      }
    });
  }
  if (props.isArea) {
    overlayList.value = [];
    alarmList.forEach((ele: AlarmModel) => {
      if (ele.domain?.id || !ele.position) {
        const key = getKey();
        overlayList.value.push({
          icon: "alarm_more",
          cover: getAlarmCover(ele.alarmLevel, true),
          tagId: ele.domain?.id || key,
          key,
          deviceIcon: "",
          position: ele.position as number[],
          alarmTime: ele.alarmTime,
          alarmCount: ele.alarmCount || 0,
          alarmTypeName: ele.alarmType_dictText,
          name: ele.alarmContent,
          domain: ele.domain?.domainName || "",
          id: ele.id,
          alarmLevel: ele.alarmLevel,
        });
      }
    });
  } else {
    overlayList.value = [];
    alarmList.forEach((item) => {
      const tagId = item.device?.id;
      if (!tagId || !item.position) {
        return;
      }

      const tmp = overlayList.value.find((ele) => ele.tagId === tagId);
      if (!tmp) {
        const ovlayModel = {
          tagId,
          key: getKey(),
          alarmCount: 1,
          icon: getAlarmIcon(item.alarmType, item.alarmLevel + "" === "2"),
          deviceIcon: item.device ? (isOriginArr.includes(item.alarmType) ? "" : getDeviceIcon(item.device)) : "",
          cover: "",
          position: item.position as number[],
          alarmTime: item.alarmTime,
          alarmTypeName: item.alarmType_dictText,
          name: item.alarmContent,
          domain: item.domain?.domainName || "",
          id: item.id,
          alarmLevel: item.alarmLevel,
        };
        ovlayModel.cover = getAlarmCover(item.alarmLevel, isOriginArr.includes(item.alarmType) || !ovlayModel.deviceIcon);
        overlayList.value.push(ovlayModel as AlarmOverLayModel);
      } else if (tmp) {
        tmp.alarmCount += 1;
      }
    });
  }
  overlayList.value.forEach((item) => {
    delete floorOverlayRef.value[item.tagId];
  });
  nextTick(() => {
    overlayList.value.forEach((item: AlarmOverLayModel) => {
      if (!floorOverlayRef.value[item.tagId] || !floorOverlayRef.value[item.tagId] || !item.position) {
        return;
      }
      const overlay = new Overlay({
        element: floorOverlayRef.value[item.tagId],
        autoPan: true,
        id: item.tagId,
        position: item.position as number[],
        offset: [-40, -40],
        stopEvent: false,
        insertFirst: true,
      });
      mapClient.addOverlay(overlay);
    });
  });
  if (!props.isInStore) {
    setCenter({
      map: mapClient,
      mapCenter: overlayList.value?.[0]?.position as number[],
      zoom: 16,
    });
  }
  emits("refresIcon");
}
function handleAlarm(item: AlarmOverLayModel) {
  if (props.isArea) {
    emits("handleDomain", item);
    return;
  }
  emits("handleAlarm", item);
}
defineExpose({
  addOverlay,
});
onBeforeUnmount(() => {
  overlayList.value.forEach((item) => {
    delete floorOverlayRef.value[item.tagId];
  });
});
</script>
<template>
  <div
    v-for="item in overlayList"
    :key="item.key"
    :ref="(el: Element | ComponentPublicInstance | null) => setMapRef(el, item)"
    class="alarm-tips device-tips-out"
    :class="'alarm-tips-' + item.alarmLevel"
    @click="handleAlarm(item)"
  >
    <base-icon :class="getIcon(item.deviceIcon)" :icon="item.icon" :color="getIconColor(item.alarmLevel)" />
    <img :src="item.cover" class="alarm-bg" :class="getOrigin(item.deviceIcon)" alt="" />
    <div class="alarm-info-box" :class="getOrigin(item.deviceIcon)">
      <div class="alarm-info">
        <p class="time">{{ item.alarmTime }}</p>
        <p v-if="isArea" class="alarm_title">区域内有 {{ item.alarmCount }} 条告警</p>
        <p v-else-if="item.alarmCount > 1" class="alarm_title">合计有 {{ item.alarmCount }} 条告警</p>
        <p v-else class="alarm_title">
          {{ item.alarmTypeName }}
        </p>
      </div>
      <img v-if="item.deviceIcon" class="alarm-device-img" :src="item.deviceIcon" alt="" />
    </div>
  </div>
</template>
<style scoped lang="scss">
.alarm-tips {
  position: relative;
  width: 220px;
  cursor: pointer;
  user-select: none;

  .alarm-bg {
    width: 135%;
    -webkit-user-drag: none;
  }
  .alarm-bg.origin {
    width: 100%;
  }
  .alarm-icon-origin {
    position: absolute;
    top: 30%;
    left: 13%;
    font-size: 30px;
  }
  .alarm-icon {
    position: absolute;
    top: 30%;
    left: 15%;
    font-size: 30px;
  }
  .alarm-info-box {
    position: absolute;
    top: 21%;
    left: 42%;
    display: flex;
    align-items: center;
    width: 100%;
    .alarm-info {
      position: unset;
      transform: unset;
      p {
        margin: 0;
        line-height: 1.4;
        color: var(--el-color-white);
        text-align: center;

        &.time {
          font-size: 14px;
        }
      }
    }

    .alarm-device-img {
      position: relative;
      left: 20px;
      width: 30px;
      height: 30px;
    }
  }
  .alarm-info-box.origin {
    left: 35%;
  }
}
.alarm-tips.alarm-tips-2 {
  .alarm-info {
    p,
    p.time {
      color: var(--text-color-dark);
    }
    color: var(--text-color-dark);
  }
  .alarm_title {
    color: var(--text-color-dark) !important;
  }
}
</style>
