<template>
  <div class="data-display-container">
    <div class="selector-panel">
      <div class="selector-left">
        <div class="selector-item">
          <label for="rowBodySelector">选择排体:</label>
          <el-select id="rowBodySelector" v-model="selectedRowBody" placeholder="请选择排体" style="width: 200px" @change="onRowBodyChange">
            <el-option v-for="option in rowBodyOptions" :key="option.value" :label="option.label" :value="option.value" />
          </el-select>
        </div>
        <div class="selector-item">
          <label for="timeSelector1">请选择时间点 1:</label>
          <el-date-picker
            id="timeSelector1"
            v-model="selectedTime1"
            placeholder="请选择时间点 1"
            style="width: 250px"
            loading-text="加载中..."
            :disabled="false"
            @change="onTimeChange1"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :clearable="false"
            type="datetime"
          ></el-date-picker>
        </div>
        <div class="selector-item">
          <label for="timeSelector2">请选择时间点 2:</label>
          <el-date-picker
            id="timeSelector2"
            v-model="selectedTime2"
            placeholder="请选择时间点 2"
            style="width: 250px"
            loading-text="加载中..."
            :disabled="!selectedTime1"
            @change="onTimeChange2"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :clearable="false"
            type="datetime"
          ></el-date-picker>
        </div>
      </div>
      <div class="selector-right">
        <el-button type="success" @click="setDefaultTime">设置默认时间</el-button>
        <el-button type="success" @click="visible = true">设置平均条数</el-button>
        <el-button type="primary" @click="exportData">导出数据</el-button>
      </div>
    </div>

    <div ref="chart3dRef" class="chart-container"></div>

    <div class="axis-range-panel">
      <div class="range-control-group">
        <div class="range-control">
          <label>X 轴范围 (垂直河道方向)</label>
          <div class="range-inputs">
            <el-input-number v-model="xRange[0]" :precision="1" :step="1" size="small" placeholder="最小值" @change="updateAxisRange('x')" />
            <span class="range-separator">-</span>
            <el-input-number v-model="xRange[1]" :precision="1" :step="1" size="small" placeholder="最大值" @change="updateAxisRange('x')" />
          </div>
          <el-slider v-model="xRange" range :min="0" :max="230" :step="1" class="range-slider" @change="updateAxisRange('x')" />
        </div>

        <div class="range-control">
          <label>Y 轴范围 (河道方向)</label>
          <div class="range-inputs">
            <el-input-number v-model="yRange[0]" :precision="1" :step="1" size="small" placeholder="最小值" @change="updateAxisRange('y')" />
            <span class="range-separator">-</span>
            <el-input-number v-model="yRange[1]" :precision="1" :step="1" size="small" placeholder="最大值" @change="updateAxisRange('y')" />
          </div>
          <el-slider v-model="yRange" range :min="0" :max="35" :step="1" class="range-slider" @change="updateAxisRange('y')" />
        </div>

        <div class="range-control">
          <label>Z 轴范围 ({{ zTitle }})</label>
          <div class="range-inputs">
            <el-input-number v-model="zRange[0]" :precision="1" :step="5" size="small" placeholder="最小值" @change="updateAxisRange('z')" />
            <span class="range-separator">-</span>
            <el-input-number v-model="zRange[1]" :precision="1" :step="5" size="small" placeholder="最大值" @change="updateAxisRange('z')" />
          </div>
          <el-slider v-model="zRange" range :min="zSliderMin" :max="zSliderMax" :step="5" class="range-slider" @change="updateAxisRange('z')" />
        </div>
      </div>
    </div>
    <el-dialog v-model="visible" title="设置查询结果平均条数" width="30%">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="平均条数" prop="count">
          <el-input-number v-model="form.count" type="number" placeholder="请输入平均条数" />
        </el-form-item>
      </el-form>
      <template #footer class="dialog-footer">
        <el-button type="primary" @click="setCountFunc">设置平均条数</el-button>
        <el-button @click="visible = false">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef, onMounted, onUnmounted } from "vue";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { VisualMapComponent, TooltipComponent, TitleComponent, LegendComponent } from "echarts/components";
