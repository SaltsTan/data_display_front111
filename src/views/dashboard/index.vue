<template>
  <div class="data-display-container">
    <!-- 排体选择器 -->
    <div class="selector-panel">
      <div class="selector-left">
        <div class="selector-item">
          <label for="rowBodySelector">选择排体:</label>
          <el-select id="rowBodySelector" v-model="selectedRowBody" placeholder="请选择排体" style="width: 200px" @change="onRowBodyChange">
            <el-option v-for="option in rowBodyOptions" :key="option.value" :label="option.label" :value="option.value" />
          </el-select>
        </div>
        <div class="selector-item">
          <label for="timeSelector1">请选择时间点1:</label>
          <el-date-picker
            id="timeSelector1"
            v-model="selectedTime1"
            placeholder="请选择时间点1"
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
          <label for="timeSelector2">请选择时间点2:</label>
          <el-date-picker
            id="timeSelector2"
            v-model="selectedTime2"
            placeholder="请选择时间点2"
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
        <el-button type="warning" @click="cFactorVisible = true">设置光缆系数</el-button>
<!--        <el-button type="success" @click="toggleAutoRotate">{{ isAutoRotate ? "停止旋转" : "开始旋转" }}</el-button>-->
        <!-- <el-button type="info" @click="resetView">重置视角</el-button> -->
      </div>
    </div>

    <div ref="chart3dRef" class="chart-container"></div>

    <!-- 坐标轴范围控制面板 -->
    <div class="axis-range-panel">
      <div class="range-control-group">
        <div class="range-control">
          <label>X轴范围 (垂直河道方向)</label>
          <div class="range-inputs">
            <el-input-number v-model="xRange[0]" :precision="1" :step="1" size="small" placeholder="最小值" @change="updateAxisRange('x')" />
            <span class="range-separator">-</span>
            <el-input-number v-model="xRange[1]" :precision="1" :step="1" size="small" placeholder="最大值" @change="updateAxisRange('x')" />
          </div>
          <el-slider v-model="xRange" range :min="0" :max="230" :step="1" class="range-slider" @change="updateAxisRange('x')" />
        </div>

        <div class="range-control">
          <label>Y轴范围 (河道方向)</label>
          <div class="range-inputs">
            <el-input-number v-model="yRange[0]" :precision="1" :step="1" size="small" placeholder="最小值" @change="updateAxisRange('y')" />
            <span class="range-separator">-</span>
            <el-input-number v-model="yRange[1]" :precision="1" :step="1" size="small" placeholder="最大值" @change="updateAxisRange('y')" />
          </div>
          <el-slider v-model="yRange" range :min="0" :max="35" :step="1" class="range-slider" @change="updateAxisRange('y')" />
        </div>

        <div class="range-control">
          <label>Z轴范围 (应变范围)</label>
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
    <el-dialog v-model="cFactorVisible" title="设置光缆系数" width="30%">
      <el-form ref="cFactorFormRef" :model="cFactorForm" :rules="cFactorRules" label-width="120px">
        <el-form-item label="系数数值" prop="value">
          <el-input-number
            v-model="cFactorForm.value"
            :precision="4"
            :step="0.001"
            placeholder="请输入C_FACTOR"
            style="width: 100%"
          />
        </el-form-item>
        <div style="margin-left: 120px; color: #999; font-size: 12px; line-height: 1.5;">
          <p>说明：该系数用于将波长变化量转换为曲率。</p>
          <p>默认值：-0.05</p>
        </div>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="saveCFactorFunc">保存并应用</el-button>
          <el-button @click="cFactorVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { VisualMapComponent, TooltipComponent, TitleComponent,LegendComponent} from "echarts/components";
import { timeQuery, datqQuery, getDefaultTime, updateDefaultTime, setCount, getCount } from "@/api/data";
import "echarts-gl";
import useECharts from "@/hooks/useEcharts";
import { max, min, range } from "lodash-es";
import setCountModal from "@/views/dashboard/components/setCountModal.vue";
import dayjs from "dayjs";
// 注册必要的组件
echarts.use([CanvasRenderer, VisualMapComponent, TooltipComponent, TitleComponent, LegendComponent]);

const chart3dRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;
let timer: number | null = null;
const isAutoRotate = ref(false);
const xRange = ref([0, 230]);
const yRange = ref([0, 35]);
const zRange = ref([1500000, 1600000]); // Z轴范围控制，动态调整 (放大1000倍)
const zSliderMin = ref(1200000); // Z轴滑动条最小值 (放大1000倍)
const zSliderMax = ref(1800000); // Z轴滑动条最大值 (放大1000倍)
let allData = ref([]); // 存储所有数据点
let sensorData = ref(null); // 存储当前选中排体数据
const totalSensorCount = ref(0);
let hoveredChannel = ref(null); // 当前悬停的通道
// 设置平均条数弹窗相关数据
const setCountModalVisible = ref(false);

// 排体选择器相关数据
const selectedRowBody = ref("25");
const selectedTime1 = ref("");
const selectedTime2 = ref("");
const time1DiffData = ref([]);
const time2DiffData = ref([]);
const diffData = ref([]);
// 时间选择器相关数据
const timeOptions1 = ref<string[]>([]);
const timeOptions2 = ref<string[]>([]);
const hasMoreTime1 = ref(true);
const hasMoreTime2 = ref(true);
const timePage1 = ref(1);
const timePage2 = ref(1);
const zTitle = ref("波长");

// 定义常数 (根据实际情况调整)
const FILTER_WINDOW = 30; // 滤波窗口大小，建议30m [cite: 93]
const SENSOR_SPACING = 1; // 传感器间距 1米 [cite: 71]
// C_factor 需要根据实际光缆参数计算，这里仅作示例结构
// C_factor = -1 / (lambda_B * (1-Pe) * eta * y_neutral)
const C_FACTOR = -0.05;
const cFactorVisible = ref(false); // 控制弹窗显示
const cFactorForm = ref({
  value: -0.05 // 默认值
});

// C_FACTOR 的校验规则
const cFactorRules = ref({
  value: [
    { required: true, message: "请输入C_FACTOR值", trigger: "blur" }
  ]
});
let updateTimer: number | null = null;// 数据更新的定时器
let idleTimer: number | null = null;// 检测闲置的定时器
const IDLE_TIMEOUT = 10000;// 设置闲置时间阈值（例如 10秒 无操作则开始刷新）
const UPDATE_INTERVAL = 30000;// 数据刷新的间隔（例如 30秒 刷新一次数据）
// 存储查询到的数据
const timeData1 = ref<any[]>([]);
const timeData2 = ref<any[]>([]);

const rowBodyOptions = ref([
  { value: "19", label: "排体19号" },
  { value: "20", label: "排体20号" },
  { value: "21", label: "排体21号" },
  { value: "22", label: "排体22号" },
  { value: "23", label: "排体23号" },
  { value: "24", label: "排体24号" },
  { value: "25", label: "排体25号" },
]);
const visible = ref(false);
const form = ref({
  count: 3,
});

