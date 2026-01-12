export const textColor = "#829BB8";

export const getEchartsOption = {
  tooltip: {
    // 提示框组件
    trigger: "axis",
    appendToBody: true, // 是否将 tooltip 的 DOM 节点添加为 HTML 的 <body> 的子节点
  },
  grid: {
    // 直角坐标系内绘图网格
    left: "0%",
    right: "3%",
    bottom: "0%",
    containLabel: true, // grid 区域是否包含坐标轴的刻度标签
    top: "30",
  },
  dataZoom: [
    // 用于区域缩放
    {
      type: "inside",
      start: 0,
    },
  ],
  yAxis: [
    {
      type: "value",
      axisLabel: {
        show: true, // 是否显示Y轴图例
        color: textColor,
      },
      splitLine: {
        lineStyle: {
          color: "rgba(98, 98, 98, .5)",
          type: "dashed", // 线条样式：虚线
        },
      },
    },
  ],
};