import { datqQuery, getDefaultTime, updateDefaultTime, setCount, getCount, getFactorValue, calculateDeformation, SensorDataPoint } from "@/api/data";
import "echarts-gl";
import dayjs from "dayjs";
import * as XLSX from "xlsx";
import { ElMessage } from "element-plus";

// --- 注册组件 ---
echarts.use([CanvasRenderer, VisualMapComponent, TooltipComponent, TitleComponent, LegendComponent]);

// --- 常量定义 ---
const CONSTANTS = {
  IDLE_TIMEOUT: 10000,   // 闲置判定时间
  UPDATE_INTERVAL: 30000 // 自动刷新间隔
};

// --- 通道颜色映射 (固定颜色) ---
const CHANNEL_COLORS: Record<string, string> = {
  CH1: "#ff6b6b", CH2: "#4ecdc4", CH3: "#45b7d1", CH4: "#96ceb4",
  CH5: "#f94144", CH6: "#f8961e", CH7: "#f9844a", CH8: "#90be6d",
  CH9: "#94d2bd", CH10: "#577590", CH11: "#1a4470", CH12: "#808080",
  CH13: "#3a5470", CH14: "#e74c3c", CH15: "#3498db",
};

// --- 响应式状态 ---
const chart3dRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

// 核心数据 (使用 shallowRef 提升性能)
// 【改造点】allData 现在直接存储后端返回的计算结果
const allData = shallowRef<any[]>([]);
const timeData1 = shallowRef<any[]>([]);
const timeData2 = shallowRef<any[]>([]);
const sensorData = shallowRef<any>(null);

// UI 控制状态
const isAutoRotate = ref(false);
const visible = ref(false);
const deformSelected = ref(true); // 默认显示形变
const hoveredChannel = ref<string | null>(null);
const totalSensorCount = ref(0);

// 范围控制
const xRange = ref([0, 230]);
const yRange = ref([0, 35]);
const zRange = ref([1500000, 1600000]);
const zSliderMin = ref(1200000);
const zSliderMax = ref(1800000);
const zTitle = ref("相对形变 (mm)");

// 筛选器状态
const selectedRowBody = ref("25");
const selectedTime1 = ref("");
const selectedTime2 = ref("");
const cFactorForm = ref({ value: -0.05 });
const form = ref({ count: 3 });
const rowBodyOptions = ref([
  { value: "19", label: "排体 19 号" }, { value: "20", label: "排体 20 号" },
  { value: "21", label: "排体 21 号" }, { value: "22", label: "排体 22 号" },
  { value: "23", label: "排体 23 号" }, { value: "24", label: "排体 24 号" },
  { value: "25", label: "排体 25 号" },
]);

const rules = ref({
  count: [
    { required: true, message: "请输入平均条数", trigger: "blur" },
    { min: 1, max: 1000000, message: "平均条数必须在 1 到 1000000 之间", trigger: "blur" },
  ],
});

// 自动刷新定时器
let updateTimer: number | null = null;
let idleTimer: number | null = null;

// ============================================================
// 【改造核心】后端计算模式 - 移除前端计算管道，直接调用后端接口
// ============================================================

/**
 * 调用后端接口计算形变数据
 * 【替代原来的 calculateWavelengthDifference 函数】
 */
const fetchDeformationData = async () => {
  if (!selectedTime1.value || !selectedTime2.value || !selectedRowBody.value) {
    return;
  }

  try {
    // 调用后端计算接口
    const result = await calculateDeformation({
      rowBody: selectedRowBody.value,
      time1: selectedTime1.value,
      time2: selectedTime2.value,
    });
    if (result) {

      // 【数据格式转换】将后端返回的数据转换为前端渲染所需格式
      const processedData = transformBackendData(result);
      
      // 更新全局状态
      updateGlobalData(processedData);
    }
  } catch (error) {
    console.error("后端计算失败:", error);
    ElMessage.error("获取形变数据失败，请检查后端服务");
  }
};

/**
 * 数据格式转换
 * 将后端返回的 SensorDataPoint 转换为前端渲染所需格式
 */