const rules = ref({
  count: [
    { required: true, message: "请输入平均条数", trigger: "blur" },
    { min: 1, max: 1000000, message: "平均条数必须在1到1000000之间", trigger: "blur" },
  ],
});

const setCountFunc = async () => {
  await setCount(form.value.count);
  ElMessage.success("平均条数设置成功");
};
const setDefaultTime = async () => {
  if (!selectedTime1.value) {
    ElMessage.error("请先在时间1中选择一个时间点");
    return;
  }
  await updateDefaultTime({ timeStr: selectedTime1.value, paitiNo: selectedRowBody.value });
  ElMessage.success("默认时间设置成功");
};

// 保存 C_FACTOR 的函数
const saveCFactorFunc = () => {
  // 1. 保存到本地存储 (永久保存)
  localStorage.setItem('app_c_factor', cFactorForm.value.value.toString());

  // 2. 关闭弹窗并提示
  cFactorVisible.value = false;
  ElMessage.success("C_FACTOR 设置成功");

  // 3. 如果当前已有数据，立即重新计算并刷新图表
  if (timeData1.value.length && timeData2.value.length) {
    console.log("参数改变，重新计算形变...");
    calculateWavelengthDifference();
  }
};
// 更新Z轴范围设置
const updateZAxisRange = () => {
  if (selectedTime1.value && selectedTime2.value) {
    // 两个时间都选择时，Z轴范围为差值范围 -100000 到 100000 (放大1000倍)
    zSliderMin.value = zRange.value[0];
    zSliderMax.value = zRange.value[1];
  } else if (selectedTime1.value) {
    // 仅选择时间1时，Z轴范围为波长范围 1200000 到 1800000 (放大1000倍)
    zSliderMin.value = 1500000;
    zSliderMax.value = 1600000;
    zRange.value = [1500000, 1600000]; // 设置默认显示范围
  } else {
    // 未选择时间时，使用默认波长范围 (放大1000倍)
    zSliderMin.value = 1500000;
    zSliderMax.value = 1600000;
    zRange.value = [1500000, 1600000];
  }

  // 更新3D图表的Z轴范围
  if (chartInstance) {
    updateAxisRange("z");
  }

  console.log("Z轴范围已更新:", {
    sliderRange: [zSliderMin.value, zSliderMax.value],
    displayRange: zRange.value,
    time1: selectedTime1.value,
    time2: selectedTime2.value,
  });
};

const onTimeChange1 = async (value: string) => {
  console.log("切换到时间点1:", value);

  // 清空时间点2的选择和数据
  // selectedTime2.value = '';
  // timeOptions2.value = [];
  // timeData2.value = [];
  // timePage2.value = 1;
  // hasMoreTime2.value = true;

  if (!value) {
    timeData1.value = [];
    // 清空时间选择时也要更新Z轴范围
    updateZAxisRange();
    return;
  }

  const channels = sensorData.value?.channels;
  if (!channels) return;

  const channelKeys = Object.keys(channels).map((channelName) => {
    return channelName.replace("CH", "");
  });

  try {
    const response = await datqQuery({
      channels: channelKeys.join(","),
      time: value,
    });
    const res = await datqQuery({
      channels: "5,6",
      time: value,
    });
    time1DiffData.value = res;
    if (response) {
      timeData1.value = response;
      console.log("时间点1数据:", response);
      if (selectedTime2.value) {
        onTimeChange2(selectedTime2.value);
      } else {
        // 直接使用时间点1的数据更新3D图表
        updateChartWithSingleTimeData(response);

        // 更新Z轴范围设置
        updateZAxisRange();
      }
    }
  } catch (error) {
    console.error("查询时间点1数据失败:", error);
  }
};

// 使用单个时间点数据更新3D图表
const updateChartWithSingleTimeData = (records: any[]) => {
  const channels = sensorData.value?.channels;
  if (!channels) return;

  // 创建通道数据映射
  const channelDataMap = new Map();

  // 处理返回的数据
  records.forEach((item) => {
    if (item.channel && item.wavelength) {
      const wavelengths = item.wavelength.split("/").map((w) => parseFloat(w) * 1000);
      console.log("wavelengths:", wavelengths);
      channelDataMap.set(item.channel.toString(), wavelengths);
    }
  });

  // 更新3D数据
  const updatedData = [];

  Object.keys(channels).forEach((channelName) => {
    const channelNumber = channelName.replace("CH", "");
    const channel = channels[channelName];
    const coordinates = channel.coordinates;

    const wavelengths = channelDataMap.get(channelNumber) || [];

    coordinates.forEach((coord, pointIndex) => {
      const wavelength = wavelengths[pointIndex] || 0;

      updatedData.push({
        value: [coord[0], coord[1], wavelength], // 使用波长值作为Z轴值
        channel: channelName,
        pointIndex: pointIndex,
        wavelength: wavelength,
      });
    });
  });

  // 应用点位过滤
  let filteredData = filterPointsByRowNumber(updatedData, selectedRowBody.value.replace(/[^0-9]/g, ""));

  // 计算time2DiffData和time1DiffData的差值，使用26号排体坐标数据
  if (time1DiffData.value.length && time2DiffData.value.length) {
    calculateDiffDataDifference();

    // 对选中排体的坐标Z轴数据减去diffData中对应点的Z轴数据
    filteredData = subtractDiffDataFromCurrentData(filteredData);
  }

  // // 更新全局数据并重新渲染图表
  // allData.value = filteredData;
  //
  // // 动态计算并设置Z轴显示范围
  // const zValues = filteredData.map((point) => Number(point.value[2]));
  // const maxZ = Math.max(...zValues);
  // const minZ = Math.min(...zValues);
  //
  // const dataRange = maxZ - minZ;
  // const padding = dataRange * 0.1; // 添加10%的边距
  // const minRange = minZ - padding;
  // const maxRange = maxZ + padding;
  //
  // zRange.value = [Math.floor(minRange), Math.ceil(maxRange)];
  // console.log("单时间点数据动态设置Z轴范围:", zRange.value);
  // totalSensorCount.value = filteredData.length;
  //
  // // 更新坐标轴范围
  // updateAxisRanges();
  //
  // // 重新渲染图表
  // if (chartInstance) {
  //   renderChart(filteredData);
  // }
  //
  // console.log("单时间点数据更新完成，数据点数:", filteredData.length);
  // 更新全局数据
  allData.value = filteredData;
  totalSensorCount.value = filteredData.length;

  // --- 修改开始: 使用智能范围计算 ---
  // 计算基于众数的智能范围
  const smartRange = calculateSmartZRange(filteredData);
  zRange.value = smartRange;

  // 更新Slider的范围限制，给用户留出手动调整的空间 (例如扩大50%)
  const rangeSpan = smartRange[1] - smartRange[0];
  zSliderMin.value = Math.floor(smartRange[0] - rangeSpan * 0.5);
  zSliderMax.value = Math.ceil(smartRange[1] + rangeSpan * 0.5);
  // --- 修改结束 ---

  // 更新坐标轴范围 (这将触发 filterDataByRange 并渲染图表)
  updateAxisRanges(); // 注意：这里可能需要手动调用一次 updateAxisRange('z') 来确保生效
  updateAxisRange('z'); // 显式调用一次更新Z轴

  console.log('单时间点数据更新完成，数据点数:', filteredData.length);
};

