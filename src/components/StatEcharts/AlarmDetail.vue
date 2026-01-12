<template>
  <base-carousel :has-more="true">
    <li v-for="item in visibleItems" :key="item.id" class="alarm-detail-item flex flex-row">
      <div class="cover">
        <img :alt="item.alarmContent" :src="getAlarmIcon(item.alarmType)" />
      </div>
      <div class="info px-1 pl-2">
        <p class="text-truncate">
          告警时间:
          <span class="alarm-txt">{{ item.alarmTime }}</span>
        </p>
        <p class="text-truncate">
          告警类型:
          <span class="alarm-txt">{{ item.alarmType_dictText }}</span>
        </p>
        <p class="text-truncate">
          告警位置:
          <span class="alarm-txt">{{ item.device && item.device.location }}</span>
        </p>
      </div>
    </li>
  </base-carousel>
</template>
<script lang="ts" setup>
import { cloneDeep } from "lodash-es";
import { alarmPageApi } from "@/api/alarm";
import png0 from "@/assets/images/alarm_icon/0.png";
import png1 from "@/assets/images/alarm_icon/1.png";
import png2 from "@/assets/images/alarm_icon/2.png";
import png3 from "@/assets/images/alarm_icon/3.png";
import png4 from "@/assets/images/alarm_icon/4.png";
import { useMyWebSocket, WsResult } from "@/hooks/useWebSocket";
import dayjs from "dayjs";
const { onWebSocket, offWebSocket } = useMyWebSocket();
const visibleItems = ref<any>([]);
const { isNoPermission, title } = defineProps({
  isNoPermission: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: "日告警详情",
  },
});
const emits = defineEmits(["update:title"]);
const params = reactive<any>({
  alarmLevel: null, //告警级别
  alarmType: null, //告警类型
  alarmTypeList: [],
  pageSize: 10, // 页容量
  pageNo: 1, // 当前页
  alarmHandleStatus: "1", // 只展示待处理状态的告警
});
function changeTitle(val?: string) {
  const tmpTitle = title;
  const currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
  console.log("changeTitle:", currVal, tmpTitle.split("日")[1]);
  emits("update:title", currVal + tmpTitle.split("日")[1]);
}
const alarmList = ref<any>([]);
function getAlarmList() {
  const data = cloneDeep(params);
  alarmPageApi(data).then(async (res) => {
    alarmList.value = res.records || [];
    if (alarmList.value.length > 10) {
      alarmList.value.shift(); // 移除最早的消息，防止无限膨胀
    }
    visibleItems.value = [...alarmList.value];
  });
}
function getAlarmIcon(type: string) {
  if (type.startsWith("006")) {
    return png2;
  } else if (type.startsWith("003002") || type.startsWith("003004") || type.startsWith("003003") || type.startsWith("003006")) {
    return png1;
  } else if (type.startsWith("003001")) {
    return png3;
  } else if (type.startsWith("001")) {
    return png4;
  } else {
    return png0;
  }
}

// 模拟动态添加消息
const addNewItem = () => {
  onWebSocket(handleSocketMsg);
};
const handleSocketMsg = (data: WsResult) => {
  const { msgId, msgTxt } = data;
  if (msgId === "alarm") {
    console.log("告警WebSocket:", msgTxt);
    const data = JSON.parse(msgTxt);
    if (!data.id || alarmList.value?.find((ele: any) => ele.id === data.id)) {
      return;
    }
    // const { length } = alarmList.value;
    if (params.alarmLevel && !data.alarmLevel.startsWith(params.alarmLevel)) {
      return;
    }
    if (params.alarmType && !data.alarmType.startsWith(params.alarmType)) {
      return;
    }
    if (!data.device) {
      return;
    }
    getAlarmList();
  }
};
onMounted(() => {
  // initializeScroll();
  changeTitle();
  if (!isNoPermission) {
    addNewItem();
    getAlarmList();
  }
  nextTick(() => {
    changeTitle();
  });
});
onBeforeUnmount(() => {
  offWebSocket(handleSocketMsg);
});
</script>

<style scoped lang="scss">
.vertical-scroll-container {
  position: relative;
  width: 100%;
  height: 100%; /* 可视区域高度 */
  overflow: hidden; /* 隐藏超出部分 */
}

.scroll-list {
  display: flex;
  flex-direction: column;
  padding: 0;
  margin: 0;
  list-style: none;
  animation: scrollUp linear infinite;
  animation-play-state: running; /* 默认运行 */
}
.text-truncate {
  font-size: 14px;
  color: var(--textColor);
  .alarm-txt {
    color: var(--white);
  }
}
/* 动态滚动动画 */
@keyframes scrollUp {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-100%); /* 滚动整段内容 */
  }
}
.alarm-detail-item {
  margin: 5px 0;
  color: var(--text-color);
  user-select: text;
  background-color: var(--base-color-light);
  .cover {
    position: relative;
    flex: none;
    width: 150px;
    height: 90px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      //object-fit: cover;
      //margin-top: 20px;
    }

    .text {
      position: absolute;
      left: 50px;
      margin: 0;
      font-size: 12px;
      text-align: center;

      &.one {
        color: red;
      }

      &.two {
        color: orange;
      }

      &.three {
        color: green;
      }
    }
  }

  .info {
    position: relative;
    //background: linear-gradient(90deg, rgba(0, 144, 255, .2) 0%, rgba(0, 144, 255, 0) 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: calc(100% - 150px);
    height: 80px;

    p {
      margin: 0;
      font-size: 12px;
      color: var(--textColor);
      &.detail {
        margin-right: 40px;
      }
    }
  }
}

.large-screen {
  .cover {
    width: 80px !important;
    height: 65px !important;
  }

  .info {
    width: calc(100% - 80px) !important;
    height: 65px !important;
  }
}
</style>