const transformBackendData = (dataPoints: SensorDataPoint[]) => {
  if (!dataPoints || dataPoints.length === 0) {
    return [];
  }

  return dataPoints.map((point: SensorDataPoint) => ({
    value: [
      point.x,                    // X: 垂直河道方向
      point.y,                    // Y: 河道方向
      point.strain,               // Z: 微应变 (με)
      point.deformation,          // 辅助字段：形变 (mm)
    ],
    channel: point.channel,
    pointIndex: point.pointIndex,
    wavelength1: 0,               // 后端已计算，不需要
    wavelength2: 0,
    originalDiff: point.strain,   // 原始差值 = 应变值
    deformation: point.deformation, // 形变值
  }));
};

// ============================================================
// 【保留】ECharts 渲染逻辑 - 与原版完全一致
// ============================================================

const updateGlobalData = (processedData: any[], count?: number) => {
  allData.value = processedData;
  totalSensorCount.value = count || processedData.length;

  // 1. 自动计算 Z 轴范围
  resizeZrangeBySelect(deformSelected.value, processedData);

  // 2. 渲染图表
  renderChart(processedData);
};

const renderChart = (data: any[]) => {
  if (!chart3dRef.value) return;
  if (!chartInstance) initChart();

  // 1. 数据分组
  const scatterData: any[] = [];
  const linesByChannel: Record<string, any[]> = {};

  data.forEach(p => {
    // 散点图始终使用当前模式的值 (形变 or 微应变)
    const zVal = deformSelected.value ? p.deformation : p.value[2];
    const item = { value: [p.value[0], p.value[1], zVal], originalData: p };
    scatterData.push(item);

    if (!linesByChannel[p.channel]) linesByChannel[p.channel] = [];
    linesByChannel[p.channel].push(item);
  });

  const series: any[] = [];
  const channelSeriesMap: Record<string, number[]> = {};

  // ============ 微应变 Series (Strain) ============

  // 1. 散点 (微应变)
  series.push({
    type: "scatter3D",
    name: '微应变',
    data: !deformSelected.value ? scatterData : [],
    visible: !deformSelected.value,
    symbolSize: 4,
    itemStyle: { opacity: 0.8 },
    emphasis: { itemStyle: { opacity: 1, borderWidth: 2, borderColor: "#fff" } }
  });

  // 2. 连续背景线
  const sequentialData = Object.values(linesByChannel).flat();
  series.push({
    type: "line3D",
    name: '微应变',
    data: !deformSelected.value ? sequentialData : [],
    visible: !deformSelected.value,
    lineStyle: { width: 1.5, opacity: 0.6, color: "#ffffff" },
    itemStyle: { opacity: 0 },
    silent: true
  });

  // 3. 通道线 (固定颜色)
  Object.keys(linesByChannel).forEach(ch => {
    const points = linesByChannel[ch].sort((a, b) => a.originalData.pointIndex - b.originalData.pointIndex);

    if (!channelSeriesMap[ch]) channelSeriesMap[ch] = [];
    channelSeriesMap[ch].push(series.length);

    const baseCh = ch.split('_')[0];
    const color = CHANNEL_COLORS[baseCh] || "#ffffff";

    series.push({
      type: "line3D",
      name: '微应变',
      data: !deformSelected.value ? points : [],
      visible: !deformSelected.value,
      lineStyle: { width: 3, opacity: 1.0, color: color },
      itemStyle: { opacity: 0 },
      silent: true
    });
  });

  // ============ 形变 Series (Deformation) ============

  // 4. 形变线条 (虚线 + 固定颜色)
  Object.keys(linesByChannel).forEach(ch => {
    const points = linesByChannel[ch].sort((a, b) => a.originalData.pointIndex - b.originalData.pointIndex);
    const deformPoints = points.map(p => ({
      value: [p.value[0], p.value[1], p.originalData.deformation],
      originalData: p.originalData
    }));

    if (deformPoints.length < 2) return;

    if (!channelSeriesMap[ch]) channelSeriesMap[ch] = [];
    channelSeriesMap[ch].push(series.length);

    const baseCh = ch.split('_')[0];
    const color = CHANNEL_COLORS[baseCh] || "#ffffff";

    series.push({
      type: "line3D",
      name: '形变',
      data: deformSelected.value ? deformPoints : [],
      visible: deformSelected.value,
      symbolSize: 0,
      lineStyle: { width: 3, opacity: 1, color: color, type: "dashed" },
      silent: true
    });
  });

  // 5. 形变散点 (用于 Tooltip + VisualMap)
  const deformScatterData = scatterData.map(p => ({
    value: [p.value[0], p.value[1], p.originalData.deformation],
    originalData: p.originalData
  }));

  series.push({
    type: "scatter3D",
    name: '形变',
    data: deformSelected.value ? deformScatterData : [],
    visible: deformSelected.value,
    symbolSize: 6,
    itemStyle: { opacity: 0 },
    emphasis: { itemStyle: { opacity: 1, color: "#fff", borderWidth: 2, borderColor: "#fff" } }
  });

  (window as any).channelSeriesMap = channelSeriesMap;
  const option = {
    title: {
      text: "排体传感器点位分布图",
      subtext: "(实时监测数据)",
      left: "center",
      textStyle: {
        color: "#eee",
        fontSize: 18,
      },
      subtextStyle: {
        color: "#aaa",
        fontSize: 12,
      },
    },
    legend: {
      show: true,
      data: [ '形变','微应变'],
      textStyle: { color: '#fff' },
      top: 10,
      right: 10,
      selectedMode: 'single',
      selected: {
        '形变': deformSelected.value,
        '微应变': !deformSelected.value
      }
    },
    tooltip: {
      trigger: "item",
      formatter: function (params) {
        if (params.componentType === "series") {
          let point = null;

          if (params.data && params.data.originalData) {
            point = params.data.originalData;
          }

          if (!point && params.value && series[params.seriesIndex]) {
            const currentSeries = series[params.seriesIndex];
            if (currentSeries && currentSeries.data) {
              const [hoverX, hoverY] = params.value;
              let minDistance = Infinity;
              let nearestItem = null;

              for (let i = 0; i < currentSeries.data.length; i++) {
                const item = currentSeries.data[i];
                const [dx, dy] = [item.value[0] - hoverX, item.value[1] - hoverY];
                const distSq = dx * dx + dy * dy;

                if (distSq < minDistance) {
                  minDistance = distSq;
                  nearestItem = item;
                }
              }

              if (nearestItem && minDistance < 2.0) {
                point = nearestItem.originalData;
              }
            }
          }

          if (point) {
            let tooltipContent =
              `通道：${point.channel}<br/>` +
              `位置：(${point.value[0].toFixed(1)}, ${point.value[1].toFixed(1)})<br/>` +
              `点位索引：${point.pointIndex + 1}<br/>`;

            const currentZValue = params.value ? params.value[2] : 0;

            if (params.seriesName === "形变") {
              tooltipContent += `<b style="color: #ff9999">当前显示 (相对形变): ${Number(currentZValue).toFixed(2)} mm</b><br/>`;
              tooltipContent += `原始应变值：${point.value[2]}με<br/>`;
            } else {
              tooltipContent += `<b style="color: #99ccff">当前显示 (应变值): ${point.value[2]}με</b><br/>`;
              if (point.deformation !== undefined) {
                tooltipContent += `相对形变：${point.deformation.toFixed(2)} mm<br/>`;
              }
            }

            return tooltipContent;
          }
        }
        return `位置：(${params.value[0].toFixed(2)}, ${params.value[1].toFixed(2)})`;
      },
    },
    backgroundColor: "#041029",

    visualMap: {
      type: "continuous",
      min: zRange.value[0],
      max: zRange.value[1],
      range: [zRange.value[0], zRange.value[1]],
      dimension: 2,
      calculable: true,
      seriesIndex: 0,
      inRange: {
        color: ["#313695", "#4575b4", "#74add1", "#abd9e9", "#e0f3f8", "#ffffcc", "#fee090", "#fdae61", "#f46d43", "#d73027", "#a50026"],
      },
      textStyle: {
        color: "#fff",
        fontSize: 12,
      },
      orient: "vertical",
      right: 30,
      top: "center",
      itemWidth: 15,
      itemHeight: 200,
      text: ["高", "低"],
      precision: 1,
      splitNumber: 8,
      formatter: (value) => {
        const range = zRange.value[1] - zRange.value[0];
        if (range < 10) {
          return value.toFixed(2);
        } else if (range < 100) {
          return value.toFixed(1);
        } else {
          return value.toFixed(0);
        }
      },
      show: true,
    },

    xAxis3D: {
      type: "value",
      name: "垂直河道方向",
      nameTextStyle: {
        color: "#eee",
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: "#eee",
        },
      },
      min: xRange.value[0],
      max: xRange.value[1],
    },
    yAxis3D: {
      type: "value",
      name: "河道方向",
      nameTextStyle: {
        color: "#eee",
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: "#eee",
        },
      },
      min: yRange.value[0],
      max: yRange.value[1],
    },
    zAxis3D: {
      type: "value",
      name: zTitle.value,
      nameTextStyle: {
        color: "#eee",
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: "#eee",
        },
      },
      min: zRange.value[0],
      max: zRange.value[1],
    },
    grid3D: {
      viewControl: {
        projection: "perspective",
        autoRotate: isAutoRotate.value,
        autoRotateSpeed: 10,
        distance: 400,
        animation: true,
        damping: 0.8,
        rotateSensitivity: 3,
        zoomSensitivity: 3,
        panSensitivity: 5,
        alpha: 40,
        beta: 30,
        center: [0, 0, 0],
        minDistance: 50,
        maxDistance: 500,
        animationDurationUpdate: 200,
        animationEasingUpdate: "cubicOut",
      },
      light: {
        main: {
          intensity: 1.2,
          shadow: true,
        },
        ambient: {
          intensity: 0.3,
        },
      },
      boxWidth: 300,
      boxHeight: 150,
      boxDepth: 200,
      splitLine: {
        show: true,
        lineStyle: {
          color: "rgba(255,255,255,0.2)",
          width: 1,
        },
      },
    },
    series: series,
  };
  chartInstance!.setOption(option);
};