const onTimeChange2 = async (value: string) => {
  console.log("切换到时间点2:", value);

  if (!value || !selectedTime1.value) {
    timeData2.value = [];
    // 清空时间点2时也要更新Z轴范围
    updateZAxisRange();
    zTitle.value = "波长";
    return;
  }
  zTitle.value = "微应变";
  const channels = sensorData.value?.channels;
  if (!channels) return;
  const channelKeys = Object.keys(channels).map((channelName) => {
    return channelName.replace("CH", "");
  });

  try {
    const response = await datqQuery({
      channels: channelKeys.join(","),
      time: value,
    });
    const res = await datqQuery({
      channels: "5,6",
      time: value,
    });
    time2DiffData.value = res;

    if (response) {
      timeData2.value = response;
      console.log("时间点2数据:", response);

      // 计算微应变并更新3D图表
      calculateWavelengthDifference();

      // 更新Z轴范围设置
      updateZAxisRange();
    }
  } catch (error) {
    console.error("查询时间点2数据失败:", error);
  }
};

// 计算微应变并更新3D图表
// 根据排体配置过滤点位数据
const filterPointsByRowNumber = (data, rowNumber) => {
  // 定义各排体的截取规则
  const filterRules = {
    "25": { minX: 20 }, // 25号排：截掉x坐标小于20的点位
    "24": { minX: 20 }, // 24号排：截掉x坐标小于12的点位
    "23": { minX: 20 }, // 24号排：截掉x坐标小于12的点位
    "22": { minX: 20 }, // 22号排：截掉x坐标小于12的点位
    "21": { minX: 30 }, // 21号排：截掉x坐标小于22的点位
    "20": { minX: 25 }, // 20号排：截掉x坐标小于20的点位
    "19": { minX: 25 }, // 19号排：截掉x坐标小于18的点位
    "26": { minX: 56 }, // 26号排：截掉x坐标小于56的点位
  };

  // 提取排体编号
  const rule = filterRules[rowNumber];

  if (!rule) {
    // 如果没有对应的过滤规则，返回原始数据
    return data;
  }

  // 按通道分组数据
  const channelGroups = {};
  data.forEach((point) => {
    if (!channelGroups[point.channel]) {
      channelGroups[point.channel] = [];
    }
    channelGroups[point.channel].push(point);
  });

  // 对每个通道的点位进行过滤和重新排序
  const filteredData = [];
  Object.keys(channelGroups).forEach((channel) => {
    const channelPoints = channelGroups[channel];

    // 过滤掉不符合条件的点位
    const filteredPoints = channelPoints.filter((point) => {
      return point.value[0] >= rule.minX;
    });

    // 按原始顺序排序（根据pointIndex）
    filteredPoints.sort((a, b) => a.pointIndex - b.pointIndex);

    // 重新分配pointIndex以保持连续性
    filteredPoints.forEach((point, index) => {
      point.pointIndex = index;
      point.value[0] = Number(point.value[0]) - rule.minX;
    });

    filteredData.push(...filteredPoints);
  });

  console.log(`${rowNumber} 点位过滤完成: 原始${data.length}个点位 -> 过滤后${filteredData.length}个点位`);
  return filteredData;
};

const calculateWavelengthDifference = () => {
  if (!timeData1.value.length || !timeData2.value.length) return;

  const channels = sensorData.value?.channels;
  if (!channels) return;

  // 创建通道数据映射
  const channelDataMap1 = new Map();
  const channelDataMap2 = new Map();

  // 处理时间点1的数据
  timeData1.value.forEach((item) => {
    if (item.channel && item.wavelength) {
      const wavelengths = item.wavelength.split("/").map((w) => parseFloat(w) * 1000);
      channelDataMap1.set(item.channel.toString(), wavelengths);
    }
  });
  // 处理时间点2的数据
  timeData2.value.forEach((item) => {
    if (item.channel && item.wavelength) {
      const wavelengths = item.wavelength.split("/").map((w) => parseFloat(w) * 1000);
      channelDataMap2.set(item.channel.toString(), wavelengths);
    }
  });

  // 临时存储所有通道的形变数据
  const channelDeformations: Record<string, number[]> = {};

  // 1. 先按通道循环计算形变 (算法核心)
  Object.keys(channels).forEach((channelName) => {
    const channelNumber = channelName.replace("CH", "");

    // 获取原始波长差值数组
    const wavelengths1 = channelDataMap1.get(channelNumber) || [];
    const wavelengths2 = channelDataMap2.get(channelNumber) || [];

    // 计算原始差值序列 (Raw Difference)
    const rawDiffs: number[] = [];
    const coordinates = channels[channelName].coordinates;

    coordinates.forEach((_, idx) => {
      const w1 = Number(wavelengths1[idx]) || 0;
      const w2 = Number(wavelengths2[idx]) || 0;
      rawDiffs.push(w2 - w1);
    });
    // --- 使用配置的值 ---
    const currentCFactor = cFactorForm.value.value; // 获取当前设置的值

    // ---  算法实现开始 ---
    // Step A: 局部高通滤波
    const localTrend = calculateMovingAverage(rawDiffs, FILTER_WINDOW);
    const relativeDiffs = rawDiffs.map((val, i) => val - localTrend[i]);

    // Step B: 转换为相对曲率
    const curvatures = relativeDiffs.map(d => d * currentCFactor);

    // Step C: 双重积分
    const thetas = cumtrapz(curvatures, SENSOR_SPACING); // 第一次积分得角度
    const deformations = cumtrapz(thetas, SENSOR_SPACING); // 第二次积分得形变

    channelDeformations[channelName] = deformations;
    // ---  算法实现结束 ---
  });
  // 计算差值并更新3D数据
  const updatedData = [];

  Object.keys(channels).forEach((channelName) => {
    const channelNumber = channelName.replace("CH", "");
    const channel = channels[channelName];
    const coordinates = channel.coordinates;

    const wavelengths1 = channelDataMap1.get(channelNumber) || [];
    const wavelengths2 = channelDataMap2.get(channelNumber) || [];

    coordinates.forEach((coord, pointIndex) => {
      const wavelength1 = Number(wavelengths1[pointIndex]) || 0;
      const wavelength2 = Number(wavelengths2[pointIndex]) || 0;
      const difference = Number(wavelength2) - Number(wavelength1);
      // 获取刚刚算好的形变数组
      const defArray = channelDeformations[channelName] || [];
      const deformationVal = defArray[pointIndex] || 0;

      updatedData.push({
        value: [coord[0], coord[1], difference], // 默认 value[2] 还是存微应变，用于散点显示
        deformation: deformationVal,             // 新增：存储形变值
        channel: channelName,
        pointIndex: pointIndex,
        wavelength1: wavelength1,
        wavelength2: wavelength2,
        difference: difference,
      });
    });
  });

  // 应用点位过滤
  let filteredData = filterPointsByRowNumber(updatedData, selectedRowBody.value.replace(/[^0-9]/g, ""));

  // 计算time2DiffData和time1DiffData的差值，使用26号排体坐标数据
  if (time1DiffData.value.length && time2DiffData.value.length) {
    calculateDiffDataDifference();

    // 对选中排体的坐标Z轴数据减去diffData中对应点的Z轴数据
    filteredData = subtractDiffDataFromCurrentData(filteredData);
  }
  filteredData.maxZ = Math.max(...filteredData.map((point) => Number(point.value[2])));
  filteredData.minZ = Math.min(...filteredData.map((point) => Number(point.value[2])));
  console.log("maxZ:", filteredData.maxZ);
  console.log("minZ:", filteredData.minZ);

  // // 动态设置Z轴显示范围，基于实际数据的最大值和最小值
  // const dataRange = filteredData.maxZ - filteredData.minZ;
  // const padding = dataRange * 0.1; // 添加10%的边距以确保数据完整显示
  // const minRange = filteredData.minZ - padding;
  // const maxRange = filteredData.maxZ + padding;
  //
  // // 更新Z轴范围
  // zRange.value = [Math.floor(minRange), Math.ceil(maxRange)];
  // console.log("动态设置Z轴范围:", zRange.value);
  // // 更新全局数据并重新渲染图表
  // allData.value = filteredData;
  // totalSensorCount.value = filteredData.length;
  //
  // // 更新坐标轴范围
  // updateAxisRanges();
  //
  // // 重新渲染图表
  // if (chartInstance) {
  //   renderChart(filteredData);
  // }
  //
  // console.log("微应变计算完成，数据点数:", filteredData.length);
  // 更新全局数据
  allData.value = filteredData;
  totalSensorCount.value = filteredData.length;

  // --- 修改开始: 使用智能范围计算 ---
  const smartRange = calculateSmartZRange(filteredData);
  zRange.value = smartRange;

  // 对于微应变差值，范围通常较小，设置合理的 Slider 上下限
  const rangeSpan = smartRange[1] - smartRange[0];
  // 防止 rangeSpan 为 0
  const safeSpan = rangeSpan === 0 ? 100 : rangeSpan;

  zSliderMin.value = Math.floor(smartRange[0] - safeSpan * 1.0);
  zSliderMax.value = Math.ceil(smartRange[1] + safeSpan * 1.0);
  // --- 修改结束 ---

  // 更新坐标轴范围
  updateAxisRanges();
  updateAxisRange('z'); // 显式调用更新

  console.log('微应变计算完成，数据点数:', filteredData.length);
};

