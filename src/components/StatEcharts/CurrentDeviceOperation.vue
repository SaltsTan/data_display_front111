<template>
  <div class="device-operation h-full w-full flex items-center justify-center">
    <div class="device-echarts">
      <div ref="deviceOperationRef" class="echarts" />
      <div class="device-total flex items-center justify-center">
        <span>[</span>
        <p class="total m-0">
          设备总数
          <span class="num ml">{{ deviceNum }}</span>
        </p>
        <span>]</span>
      </div>
    </div>
    <div class="device-info">
      <div class="device-item d-flex mb on-line-box">
        <span class="label ml-[30px]">在线数量</span>
        <span class="num ml-1">{{ inlineDeviceNum }}</span>
      </div>
      <div class="device-item d-flex un-line-box">
        <span class="label ml-[30px]">离线数量</span>
        <span class="num ml-1">{{ outlineDeviceNum }}</span>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import useECharts from "@/hooks/useEcharts";
import { textColor } from "@/utils/echartsConfig";
const deviceNum = ref(50);
const inlineDeviceNum = ref(20);
const outlineDeviceNum = ref(30);
const deviceOperationRef = ref();
function setCharts() {
  const { setOptions } = useECharts(deviceOperationRef);
  setOptions({
    series: [
      {
        min: 0,
        max: deviceNum.value,
        startAngle: 180, // 仪表盘起始角度
        endAngle: 0, // 仪表盘结束角度
        radius: "100%",
        splitNumber: 1, // 分隔份数
        center: ["50%", "75%"], // 中心坐标
        type: "gauge",
        axisLine: {
          // 仪表盘轴线相关配置
          lineStyle: {
            width: 5,
            color: [
              [
                1,
                {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(255, 210, 0, 1)", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "rgba(251, 129, 21, 1)", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              ],
            ],
          },
        },
        axisTick: {
          // 刻度样式
          show: false,
        },

        markLine: {
          // 图表标线
          show: false,
        },
        splitLine: {
          // 分隔线样式
          show: false,
          distance: -10,
        },
        progress: {
          // 展示当前进度
          show: true,
          width: 5,
          itemStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(3, 103, 227, 1)", // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "rgba(8, 239, 231, 1)", // 100% 处的颜色
                },
              ],
              global: false, // 缺省为 false
            },
          },
        },
        pointer: {
          // 指针
          width: 2,
          show: true,
          itemStyle: {
            color: "rgba(10, 243, 167, 1)",
          },
        },
        axisLabel: {
          // 刻度标签
          color: textColor,
          distance: -18,
          fontSize: 10,
        },
        detail: {
          // 仪表盘详情，用于显示数据
          show: false,
          valueAnimation: true,
        },
        anchor: {
          // 中间的圆圈
          show: true,
          showAbove: true,
          size: 5,
          itemStyle: {
            borderWidth: 5,
            borderColor: "rgba(0, 174, 115, .6)",
          },
        },
        title: {
          // 仪表盘标题
          show: false,
        },

        data: [
          {
            value: inlineDeviceNum.value,
            name: "SCORE",
          },
        ],
      },
    ],
  });
}
onMounted(() => {
  setCharts();
});
</script>
<style lang="scss" scoped>
.device-operation {
  .device-echarts {
    position: relative;
    display: flex;
    flex: none;
    flex-direction: column;
    justify-content: center;
    width: 50%;
    height: 100%;
    .echarts {
      width: 100%;
      height: 50%;
    }

    .device-total {
      font-size: 24px;
      line-height: 1;
      color: var(--base-screen-text-color);
      .total {
        padding: 0 5px;
        margin: 2px 2px 0;
        font-size: 12px;
        color: var(--el-color-white);
        background: rgba(38, 87, 107, 0.5);
        .num {
          font-size: 14px;
        }
      }
    }
  }

  .device-info {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;

    .device-item {
      padding-left: 20px;
      font-size: 14px;
      color: var(--el-color-white);
      .label {
        font-size: 12px;
        line-height: 20px;
      }
      .num {
        font-size: 18px;
      }
    }
    .un-line-box {
      background: url("@/assets/images/un-line-num-bg.png") no-repeat bottom center;
      background-size: 75% 100%;
    }
    .on-line-box {
      padding-left: 10px;
      background: url("@/assets/images/on-line-num-bg.png") no-repeat bottom center;
      background-size: 100% 100%;
    }
  }
}
</style>