const initChart = () => {
  chartInstance = echarts.init(chart3dRef.value!);
  chartInstance.on("click", handleAxisDrag);

  chartInstance.on('legendselectchanged', (params: any) => {
    const isDeformation = params.selected['形变'];
    if (isDeformation !== deformSelected.value) {
      deformSelected.value = isDeformation;
      resizeZrangeBySelect(isDeformation, allData.value);
      renderChart(allData.value);
    }
  });

  chartInstance.on("mouseover", (params) => {
    if (params.componentType === "series" && params.data?.originalData?.channel) {
      highlightChannel(params.data.originalData.channel);
    }
  });
  chartInstance.on("mouseout", clearHighlight);
};

// ============================================================
// 【保留】工具函数 - 与原版完全一致
// ============================================================

const groupByChannel = (data: any[]) => {
  const groups: Record<string, any[]> = {};
  data.forEach(p => {
    if (!groups[p.channel]) groups[p.channel] = [];
    groups[p.channel].push(p);
  });
  return groups;
};

const highlightChannel = (channel: string) => {
  if (!chartInstance) return;
  const map = (window as any).channelSeriesMap;
  if (!map) return;
  const opt = chartInstance.getOption() as any;
  Object.keys(map).forEach(ch => {
    const indices = map[ch];
    indices.forEach((idx: number) => {
      if (opt.series[idx]) {
        opt.series[idx].lineStyle.width = (ch === channel) ? 8 : 3;
      }
    });
  });
  chartInstance.setOption(opt);
};