// 辅助函数：计算移动平均 (对应PPT中的 movmean) [cite: 92]
const calculateMovingAverage = (data: number[], windowSize: number) => {
  const result = [];
  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - Math.floor(windowSize / 2));
    const end = Math.min(data.length, i + Math.floor(windowSize / 2) + 1);
    const subset = data.slice(start, end);
    const sum = subset.reduce((a, b) => a + b, 0);
    result.push(sum / subset.length);
  }
  return result;
};

// 辅助函数：梯形积分 (对应PPT中的 cumtrapz)
const cumtrapz = (y: number[], dx: number) => {
  const result = [0];
  for (let i = 1; i < y.length; i++) {
    const area = ((y[i] + y[i - 1]) / 2) * dx;
    result.push(result[i - 1] + area);
  }
  return result;
};

// 辅助函数：计算数据指定属性的范围 [min, max]
const calculateRange = (data: any[], key: 'deformation' | 'value') => {
  let minVal = Infinity;
  let maxVal = -Infinity;

  data.forEach(item => {
    // 如果是 value，取 value[2] (微应变)；如果是 deformation，直接取属性
    const val = key === 'value' ? item.value[2] : item.deformation;

    // 确保是有效数字
    if (val !== undefined && val !== null && !isNaN(Number(val))) {
      const num = Number(val);
      if (num < minVal) minVal = num;
      if (num > maxVal) maxVal = num;
    }
  });

  // 如果没有数据，返回默认值
  if (minVal === Infinity) return [0, 100];

  // 添加一点上下留白 (例如 10%)
  const padding = (maxVal - minVal) * 0.1 || 10;
  return [Math.floor(minVal - padding), Math.ceil(maxVal + padding)];
};

const isOuterBigU = (x: number, y: number) => {
  // 1. 保留底部长边 (Y坐标约为10)
  // 设定阈值 < 12，可以包含 y=10 的点，排除 y=14 的内层点
  if (y < 12) return true;

  // 2. 保留顶部长边 (Y坐标约为29)
  // 设定阈值 > 27，可以包含 y=29 的点，排除 y=23 的内层点
  if (y > 27) return true;

  // 3. 保留右侧垂直连接边 (X坐标约为199)
  // 外层垂直边X=199，内层垂直边X=90
  // 设定阈值 > 120，可以确保保留外层连接线，同时排除内层所有点
  if (x > 120) return true;

  // 不满足以上条件的即为内层小U的点 (y在14-23之间 且 x<120)
  return false;
};
// 对选中排体的坐标Z轴数据减去diffData中对应点的Z轴数据
const subtractDiffDataFromCurrentData = (currentData) => {
  if (!diffData.value || diffData.value.length === 0) {
    console.log("diffData为空，跳过减法处理");
    return currentData;
  }

  console.log("开始处理大U形状数据的Z轴减法，当前数据点数:", currentData.length);
  console.log("diffData点数:", diffData.value.length);

  // 创建diffData的坐标映射，用于快速查找对应点
  const diffDataMap = new Map();
  diffData.value.forEach((point) => {
    const key = `${point.value[0]}_${point.value[1]}`;
    diffDataMap.set(key, point.value[2]); // 存储Z轴数据
  });

  // 处理当前数据
  const processedData = currentData.map((point) => {
    const [x, y, z] = point.value;
    const key = `${x}_${y}`;

    // 检查是否为大U形状的数据点（两边Y轴不变的点位）或底部直线点位
    const isDaUPoint = isDaUShapePoint(point, diffDataMap);
    const isBottomLinePoint = isBottomLinePointFunc(point, currentData);

    // 保存原始Z轴值和diffData值用于tooltip显示
    const originalZ = z;
    const diffZ = diffDataMap.get(key) || 0;

    if (isDaUPoint || isBottomLinePoint) {
      //微应变计算
      const newZ = ((z - diffZ) / 1.2).toFixed(2);

      console.log(`处理点位 (${x}, ${y}): 原始Z=${z}, diffZ=${diffZ}, 新Z=${newZ}`);

      return {
        ...point,
        value: [x, y, newZ],
        originalZ: originalZ, // 保存原始Z轴值
        diffZ: diffZ, // 保存diffData中的Z轴值
        isProcessed: true, // 标记该点已被处理
      };
    }

    return {
      ...point,
      value: [x, y, (z / 1.2).toFixed(2)],
      originalZ: originalZ,
      diffZ: diffZ,
      isProcessed: false,
    };
  });

  console.log("Z轴减法处理完成");
  return processedData;
};

