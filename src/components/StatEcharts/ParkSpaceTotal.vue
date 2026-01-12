<template>
  <div class="parking-space flex-center h-full w-full">
    <div ref="parkingSpareRef" class="echarts-space mr-2 p-2" />
    <div class="info flex justify-center h-[100%] flex-col">
      <div class="radio-row flex-center">
        <el-radio-group v-model="activeArea" class="radio" @change="getData">
          <el-radio v-for="item in parkingAreaList" :key="item" :value="item">{{ item + "区" }}</el-radio>
        </el-radio-group>
      </div>
      <div class="flex-center gap-[5px] flex-col items-start w-full">
        <div v-for="(item, index) in parkingList" :key="index" class="area-list w-full">
          <base-icon icon="el-icon-caret-right" class="area-icon" />
          {{ item.label }}
          <span class="ml-1 area-num">{{ item.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import useECharts from "@/hooks/useEcharts";
import { parkingTotalData } from "./mock";
const parkingList = ref<{ value: number; label: string }[]>([
  { value: 0, label: "总车位" },
  { value: 0, label: "已使用" },
  { value: 0, label: "剩余" },
]);
const parkingAreaList = ref([]);
const parkingSpareRef = ref();
const activeArea = ref("A");
const usedRatio = ref("0%");
const usedNum = ref(0);
onMounted(() => {
  parkingAreaList.value = parkingTotalData.parkAreas;
  getData();
});
function setCharts() {
  const { setOptions } = useECharts(parkingSpareRef);
  setOptions({
    series: [
      {
        type: "liquidFill", // 水位图
        radius: "90%", // 显示比例
        center: ["50%", "50%"], // 中心点
        amplitude: 3, // 水波振幅
        data: [usedNum.value], // data个数代表波浪数
        color: [
          {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "#02F7FD",
              },
              {
                offset: 1,
                color: "#18AAF6",
              },
            ],
            globalCoord: false,
          },
        ], // 波浪颜色
        backgroundStyle: {
          borderWidth: 2, // 外边框
          borderColor: "#18AAF6", // 边框颜色
          color: "RGBA(51, 66, 127, 0)", // 边框内部填充部分颜色
        },
        label: {
          // 标签设置
          position: ["50%", "50%"],
          formatter: usedRatio.value, // 显示文本,
          fontSize: "20px", // 文本字号,
          color: "#fff",
        },
        outline: {
          // show: false
          borderDistance: 0,
          itemStyle: {
            borderWidth: 1,
            borderColor: "#112165",
          },
        },
      },
    ],
  });
}

function getData() {
  const list = parkingTotalData.list;
  const item = list.find((item) => item.name == activeArea.value);

  if (item) {
    parkingList.value[0].value = item.total;
    parkingList.value[1].value = item.count;
    parkingList.value[2].value = item.total - item.count;
    usedRatio.value = `${Math.round((item.count / item.total) * 100)}%`;
    usedNum.value = Number(Number(item.count / item.total).toFixed(2));
  }
  setCharts();
}
</script>
<style scoped lang="scss">
.parking-space {
  .echarts-space {
    width: calc(100% / 3);
    height: 80%;
  }

  .info {
    width: calc(100% - (100% / 3));

    .radio-row {
      .radio-label {
        flex: none;
        color: var(--text-color);
      }
    }

    .area-list {
      position: relative;
      padding: 2px 5px;
      font-size: 14px;
      line-height: 1;
      color: var(--text-color);
      background: linear-gradient(90deg, rgba(0, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0) 100%);
      .area-icon {
        position: absolute;
        left: -20px;
        color: var(--base-screen-text-color);
      }

      .area-num {
        font-size: 20px;
        font-style: italic;
        color: var(--el-color-white);
      }
    }
  }
}
.large-screen {
  .radio-label {
    margin-bottom: 5px;
    font-size: 16px;
  }
  .radio-row {
    flex-direction: column;
    align-items: flex-start;

    :deep(.el-radio__label) {
      padding-left: 2px;
      font-size: 13px;
    }
  }

  .echarts-space {
    width: calc(100% / 2);
    height: 80%;
  }

  .info {
    width: calc(100% - (100% / 3));

    .area-list {
      padding: 0;

      .area-icon {
        left: -15px;
      }

      .area-num {
        font-size: 16px;
      }
    }
  }
}
</style>