const clearHighlight = () => {
  if (!chartInstance) return;
  const map = (window as any).channelSeriesMap;
  if (!map) return;
  const opt = chartInstance.getOption() as any;
  Object.values(map).flat().forEach((idx: number) => {
    if (opt.series[idx]) {
      opt.series[idx].lineStyle.width = 3;
    }
  });
  chartInstance.setOption(opt);
};

const resizeZrangeBySelect = (isDeform: boolean, data: any[]) => {
  zTitle.value = isDeform ? "相对形变 (mm)" : "微应变 (με)";
  const key = isDeform ? 'deformation' : 'value';

  let min = Infinity, max = -Infinity;
  data.forEach(p => {
    const v = key === 'value' ? Number(p.value[2]) : Number(p.deformation);
    if (!isNaN(v)) {
      if (v < min) min = v;
      if (v > max) max = v;
    }
  });
  if (min === Infinity) { min = 0; max = 100; }

  const pad = (max - min) * 0.1 || 10;
  const newRange = [Math.floor(min - pad), Math.ceil(max + pad)];

  zRange.value = newRange;
  zSliderMin.value = newRange[0];
  zSliderMax.value = newRange[1];

  chartInstance?.setOption({
    zAxis3D: { name: zTitle.value, min: newRange[0], max: newRange[1] },
    visualMap: { min: newRange[0], max: newRange[1], range: newRange, text: isDeform ? ["高变形", "低变形"] : ["高应变", "低应变"] }
  });
};