// 判断是否为大U形状的数据点（两边Y轴不变的点位）
const isDaUShapePoint = (point, diffDataMap) => {
  const [x, y, z] = point.value;
  const key = `${x}_${y}`;
  return diffDataMap && diffDataMap.has(key);
};

// 判断是否为X轴连续不变的点位
const isBottomLinePointFunc = (point, allPoints) => {
  const [x, y, z] = point.value;

  // 按X坐标分组，找到X轴连续不变的点位
  const xGroups = {};
  allPoints.forEach((p) => {
    const px = p.value[0];
    if (!xGroups[px]) {
      xGroups[px] = [];
    }
    xGroups[px].push(p);
  });

  // 检查当前点的X坐标是否有足够多的点（表示X轴连续不变）
  const currentXPoints = xGroups[x] || [];

  // 如果当前X坐标有多个点（Y坐标不同但X坐标相同），说明是X轴连续不变的点位
  if (currentXPoints.length > 1) {
    // 检查这些点是否在Y轴上形成连续序列
    const yCoords = currentXPoints.map((p) => p.value[1]).sort((a, b) => a - b);

    // 检查Y坐标是否连续
    let consecutiveCount = 1;
    let maxConsecutiveCount = 1;

    for (let i = 1; i < yCoords.length; i++) {
      if (Math.abs(yCoords[i] - yCoords[i - 1]) <= 1) {
        consecutiveCount++;
        maxConsecutiveCount = Math.max(maxConsecutiveCount, consecutiveCount);
      } else {
        consecutiveCount = 1;
      }
    }

    // 如果有足够多的连续Y坐标点，说明是X轴连续不变的点位
    return maxConsecutiveCount >= 3; // 至少3个连续的Y坐标点
  }

  return false;
};

// 计算time2DiffData和time1DiffData的差值，使用26号排体坐标数据
const calculateDiffDataDifference = async () => {
  try {
    // 加载26号排体的坐标数据
    const response = await fetch("/sensor_positions_26.json");
    const sensor26Data = await response.json();
    const channels26 = sensor26Data["排体26号"]?.channels;

    if (!channels26) {
      console.error("无法加载26号排体坐标数据");
      return;
    }

    // 创建差值数据映射
    const diffDataMap1 = new Map();
    const diffDataMap2 = new Map();

    // 处理time1DiffData
    time1DiffData.value.forEach((item) => {
      if (item.channel && item.wavelength) {
        const wavelengths = item.wavelength.split("/").map((w) => parseFloat(w) * 1000);
        diffDataMap1.set(item.channel.toString(), wavelengths);
      }
    });

    // 处理time2DiffData
    time2DiffData.value.forEach((item) => {
      if (item.channel && item.wavelength) {
        const wavelengths = item.wavelength.split("/").map((w) => parseFloat(w) * 1000);
        diffDataMap2.set(item.channel.toString(), wavelengths);
      }
    });

    // 计算差值并生成点位数据（不显示在3D表格中）
    const diffPointsData = [];

    Object.keys(channels26).forEach((channelName) => {
      const channelNumber = channelName.replace("CH", "");
      const channel = channels26[channelName];
      const coordinates = channel.coordinates;

      const wavelengths1 = diffDataMap1.get(channelNumber) || [];
      const wavelengths2 = diffDataMap2.get(channelNumber) || [];

      coordinates.forEach((coord, pointIndex) => {
        const wavelength1 = Number(wavelengths1[pointIndex]) || 0;
        const wavelength2 = Number(wavelengths2[pointIndex]) || 0;
        const difference = Number(wavelength2) - Number(wavelength1);

        diffPointsData.push({
          value: [coord[0], coord[1], difference],
          channel: channelName,
          pointIndex: pointIndex,
          wavelength1: wavelength1,
          wavelength2: wavelength2,
          difference: difference,
        });
      });
    });

    // 存储差值点位数据（用于后续处理，但不显示在3D表格中）
    const filteredDiffPointsData = filterPointsByRowNumber(diffPointsData, "26");
    diffData.value = filteredDiffPointsData;

    console.log("time2DiffData和time1DiffData差值计算完成，使用26号排体坐标数据，点位数:", filteredDiffPointsData.length);
    console.log("差值点位数据:", filteredDiffPointsData);
  } catch (error) {
    console.error("计算差值数据时出错:", error);
  }
};

// 计算Z轴的智能范围（基于众数剔除异常值）
const calculateSmartZRange = (data) => {
  const zValues = data.map(p => Number(p.value[2])).sort((a, b) => a - b);
  if (zValues.length === 0) return [0, 100];

  // 1. 计算众数 (Mode)
  // 为了一定的容错率，我们将数值保留到整数位进行频率统计
  const frequencyMap = {};
  let maxFreq = 0;
  let mode = zValues[Math.floor(zValues.length / 2)]; // 默认取中位数兜底

  zValues.forEach(val => {
    const key = Math.round(val); // 四舍五入到整数
    frequencyMap[key] = (frequencyMap[key] || 0) + 1;
    if (frequencyMap[key] > maxFreq) {
      maxFreq = frequencyMap[key];
      mode = Number(key);
    }
  });

  // 2. 确定范围
  // 计算所有点到众数的距离
  const distances = zValues.map(v => Math.abs(v - mode)).sort((a, b) => a - b);

  // 取距离的 98% 分位数作为"正常范围"的边界（即剔除最远的2%个点）
  // 你可以调整 0.98 这个系数，越小剔除的越多
  const percentileIndex = Math.floor(distances.length * 0.90);
  const safeDistance = distances[percentileIndex] || 0;

  // 保证至少有一定的显示范围 (防止数据全相同时范围为0)
  const minBuffer = 10; // 最小缓冲值，可根据实际数据量级调整
  const buffer = Math.max(safeDistance, minBuffer);

  const minRange = Math.floor(mode - buffer);
  const maxRange = Math.ceil(mode + buffer);
  console.log(`智能Z轴范围计算: 众数=${mode}, 覆盖距离=${safeDistance}, 范围=[${minRange}, ${maxRange}]`);
  return [minRange, maxRange];
};


// 排体选择变化处理
const onRowBodyChange = async (value: string) => {
  console.log("切换到排体:", value);

  // 完全重置图表状态
  if (chartInstance) {
    // 清除所有系列数据
    chartInstance.clear();
    // 清除全局映射关系
    window.channelSeriesMap = {};
  }

  // 重置悬停状态
  hoveredChannel.value = null;
  clearHighlight();
  zTitle.value = "波长";
  // 重置时间选择器状态
  selectedTime1.value = "";
  selectedTime2.value = "";
  timeOptions1.value = [];
  timeOptions2.value = [];
  timeData1.value = [];
  timeData2.value = [];
  timePage1.value = 1;
  timePage2.value = 1;
  hasMoreTime1.value = true;
  hasMoreTime2.value = true;
  // // 加载新的排体数据
  getDefaultTime(selectedRowBody.value).then((res) => {
    selectedTime1.value = res;
    onTimeChange1(selectedTime1.value);
    selectedTime2.value=dayjs().format('YYYY-MM-DD HH:mm:ss');
    onTimeChange2(selectedTime2.value);
  });
  await loadSensorData(value);
  // 确保图表重新渲染
  if (chartInstance && allData.value.length > 0) {
    // 重置视角到默认状态
    resetView();
  }
};