const handleAxisDrag = (params: any) => {
  if (!params || !params.componentType) return;
  const axis = params.componentType === "xAxis3D" ? "x" : (params.componentType === "yAxis3D" ? "y" : null);
  if (axis) {
    const val = params.value;
    const r = axis === 'x' ? xRange : yRange;
    if (Math.abs(val - r.value[0]) < Math.abs(val - r.value[1])) r.value[0] = val; else r.value[1] = val;
    updateAxisRanges();
  }
};

const setCountFunc = async () => { await setCount(form.value.count); visible.value = false; };

const setDefaultTime = async () => {
  if (!selectedTime1.value) {
    ElMessage.error("请先在时间 1 中选择一个时间点");
    return;
  }
  await updateDefaultTime({ timeStr: selectedTime1.value, paitiNo: selectedRowBody.value });
  ElMessage.success("默认时间设置成功");
};

const exportData = () => {
  if (!allData.value || allData.value.length === 0) {
    ElMessage.warning("暂无数据可导出");
    return;
  }

  try {
    const headerRow1 = [`选择排体：${selectedRowBody.value}`];
    const headerRow2 = [
      `选择时间点 1：${selectedTime1.value}`,
      "",
      `选择时间点 2：${selectedTime2.value}`
    ];
    const headerRow3 = ["河道方向：X 轴（m）", "垂直河道方向：Y 轴（m）", "应变：Z 轴（με）", "形变：Z 轴（mm）"];

    const bodyRows = allData.value.map(item => {
      const riverDirection = item.value[1];
      const verticalDirection = item.value[0];
      const strain = item.value[2];
      const deformation = item.deformation !== undefined ? item.deformation : "";

      return [riverDirection, verticalDirection, strain, deformation];
    });

    const wsData = [headerRow1, headerRow2, headerRow3, ...bodyRows];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    const filename = `${selectedRowBody.value}_导出数据_${dayjs().format('YYYYMMDD_HHmmss')}.xlsx`;
    XLSX.writeFile(wb, filename);

    ElMessage.success("导出成功");
  } catch (error) {
    console.error("导出失败:", error);
    ElMessage.error("导出失败，请检查数据");
  }
};

const updateAxisRange = (axis: string) => {
  if (!chartInstance) return;
  const opt = chartInstance.getOption() as any;
  if (axis === 'z') {
    opt.zAxis3D.min = zRange.value[0];
    opt.zAxis3D.max = zRange.value[1];
    opt.visualMap[0].min = zRange.value[0];
    opt.visualMap[0].max = zRange.value[1];
  } else if (axis === 'x') {
    opt.xAxis3D.min = xRange.value[0];
    opt.xAxis3D.max = xRange.value[1];
  } else if (axis === 'y') {
    opt.yAxis3D.min = yRange.value[0];
    opt.yAxis3D.max = yRange.value[1];
  }
  chartInstance.setOption(opt);
  filterDataByRange();
};

const filterDataByRange = () => { if (allData.value.length) renderChart(allData.value); };
const updateAxisRanges = () => { filterDataByRange(); };

// ============================================================
// 【改造】API 交互 - 简化为调用后端接口
// ============================================================

const onRowBodyChange = async (val: string) => {
  deformSelected.value = true;
  chartInstance?.clear();
  hoveredChannel.value = null;
  timeData1.value = []; 
  timeData2.value = [];
  
  // 加载传感器位置配置（用于导出等）
  await loadSensorData(val);
  
  // 获取曲率系数（后端计算不需要，但保留以备后续使用）
  cFactorForm.value.value = await getFactorValue(val);
  
  // 如果有选中的时间，重新获取数据
  if (selectedTime1.value) {
    onTimeChange1(selectedTime1.value);
  }
};

/**
 * 时间 1 变化 - 仅记录时间，不获取原始数据
 * 【改造点】不再调用 datqQuery 获取原始波长数据
 */
const onTimeChange1 = async (val: string) => {
  if (!val) { 
    timeData1.value = []; 
    return; 
  }
  
  // 设置时间 2 为当前时间（默认行为）
  if (!selectedTime2.value) {
    selectedTime2.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
  }
  
  // 如果时间 2 已设置，触发计算
  if (selectedTime2.value) {
    onTimeChange2(selectedTime2.value);
  }
};

/**
 * 时间 2 变化 - 调用后端接口计算形变
 * 【改造点】直接调用 fetchDeformationData，不再获取原始数据后前端计算
 */
const onTimeChange2 = async (val: string) => {
  if (!val || !selectedTime1.value) { 
    timeData2.value = []; 
    return; 
  }
  
  // 【核心改造】调用后端计算接口
  await fetchDeformationData();
};

const loadSensorData = async (rowNum: string) => {
  try {
    const res = await fetch(`/sensor_positions_${rowNum}.json`);
    const json = await res.json();
    sensorData.value = json[`排体${rowNum}号`];
  } catch (e) { 
    console.error("加载失败", e); 
  }
};

const handleUserActivity = () => {
  if (updateTimer) { clearInterval(updateTimer); updateTimer = null; }
  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = window.setTimeout(() => {
    updateTimer = window.setInterval(() => {
      selectedTime2.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
      onTimeChange2(selectedTime2.value);
    }, CONSTANTS.UPDATE_INTERVAL);
  }, CONSTANTS.IDLE_TIMEOUT);
};

onMounted(async () => {
  const [count, defTime] = await Promise.all([getCount(), getDefaultTime(selectedRowBody.value)]);
  form.value.count = count;
  selectedTime1.value = defTime;
  await onRowBodyChange(selectedRowBody.value);
  ['mousemove', 'mousedown', 'keydown'].forEach(ev => window.addEventListener(ev, handleUserActivity));
  handleUserActivity();
  window.addEventListener("resize", () => chartInstance?.resize());
});

onUnmounted(() => {
  if (updateTimer) clearInterval(updateTimer);
  if (idleTimer) clearTimeout(idleTimer);
  chartInstance?.dispose();
});
</script>

<style scoped>
/* 样式与原版完全一致 */
.data-display-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #041029;
  position: relative;
}

.selector-panel {
  padding: 15px 20px;
  background-color: #041029;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.selector-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.selector-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.selector-item {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.selector-item label {
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  min-width: 80px;
}

.chart-container {
  flex: 1;
  min-height: 500px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 100, 255, 0.2);
}

.axis-range-panel {
  padding: 15px;
  background-color: #041029;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 10;
}

.range-control-group {
  display: flex;
  gap: 30px;
  align-items: flex-start;
}

.range-control {
  flex: 1;
  min-width: 200px;
}

.range-control label {
  display: block;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 10px;
}

.range-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.range-separator {
  color: #fff;
  font-weight: bold;
  padding: 0 5px;
}

.range-slider {
  width: 100%;
}

.axis-range-panel .el-input-number {
  width: 80px;
}

.axis-range-panel .el-input-number .el-input__inner {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.axis-range-panel .el-input-number .el-input__inner:focus {
  border-color: #5a8bf8;
}

.axis-range-panel .el-slider__runway {
  background-color: rgba(255, 255, 255, 0.2);
}

.axis-range-panel .el-slider__bar {
  background-color: #5a8bf8;
}

.axis-range-panel .el-slider__button {
  border-color: #5a8bf8;
  background-color: #5a8bf8;
}
</style>