// 加载指定排体的JSON数据
const loadSensorData = async (rowBodyNumber: string = "25") => {
  try {
    const response = await fetch(`/sensor_positions_${rowBodyNumber}.json`);
    const data = await response.json();
    const rowBodyKey = `排体${rowBodyNumber}号`;
    sensorData.value = data[rowBodyKey];

    // 生成3D数据点
    generateSensorPoints();
  } catch (error) {
    console.error("加载传感器数据失败:", error);
    // 如果加载失败，使用默认数据
    generateDefaultData();
  }
};

// 生成传感器点位的3D数据
const generateSensorPoints = () => {
  if (!sensorData.value) return;

  const points = [];
  const channels = sensorData.value.channels;
  let totalCount = 0;
  // 为每个通道生成数据点
  Object.keys(channels).forEach((channelName, channelIndex) => {
    const channel = channels[channelName];
    const coordinates = channel.coordinates;

    coordinates.forEach((coord, pointIndex) => {
      // 自动生成Z轴数据（高程变化）
      const z = 1500000;

      points.push({
        value: [coord[0], coord[1], z],
        channel: channelName,
        channelIndex: channelIndex,
        pointIndex: pointIndex,
        description: channel.description,
      });
      totalCount++;
    });
  });

  allData.value = points;
  totalSensorCount.value = totalCount;

  // 更新坐标轴范围
  updateAxisRanges();

  // 过滤并渲染图表
  filterDataByRange();
};

// 更新坐标轴范围
const updateAxisRanges = () => {
  if (allData.value.length === 0) return;

  const xValues = allData.value.map((point) => point.value[0]);
  const yValues = allData.value.map((point) => point.value[1]);

  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);

  // 添加一些边距
  const xPadding = (maxX - minX) * 0.1;
  const yPadding = (maxY - minY) * 0.1;

  xRange.value = [(Number(minX) - Number(xPadding)).toFixed(0), (Number(maxX) + Number(xPadding)).toFixed(0)];
  yRange.value = [(Number(minY) - Number(yPadding)).toFixed(0), (Number(maxY) + Number(yPadding)).toFixed(0)];
};

// 生成默认数据（如果JSON加载失败）
const generateDefaultData = () => {
  const points = [];
  for (let i = 0; i < 100; i++) {
    const t = i / 99;
    let x, y;

    if (t < 0.33) {
      const segmentT = t / 0.33;
      x = 0 + segmentT * 20;
      y = 45;
    } else if (t < 0.67) {
      const segmentT = (t - 0.33) / 0.34;
      x = 20;
      y = 45 - segmentT * 30;
    } else {
      const segmentT = (t - 0.67) / 0.33;
      x = 20 - segmentT * 20;
      y = 15;
    }

    const z = Math.random() * 1200 - 1000;

    points.push({
      value: [x, y, z],
      channel: "DEFAULT",
      channelIndex: 0,
      pointIndex: i,
      description: "默认数据",
    });
  }

  allData.value = points;
  totalSensorCount.value = points.length;
};

// 根据X和Y轴范围过滤数据
const filterDataByRange = () => {
  const filteredData = allData.value.filter(point => {
    const zVal = Number(point.value[2]);
    return point.value[0] >= xRange.value[0] && point.value[0] <= xRange.value[1] &&
      point.value[1] >= yRange.value[0] && point.value[1] <= yRange.value[1] &&
      // 新增：Z轴范围过滤，将异常点直接排除在图表外
      zVal >= zRange.value[0] && zVal <= zRange.value[1];
  });

  // 更新图表
  renderChart(filteredData);
};

// 更新轴范围
const updateAxisRange = (axis) => {
  if (!chartInstance) return;

  const option = chartInstance.getOption();

  if (axis === "x") {
    option.xAxis3D.min = xRange.value[0];
    option.xAxis3D.max = xRange.value[1];
  } else if (axis === "y") {
    option.yAxis3D.min = yRange.value[0];
    option.yAxis3D.max = yRange.value[1];
  }

  chartInstance.setOption(option);

  // 过滤数据
  filterDataByRange();
};

// 处理坐标轴拖动
const handleAxisDrag = (params) => {
  if (!params || !params.componentType) return;

  // 判断是哪个坐标轴被拖动
  if (params.componentType === "xAxis3D") {
    const newValue = params.value;
    const currentRange = xRange.value;

    // 根据拖动方向调整范围
    if (Math.abs(newValue - currentRange[0]) < Math.abs(newValue - currentRange[1])) {
      // 更接近最小值，调整最小值
      updateAxisRange("x", newValue, currentRange[1]);
    } else {
      // 更接近最大值，调整最大值
      updateAxisRange("x", currentRange[0], newValue);
    }
  } else if (params.componentType === "yAxis3D") {
    const newValue = params.value;
    const currentRange = yRange.value;

    // 根据拖动方向调整范围
    if (Math.abs(newValue - currentRange[0]) < Math.abs(newValue - currentRange[1])) {
      // 更接近最小值，调整最小值
      updateAxisRange("y", newValue, currentRange[1]);
    } else {
      // 更接近最大值，调整最大值
      updateAxisRange("y", currentRange[0], newValue);
    }
  }
};

// 切换自动旋转
const toggleAutoRotate = () => {
  isAutoRotate.value = !isAutoRotate.value;
  if (chartInstance) {
    const option = chartInstance.getOption();
    option.grid3D[0].viewControl.autoRotate = isAutoRotate.value;
    chartInstance.setOption(option);
  }
};

// 重置视角
const resetView = () => {
  if (chartInstance) {
    const option = chartInstance.getOption();
    option.grid3D[0].viewControl.alpha = 40;
    option.grid3D[0].viewControl.beta = 30;
    option.grid3D[0].viewControl.distance = 400;
    option.grid3D[0].viewControl.center = [0, 0, 0];
    chartInstance.setOption(option);
  }
};

// 渲染3D图表
const renderChart = (data) => {
  if (!chart3dRef.value) return;

  if (!chartInstance) {
    chartInstance = echarts.init(chart3dRef.value);

    // 添加坐标轴点击和拖动事件
    chartInstance.on("click", handleAxisDrag);
    chartInstance.on("mousedrag", handleAxisDrag);
  }

  // 清除之前的鼠标事件监听器，避免重复绑定
  chartInstance.off("mouseover");
  chartInstance.off("mouseout");

  // 添加鼠标悬停事件
  chartInstance.on("mouseover", (params) => {
    if (params.componentType === "series" && params.seriesType === "scatter3D" && typeof params.dataIndex === "number") {
      // 通过dataIndex从原始数据中获取通道信息
      const pointData = data[params.dataIndex];
      if (pointData && pointData.channel) {
        hoveredChannel.value = pointData.channel;
        highlightChannel(pointData.channel);
      }
    }
  });

  chartInstance.on("mouseout", () => {
    hoveredChannel.value = null;
    clearHighlight();
  });

  // 准备散点数据
  const scatterData = data.map((point) => point.value);

  // 准备按通道分组的线条数据（用于通道高亮）
  const channelLines = {};
  data.forEach((point) => {
    if (!channelLines[point.channel]) {
      channelLines[point.channel] = [];
    }
    channelLines[point.channel].push(point.value);
  });

  // 对每个通道的点位按照过滤后的顺序进行排序
  Object.keys(channelLines).forEach((channel) => {
    const channelPoints = data.filter((point) => point.channel === channel);
    // 按照filteredPointIndex或pointIndex排序
    channelPoints.sort((a, b) => {
      const indexA = a.filteredPointIndex !== undefined ? a.filteredPointIndex : a.pointIndex;
      const indexB = b.filteredPointIndex !== undefined ? b.filteredPointIndex : b.pointIndex;
      return indexA - indexB;
    });
    channelLines[channel] = channelPoints.map((point) => point.value);
  });

  // 准备按顺序连接的线条数据（按通道和过滤后的顺序）
  const sequentialLineData = [];
  Object.keys(channelLines).forEach((channel) => {
    sequentialLineData.push(...channelLines[channel]);
  });

  // 创建系列数据
  const series = [];

  // 添加散点系列
  series.push({
    type: "scatter3D",
    name: '微应变',
    data: scatterData,
    symbolSize: 6,
    itemStyle: {
      opacity: 0.8,
    },
    emphasis: {
      itemStyle: {
        opacity: 1,
        borderWidth: 2,
        borderColor: "#fff",
      },
    },
  });

  // 添加按顺序连接的线条系列（主要连接线）
  series.push({
    type: "line3D",
    name: '微应变',
    data: sequentialLineData,
    lineStyle: {
      width: 1.5,
      opacity: 0.6,
      color: "#ffffff",
    },
    itemStyle: {
      opacity: 0,
    },
    silent: true,
  });

  // 为每个通道添加线条系列（用于高亮显示）
  const channelColors = {
    CH1: "#ff6b6b",
    CH2: "#4ecdc4",
    CH3: "#45b7d1",
    CH4: "#96ceb4",
    CH5: "#f94144",
    CH6: "#f8961e",
    CH7: "#f9844a",
    CH8: "#90be6d",
    CH9: "#94d2bd",
    CH10: "#577590",
    CH11: "#1a4470",
    CH12: "#808080",
    CH13: "#3a5470",
    CH14: "#e74c3c",
    CH15: "#3498db",
  };

  // 存储通道与系列索引的映射关系
  const channelSeriesMap = {};
  let seriesIndex = 2; // 前面有scatter3D(0)和sequential line(1)

  Object.keys(channelLines).forEach((channel) => {
    channelSeriesMap[channel] = seriesIndex;
    series.push({
      type: "line3D",
      name: '微应变',
      data: channelLines[channel],
      lineStyle: {
        width: 3,
        opacity: hoveredChannel.value === channel ? 1.0 : 0.4,
        color: channelColors[channel] || "#ffffff",
      },
      itemStyle: {
        opacity: 0, // 隐藏线条上的点标记
      },
      silent: true,
    });
    seriesIndex++;
  });

  // 4. 添加【形变】线条 (新增)
  // 我们需要重新构建数据数组，将 Z轴 替换为 deformation
  Object.keys(channelLines).forEach((channel) => {
    // 找到该通道对应的原始点数据，提取 deformation
    const channelPoints = data.filter(p => p.channel === channel);
    // 按索引排序确保线条连贯
    channelPoints.sort((a, b) => a.pointIndex - b.pointIndex);

    // 构建形变数据的坐标 [x, y, deformation]
    // 注意：形变数值可能很大(mm级)或很小，与微应变(με)不在一个量级。
    // 如果 Z轴 范围是固定的，可能需要在这里做一个缩放系数，或者依靠 ECharts 的 dataZoom。
    const deformData = channelPoints
      .filter(p => {
        // 使用坐标过滤函数
        return isOuterBigU(p.value[0], p.value[1]);
      })
      .map(p => [
        p.value[0],
        p.value[1],
        p.deformation // 确保这里取的是计算好的形变值
      ]);

    // 如果过滤后点太少，就不渲染这条线了
    if (deformData.length < 2) return;
    series.push({
      name: '形变', // 关键：所有形变线条都叫这个名字
      type: "line3D",
      data: deformData,
      visible: false, // 默认隐藏，让用户点击 Legend 开启
      lineStyle: {
        width: 3,
        opacity: 1.5,
        color: channelColors[channel] || "#ffffff", // 可以复用颜色，也可以用虚线区分
        type: 'dashed' // 用虚线区分形变
      }
    });
  });
  // 将映射关系存储到全局变量中供高亮函数使用
  window.channelSeriesMap = channelSeriesMap;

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
      data: ['微应变', '形变'], // 对应 Series 的 name
      textStyle: { color: '#fff' },
      top: 10,
      right: 10,
      selectedMode: 'single', // 限制单选，因为 Z轴 比例尺可能不同，同时显示会很乱
      selected: {
        '微应变': true,
        '形变': false
      }
    },
    tooltip: {
      trigger: "item",
      formatter: function (params) {
        if (params.componentType === "series" && params.data) {
          const point = data[params.dataIndex];
          if (point) {
            let tooltipContent =
              `通道: ${point.channel}<br/>` +
              `位置: (${point.value[0].toFixed(1)}, ${point.value[1].toFixed(1)})<br/>` +
              `点位索引: ${point.pointIndex + 1}<br/>`;

            // 如果点位被处理过（进行了差值减法），显示详细信息
            if (point.isProcessed) {
              tooltipContent += `应变值:  ${point.value[2]}με<br/>`;
            } else {
              // 未处理的点位，显示基本信息
              tooltipContent += `应变值:  ${point.value[2]}με<br/>`;
            }
            if (point.deformation !== undefined) {
              tooltipContent += `相对形变: ${point.deformation.toFixed(2)} mm<br/>`; // [cite: 134]
            }
            return tooltipContent;
          }
        }
        return `位置: (${params.value[0].toFixed(2)}, ${params.value[1].toFixed(2)})<br/>应变值: ${params.value[2].toFixed(2)}με`;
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
      splitNumber: 8, // 设置刻度分段数量
      formatter: (value) => {
        // 动态格式化标签，根据数值范围调整精度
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
      // axisPointer: {
      //   show: true,
      //   lineStyle: {
      //     color: '#ffff00',
      //     width: 2
      //   }
      // },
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
// 先解绑，防止重复绑定
  chartInstance.off('legendselectchanged');
  // 监听 Legend 切换事件，动态调整 Z轴 范围
  // 因为形变(mm)和微应变(με)的数量级可能完全不同
  chartInstance.on('legendselectchanged', (params: any) => {
    // 判断当前选中的是哪一个
    const isDeformation = params.selected['形变'];

    let newRange = [0, 0];

    if (isDeformation) {
      // 1. 切换到形变模式
      zTitle.value = "相对形变 (mm)";
      // 计算形变数据的范围
      newRange = calculateRange(data, 'deformation');

    } else {
      // 2. 切换回微应变模式 (默认)
      zTitle.value = "微应变 (με)";
      // 计算微应变数据的范围 (value[2])
      newRange = calculateRange(data, 'value');
    }

    // 3. 更新 Vue 的响应式变量 (让滑块同步更新)
    zRange.value = newRange;
    zSliderMin.value = newRange[0];
    zSliderMax.value = newRange[1];

    // 4. 强制更新图表配置 (Z轴范围 + VisualMap范围)
    chartInstance.setOption({
      zAxis3D: {
        name: zTitle.value,
        min: newRange[0],
        max: newRange[1]
      },
      visualMap: {
        min: newRange[0],
        max: newRange[1],
        range: newRange, // 确保滑块把手也在两端
        text: isDeformation ? ['高变形', '低变形'] : ['高应变', '低应变']
      }
    });
  });
  chartInstance.setOption(option);
};

// 高亮显示同通道点位
// 高亮指定通道的连线
const highlightChannel = (channel) => {
  if (!chartInstance || !window.channelSeriesMap) return;

  const option = chartInstance.getOption();
  const channelSeriesMap = window.channelSeriesMap;

  // 更新所有通道线条系列的样式
  Object.keys(channelSeriesMap).forEach((ch) => {
    const seriesIndex = channelSeriesMap[ch];
    if (option.series[seriesIndex] && option.series[seriesIndex].type === "line3D") {
      if (ch === channel) {
        // 高亮当前通道
        option.series[seriesIndex].lineStyle.opacity = 1.0;
        option.series[seriesIndex].lineStyle.width = 5;
      } else {
        // 淡化其他通道
        option.series[seriesIndex].lineStyle.opacity = 0.1;
        option.series[seriesIndex].lineStyle.width = 1;
      }
    }
  });

  chartInstance.setOption(option);
};

// 清除高亮
const clearHighlight = () => {
  if (!chartInstance) return;

  // 重置悬停状态
  hoveredChannel.value = null;

  // 如果存在通道映射关系，恢复默认样式
  if (window.channelSeriesMap) {
    const option = chartInstance.getOption();

    // 恢复所有通道线条系列的默认样式
    Object.keys(window.channelSeriesMap).forEach((ch) => {
      const seriesIndex = window.channelSeriesMap[ch];
      if (option.series && option.series[seriesIndex] && option.series[seriesIndex].type === "line3D") {
        option.series[seriesIndex].lineStyle.opacity = 0.4;
        option.series[seriesIndex].lineStyle.width = 3;
      }
    });

    chartInstance.setOption(option);
  }
};

// --- 修改 startTimer 为 startDataUpdate ---
// 开始周期性更新数据
const startDataUpdate = () => {
  if (updateTimer) return; // 已经在运行中
  console.log("进入闲置状态，开始自动刷新数据...");

  // 立即执行一次
  refreshData();

  // 开启循环
  updateTimer = window.setInterval(() => {
    refreshData();
  }, UPDATE_INTERVAL);
};

// --- 新增：停止数据更新 ---
const stopDataUpdate = () => {
  if (updateTimer) {
    console.log("检测到用户操作，停止自动刷新");
    clearInterval(updateTimer);
    updateTimer = null;
  }
};

// --- 抽离数据刷新逻辑 ---
const refreshData = () => {
  selectedTime2.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
  onTimeChange2(selectedTime2.value);
};

// --- 新增：用户活动处理函数 ---
const handleUserActivity = () => {
  // 1. 用户有操作，立即停止数据更新
  stopDataUpdate();

  // 2. 清除旧的闲置检测定时器
  if (idleTimer) clearTimeout(idleTimer);

  // 3. 重新设置闲置检测：如果 IDLE_TIMEOUT 毫秒内没有任何操作，则视为闲置，启动更新
  idleTimer = window.setTimeout(() => {
    startDataUpdate();
  }, IDLE_TIMEOUT);
};

onMounted(async () => {
  getCount().then((res) => {
    form.value.count = res;
  });
  // 读取 C_FACTOR
  const savedCFactor = localStorage.getItem('app_c_factor');
  if (savedCFactor) {
    cFactorForm.value.value = parseFloat(savedCFactor);
  }
  // 加载传感器数据（默认加载25号排体）
  await onRowBodyChange(selectedRowBody.value);

  // 监听用户操作事件
  window.addEventListener('mousemove', handleUserActivity);
  window.addEventListener('mousedown', handleUserActivity);
  window.addEventListener('keydown', handleUserActivity);
  window.addEventListener('wheel', handleUserActivity); // 监听滚轮

  // 初始化：假装用户刚操作完，开始倒计时进入闲置状态
  handleUserActivity();

  // 响应窗口大小变化
  window.addEventListener("resize", () => {
    chartInstance?.resize();
  });
});

onUnmounted(() => {
  // 清理所有定时器
  if (updateTimer) clearInterval(updateTimer);
  if (idleTimer) clearTimeout(idleTimer);

  // 移除事件监听
  window.removeEventListener('mousemove', handleUserActivity);
  window.removeEventListener('mousedown', handleUserActivity);
  window.removeEventListener('keydown', handleUserActivity);
  window.removeEventListener('wheel', handleUserActivity);

  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }

  // 移除窗口大小变化监听
  window.removeEventListener("resize", () => {
    chartInstance?.resize();
  });
});
</script>

<style scoped>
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

.control-panel {
  padding: 15px;
  background-color: #041029;
  display: flex;
  gap: 20px;
  align-items: center;
  z-index: 10;
}

.axis-info {
  display: flex;
  flex-direction: column;
  color: #fff;
  font-size: 14px;

  span {
    margin-bottom: 5px;
  }

  .drag-hint {
    color: #5a8bf8;
    font-style: italic;
    font-size: 12px;
  }
}

/* 时间选择器样式优化 */
.time-selector {
  width: 250px;
}

/* 加载更多选项样式 */
.load-more-option {
  padding: 8px 12px;
  text-align: center;
  color: #5a8bf8;
  font-size: 12px;
  cursor: pointer;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background-color: rgba(90, 139, 248, 0.1);
  transition: background-color 0.3s;
}

.load-more-option:hover {
  background-color: rgba(90, 139, 248, 0.2);
}

.load-more-option.loading {
  cursor: not-allowed;
  opacity: 0.6;
}

.load-more-option.no-more {
  color: #666;
  cursor: not-allowed;
}

.load-more-option.no-more:hover {
  background-color: rgba(90, 139, 248, 0.1);
}

/* 坐标轴范围控制面板样式 */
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

/* Element Plus 组件样式覆盖 */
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
