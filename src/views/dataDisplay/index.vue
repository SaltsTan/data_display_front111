<template>
  <div class="data-display-container">
    <!-- 排体选择器 -->
    <div class="selector-panel">
      <div class="selector-left">
        <div class="selector-item">
          <label for="rowBodySelector">选择排体:</label>
          <el-select id="rowBodySelector" v-model="selectedRowBody" placeholder="请选择排体" @change="onRowBodyChange"
            style="width: 200px;">
            <el-option v-for="option in rowBodyOptions" :key="option.value" :label="option.label" :value="option.value" />
          </el-select>
        </div>
        <div class="selector-item">
          <label for="timeSelector1">请选择时间点1:</label>
          <el-select 
            id="timeSelector1" 
            v-model="selectedTime1" 
            filterable  
            placeholder="请选择时间点1" 
            @change="onTimeChange1"
            @visible-change="onTimeDropdownVisible1"
            style="width: 250px;"
            :loading="timeLoading1"
            loading-text="加载中..."
            :disabled="false">
            <el-option v-for="option in timeOptions1" :key="option" :label="option" :value="option" />
            <div v-if="hasMoreTime1" class="load-more-option" @click="loadMoreTimeOptions1">
              <span>加载更多...</span>
            </div>
          </el-select>
        </div>
        <div class="selector-item">
          <label for="timeSelector2">请选择时间点2:</label>
          <el-select 
            id="timeSelector2" 
            v-model="selectedTime2" 
            filterable  
            placeholder="请选择时间点2" 
            @change="onTimeChange2"
            @visible-change="onTimeDropdownVisible2"
            style="width: 250px;"
            :loading="timeLoading2"
            loading-text="加载中..."
            :disabled="!selectedTime1">
            <el-option v-for="option in timeOptions2" :key="option" :label="option" :value="option" />
            <div v-if="hasMoreTime2" class="load-more-option" @click="loadMoreTimeOptions2">
              <span>加载更多...</span>
            </div>
          </el-select>
        </div>
      </div>
      <div class="selector-right">
        <el-button type="success" @click="toggleAutoRotate">{{ isAutoRotate ? '停止旋转' : '开始旋转' }}</el-button>
        <el-button type="info" @click="resetView">重置视角</el-button>
      </div>
    </div>

    <div ref="chart3dRef" class="chart-container"></div>
    
    <!-- 坐标轴范围控制面板 -->
    <div class="axis-range-panel">
      <div class="range-control-group">
        <div class="range-control">
          <label>X轴范围 (垂直河道方向)</label>
          <div class="range-inputs">
            <el-input-number 
              v-model="xRange[0]" 
              :precision="1" 
              :step="1" 
              size="small"
              @change="updateAxisRange('x')"
              placeholder="最小值"
            />
            <span class="range-separator">-</span>
            <el-input-number 
              v-model="xRange[1]" 
              :precision="1" 
              :step="1" 
              size="small"
              @change="updateAxisRange('x')"
              placeholder="最大值"
            />
          </div>
          <el-slider 
            v-model="xRange" 
            range 
            :min="0" 
            :max="230" 
            :step="1"
            @change="updateAxisRange('x')"
            class="range-slider"
          />
        </div>
        
        <div class="range-control">
          <label>Y轴范围 (河道方向)</label>
          <div class="range-inputs">
            <el-input-number 
              v-model="yRange[0]" 
              :precision="1" 
              :step="1" 
              size="small"
              @change="updateAxisRange('y')"
              placeholder="最小值"
            />
            <span class="range-separator">-</span>
            <el-input-number 
              v-model="yRange[1]" 
              :precision="1" 
              :step="1" 
              size="small"
              @change="updateAxisRange('y')"
              placeholder="最大值"
            />
          </div>
          <el-slider 
            v-model="yRange" 
            range 
            :min="0" 
            :max="35" 
            :step="1"
            @change="updateAxisRange('y')"
            class="range-slider"
          />
        </div>
        
        <div class="range-control">
          <label>Z轴范围 (波长)</label>
          <div class="range-inputs">
            <el-input-number 
              v-model="zRange[0]" 
              :precision="1" 
              :step="10" 
              size="small"
              @change="updateAxisRange('z')"
              placeholder="最小值"
            />
            <span class="range-separator">-</span>
            <el-input-number 
              v-model="zRange[1]" 
              :precision="1" 
              :step="10" 
              size="small"
              @change="updateAxisRange('z')"
              placeholder="最大值"
            />
          </div>
          <el-slider 
            v-model="zRange" 
            range 
            :min="zSliderMin" 
            :max="zSliderMax" 
            :step="10"
            @change="updateAxisRange('z')"
            class="range-slider"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { VisualMapComponent, TooltipComponent, TitleComponent } from 'echarts/components';
import { timeQuery, datqQuery } from '@/api/data';
import 'echarts-gl';
import useECharts from '@/hooks/useEcharts';

// 注册必要的组件
echarts.use([CanvasRenderer, VisualMapComponent, TooltipComponent, TitleComponent]);

const chart3dRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;
let timer: number | null = null;
const isAutoRotate = ref(false);
const xRange = ref([0, 230]);
const yRange = ref([0, 35]);
const zRange = ref([1500, 1600]); // Z轴范围控制，动态调整
const zSliderMin = ref(1200); // Z轴滑动条最小值
const zSliderMax = ref(1800); // Z轴滑动条最大值
let allData = ref([]); // 存储所有数据点
let sensorData = ref(null); // 存储当前选中排体数据
const totalSensorCount = ref(0);
let hoveredChannel = ref(null); // 当前悬停的通道

// 排体选择器相关数据
const rowBodyNo=ref('25');
const selectedRowBody = ref('25');
const selectedTime1 = ref('');
const selectedTime2 = ref('');

// 时间选择器相关数据
const timeOptions1 = ref<string[]>([]);
const timeOptions2 = ref<string[]>([]);
const timeLoading1 = ref(false);
const timeLoading2 = ref(false);
const hasMoreTime1 = ref(true);
const hasMoreTime2 = ref(true);
const timePage1 = ref(1);
const timePage2 = ref(1);
const timePageSize = ref(10000);

// 存储查询到的数据
const timeData1 = ref<any[]>([]);
const timeData2 = ref<any[]>([]);

const rowBodyOptions = ref([
  { value: '19', label: '排体19号' },
  { value: '20', label: '排体20号' },
  { value: '21', label: '排体21号' },
  { value: '22', label: '排体22号' },
  { value: '24', label: '排体24号' },
  { value: '25', label: '排体25号' },
  { value: '26', label: '25号温度缆' },
  // { value: '26', label: '排体26号 - 双L型结构' },
  // { value: '27', label: '排体27号 - 十字型结构' }
]);
// 加载时间选项数据
const loadTimeOptions = async (selectorNumber: 1 | 2, page: number = 1, reset: boolean = false) => {
  const channels = sensorData.value?.channels;
  if (!channels) return;
  
  const channelKeys = Object.keys(channels).map((channelName) => {
    return channelName.replace('CH', '');
  });
  
  const loading = selectorNumber === 1 ? timeLoading1 : timeLoading2;
  const options = selectorNumber === 1 ? timeOptions1 : timeOptions2;
  const hasMore = selectorNumber === 1 ? hasMoreTime1 : hasMoreTime2;
  const currentPage = selectorNumber === 1 ? timePage1 : timePage2;
  
  loading.value = true;
  
  try {
    const response = await timeQuery(channelKeys.join(','), page, timePageSize.value);
    
    if (response.records && response.records.length > 0) {
      if (reset) {
        options.value = response.records;
      } else {
        options.value = [...options.value, ...response.records];
      }
      
      // 检查是否还有更多数据
      hasMore.value = response.records.length === timePageSize.value;
      currentPage.value = page;
    } else {
      hasMore.value = false;
    }
  } catch (error) {
    console.error('加载时间选项失败:', error);
    hasMore.value = false;
  } finally {
    loading.value = false;
  }
};

// 加载更多时间选项
const loadMoreTimeOptions1 = () => {
  if (!hasMoreTime1.value || timeLoading1.value) return;
  loadTimeOptions(1, timePage1.value + 1);
};

const loadMoreTimeOptions2 = () => {
  if (!hasMoreTime2.value || timeLoading2.value) return;
  loadTimeOptions(2, timePage2.value + 1);
};

// 时间选择器下拉框显示/隐藏事件
const onTimeDropdownVisible1 = (visible: boolean) => {
  if (visible && timeOptions1.value.length === 0) {
    timePage1.value = 1;
    loadTimeOptions(1, 1, true);
  }
};

const onTimeDropdownVisible2 = (visible: boolean) => {
  if (visible && timeOptions2.value.length === 0 && selectedTime1.value) {
    timePage2.value = 1;
    loadTimeOptions(2, 1, true);
  }
};

// 更新Z轴范围设置
const updateZAxisRange = () => {
  if (selectedTime1.value && selectedTime2.value) {
    // 两个时间都选择时，Z轴范围为差值范围 -100 到 100
    zSliderMin.value = -100;
    zSliderMax.value = 100;
    zRange.value = [-50, 50]; // 设置默认显示范围
  } else if (selectedTime1.value) {
    // 仅选择时间1时，Z轴范围为波长范围 1200 到 1800
    zSliderMin.value = 1500;
    zSliderMax.value = 1600;
    zRange.value = [1500, 1600]; // 设置默认显示范围
  } else {
    // 未选择时间时，使用默认波长范围
    zSliderMin.value = 1500;
    zSliderMax.value = 1600;
    zRange.value = [1500, 1600];
  }
  
  // 更新3D图表的Z轴范围
  if (chartInstance) {
    updateAxisRange('z');
  }
  
  console.log('Z轴范围已更新:', {
    sliderRange: [zSliderMin.value, zSliderMax.value],
    displayRange: zRange.value,
    time1: selectedTime1.value,
    time2: selectedTime2.value
  });
};

const onTimeChange1 = async (value: string) => {
  console.log('切换到时间点1:', value);
  
  // 清空时间点2的选择和数据
  selectedTime2.value = '';
  timeOptions2.value = [];
  timeData2.value = [];
  timePage2.value = 1;
  hasMoreTime2.value = true;
  
  if (!value) {
    timeData1.value = [];
    // 清空时间选择时也要更新Z轴范围
    updateZAxisRange();
    return;
  }
  
  const channels = sensorData.value?.channels;
  if (!channels) return;
  
  const channelKeys = Object.keys(channels).map((channelName) => {
    return channelName.replace('CH', '');
  });
  
  try {
    const response = await datqQuery({
      channels: channelKeys.join(','),
      time: value,
    });
    if (response) {
      timeData1.value = response;
      console.log('时间点1数据:', response);
      
      // 直接使用时间点1的数据更新3D图表
      updateChartWithSingleTimeData(response);
      
      // 更新Z轴范围设置
      updateZAxisRange();
    }
  } catch (error) {
    console.error('查询时间点1数据失败:', error);
  }
};

// 使用单个时间点数据更新3D图表
const updateChartWithSingleTimeData = (records: any[]) => {
  const channels = sensorData.value?.channels;
  if (!channels) return;
  
  // 创建通道数据映射
  const channelDataMap = new Map();
  
  // 处理返回的数据
  records.forEach(item => {
    if (item.channel && item.wavelength) {
      const wavelengths = item.wavelength.split('/').map(w => parseFloat(w));
      channelDataMap.set(item.channel.toString(), wavelengths);
    }
  });
  
  // 更新3D数据
  const updatedData = [];
  
  Object.keys(channels).forEach((channelName) => {
    const channelNumber = channelName.replace('CH', '');
    const channel = channels[channelName];
    const coordinates = channel.coordinates;
    
    const wavelengths = channelDataMap.get(channelNumber) || [];
    
    coordinates.forEach((coord, pointIndex) => {
      const wavelength = wavelengths[pointIndex] || 0;
      
      updatedData.push({
        value: [coord[0], coord[1],wavelength], // 使用波长值作为Z轴值
        channel: channelName,
        pointIndex: pointIndex,
        wavelength: wavelength
      });
    });
  });
  
  // 更新全局数据并重新渲染图表
  allData.value = updatedData;
  totalSensorCount.value = updatedData.length;

// 更新坐标轴范围
  updateAxisRanges();
  
  // 重新渲染图表
  if (chartInstance) {
    renderChart(updatedData);
  }
  
  console.log('单时间点数据更新完成，数据点数:', updatedData.length);
};

const onTimeChange2 = async (value: string) => {
  console.log('切换到时间点2:', value);
  
  if (!value || !selectedTime1.value) {
    timeData2.value = [];
    // 清空时间点2时也要更新Z轴范围
    updateZAxisRange();
    return;
  }
  
  const channels = sensorData.value?.channels;
  if (!channels) return;
  
  const channelKeys = Object.keys(channels).map((channelName) => {
    return channelName.replace('CH', '');
  });
  
  try {
    const response = await datqQuery({
      channels: channelKeys.join(','),
      time: value,
    });
    
    if (response) {
      timeData2.value = response;
      console.log('时间点2数据:', response);
      
      // 计算波长差值并更新3D图表
      calculateWavelengthDifference();
      
      // 更新Z轴范围设置
      updateZAxisRange();
    }
  } catch (error) {
    console.error('查询时间点2数据失败:', error);
  }
};

// 计算波长差值并更新3D图表
const calculateWavelengthDifference = () => {
  if (!timeData1.value.length || !timeData2.value.length) return;
  
  const channels = sensorData.value?.channels;
  if (!channels) return;
  
  // 创建通道数据映射
  const channelDataMap1 = new Map();
  const channelDataMap2 = new Map();
  
  // 处理时间点1的数据
  timeData1.value.forEach(item => {
    if (item.channel && item.wavelength) {
      const wavelengths = item.wavelength.split('/').map(w => parseFloat(w));
      channelDataMap1.set(item.channel.toString(), wavelengths);
    }
  });
  
  // 处理时间点2的数据
  timeData2.value.forEach(item => {
    if (item.channel && item.wavelength) {
      const wavelengths = item.wavelength.split('/').map(w => parseFloat(w));
      channelDataMap2.set(item.channel.toString(), wavelengths);
    }
  });
  
  // 计算差值并更新3D数据
  const updatedData = [];
  
  Object.keys(channels).forEach((channelName) => {
    const channelNumber = channelName.replace('CH', '');
    const channel = channels[channelName];
    const coordinates = channel.coordinates;
    
    const wavelengths1 = channelDataMap1.get(channelNumber) || [];
    const wavelengths2 = channelDataMap2.get(channelNumber) || [];
    
    coordinates.forEach((coord, pointIndex) => {
      const wavelength1 = wavelengths1[pointIndex] || 0;
      const wavelength2 = wavelengths2[pointIndex] || 0;
      const difference = wavelength2 - wavelength1;
      
      updatedData.push({
        value: [coord[0],coord[1],difference], 
        channel: channelName,
        pointIndex: pointIndex,
        wavelength1: wavelength1,
        wavelength2: wavelength2,
        difference: difference
      });
    });
  });
  
  // 更新全局数据并重新渲染图表
  allData.value = updatedData;
  totalSensorCount.value = updatedData.length;
  
  // 更新坐标轴范围
  updateAxisRanges();
  
  // 重新渲染图表
  if (chartInstance) {
    renderChart(updatedData);
  }
  
  console.log('波长差值计算完成，数据点数:', updatedData.length);
};

// 排体选择变化处理
const onRowBodyChange = async (value: string) => {
  console.log('切换到排体:', value);

  // 完全重置图表状态
  if (chartInstance) {
    // 清除所有系列数据
    chartInstance.clear();
    // 清除全局映射关系
    window.channelSeriesMap = {};
  }

  // 重置悬停状态
  hoveredChannel.value = null;
  
  // 重置时间选择器状态
  selectedTime1.value = '';
  selectedTime2.value = '';
  timeOptions1.value = [];
  timeOptions2.value = [];
  timeData1.value = [];
  timeData2.value = [];
  timePage1.value = 1;
  timePage2.value = 1;
  hasMoreTime1.value = true;
  hasMoreTime2.value = true;

  // 加载新的排体数据
  await loadSensorData(value);

  // 确保图表重新渲染
  if (chartInstance && allData.value.length > 0) {
    // 重置视角到默认状态
    resetView();
  }
};

// 加载指定排体的JSON数据
const loadSensorData = async (rowBodyNumber: string = '25') => {
  try {
    const response = await fetch(`/sensor_positions_${rowBodyNumber}.json`);
    const data = await response.json();
    const rowBodyKey = `排体${rowBodyNumber}号`;
    sensorData.value = data[rowBodyKey];

    // 生成3D数据点
    generateSensorPoints();
  } catch (error) {
    console.error('加载传感器数据失败:', error);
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
  // const channelKeys=Object.keys(channels).map((channelName, channelIndex)=>{
  //   return channelName.replace('CH','');
  // });
  // timeQuery(channelKeys.join(','))
  //   .then((res)=>{
  //     console.log('timequery res',res);
  //     timeOptions.value=res.records;
  //   })
  // 为每个通道生成数据点
  Object.keys(channels).forEach((channelName, channelIndex) => {
    const channel = channels[channelName];
    const coordinates = channel.coordinates;

    coordinates.forEach((coord, pointIndex) => {
      // 自动生成Z轴数据（高程变化）
      const z = 1500;

      points.push({
        value: [coord[0], coord[1], z],
        channel: channelName,
        channelIndex: channelIndex,
        pointIndex: pointIndex,
        description: channel.description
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

// 生成Z轴数据（自动生成模式）
const generateZValue = (channelName, pointIndex, coord) => {
  // 基于通道和位置生成有规律的Z值变化
  const baseHeight = {
    // 'CH1': 1400,  // 小U右侧
    // 'CH2': 1200,  // 大U底部（最低）
    // 'CH3': 1600,  // 大U右侧和顶部
    // 'CH4': 1300   // 小U左侧和底部
  };

  const base = baseHeight[channelName] || 1500;

  // 添加基于位置的变化
  const positionVariation = Math.sin(coord[0] * 0.1) * 80 + Math.cos(coord[1] * 0.1) * 60;

  // 添加随机噪声（控制在合理范围内）
  const noise = (Math.random() - 0.5) * 200;

  // 添加时间相关的变化（模拟实时监测）
  const timeVariation = Math.sin(Date.now() * 0.001 + pointIndex * 0.1) * 40;

  // 确保结果在1200-1800范围内
  const result = base + positionVariation + noise + timeVariation;
  return Math.max(1200, Math.min(1800, result));
};

// 更新坐标轴范围
const updateAxisRanges = () => {
  if (allData.value.length === 0) return;

  const xValues = allData.value.map(point => point.value[0]);
  const yValues = allData.value.map(point => point.value[1]);

  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);

  // 添加一些边距
  const xPadding = (maxX - minX) * 0.1;
  const yPadding = (maxY - minY) * 0.1;

  xRange.value = [(minX - xPadding).toFixed(0), (maxX + xPadding).toFixed(0)];
  yRange.value = [(minY - yPadding).toFixed(0), (maxY + yPadding).toFixed(0)];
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
      channel: 'DEFAULT',
      channelIndex: 0,
      pointIndex: i,
      description: '默认数据'
    });
  }

  allData.value = points;
  totalSensorCount.value = points.length;
};

// 根据X和Y轴范围过滤数据
const filterDataByRange = () => {
  const filteredData = allData.value.filter(point => {
    return point.value[0] >= xRange.value[0] && point.value[0] <= xRange.value[1] &&
      point.value[1] >= yRange.value[0] && point.value[1] <= yRange.value[1];
  });

  // 更新图表
  renderChart(filteredData);
};

// 更新轴范围
const updateAxisRange = (axis) => {
  if (!chartInstance) return;

  const option = chartInstance.getOption();

  if (axis === 'x') {
    option.xAxis3D.min = xRange.value[0];
    option.xAxis3D.max = xRange.value[1];
  } else if (axis === 'y') {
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
  if (params.componentType === 'xAxis3D') {
    const newValue = params.value;
    const currentRange = xRange.value;

    // 根据拖动方向调整范围
    if (Math.abs(newValue - currentRange[0]) < Math.abs(newValue - currentRange[1])) {
      // 更接近最小值，调整最小值
      updateAxisRange('x', newValue, currentRange[1]);
    } else {
      // 更接近最大值，调整最大值
      updateAxisRange('x', currentRange[0], newValue);
    }
  } else if (params.componentType === 'yAxis3D') {
    const newValue = params.value;
    const currentRange = yRange.value;

    // 根据拖动方向调整范围
    if (Math.abs(newValue - currentRange[0]) < Math.abs(newValue - currentRange[1])) {
      // 更接近最小值，调整最小值
      updateAxisRange('y', newValue, currentRange[1]);
    } else {
      // 更接近最大值，调整最大值
      updateAxisRange('y', currentRange[0], newValue);
    }
  }
};

// 更新Z轴数据
const updateZValues = () => {
  allData.value = allData.value.map(point => {
    const newZ = generateZValue(point.channel, point.pointIndex, [point.value[0], point.value[1]]);
    return {
      ...point,
      value: [point.value[0], point.value[1], newZ]
    };
  });

  filterDataByRange();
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
    chartInstance.on('click', handleAxisDrag);
    chartInstance.on('mousedrag', handleAxisDrag);

    // 添加鼠标悬停事件
    chartInstance.on('mouseover', (params) => {
      if (params.componentType === 'series' && params.seriesType === 'scatter3D' && typeof params.dataIndex === 'number') {
        // 通过dataIndex从原始数据中获取通道信息
        const pointData = data[params.dataIndex];
        if (pointData && pointData.channel) {
          hoveredChannel.value = pointData.channel;
          highlightChannel(pointData.channel);
        }
      }
    });

    chartInstance.on('mouseout', () => {
      hoveredChannel.value = null;
      clearHighlight();
    });
  }

  // 准备散点数据
  const scatterData = data.map(point => point.value);

  // 准备按通道分组的线条数据（用于通道高亮）
  const channelLines = {};
  data.forEach(point => {
    if (!channelLines[point.channel]) {
      channelLines[point.channel] = [];
    }
    channelLines[point.channel].push(point.value);
  });

  // 准备按顺序连接的线条数据（新增功能）
  const sequentialLineData = data.map(point => point.value);

  // 创建系列数据
  const series = [];

  // 添加散点系列
  series.push({
    type: 'scatter3D',
    data: scatterData,
    symbolSize: 6,
    itemStyle: {
      opacity: 0.8
    },
    emphasis: {
      itemStyle: {
        opacity: 1,
        borderWidth: 2,
        borderColor: '#fff'
      }
    }
  });

  // 添加按顺序连接的线条系列（主要连接线）
  series.push({
    type: 'line3D',
    data: sequentialLineData,
    lineStyle: {
      width: 1.5,
      opacity: 0.6,
      color: '#ffffff'
    },
    itemStyle: {
      opacity: 0
    },
    silent: true
  });

  // 为每个通道添加线条系列（用于高亮显示）
  const channelColors = {
    'CH1': '#ff6b6b',
    'CH2': '#4ecdc4',
    'CH3': '#45b7d1',
    'CH4': '#96ceb4'
  };

  // 存储通道与系列索引的映射关系
  const channelSeriesMap = {};
  let seriesIndex = 2; // 前面有scatter3D(0)和sequential line(1)

  Object.keys(channelLines).forEach(channel => {
    channelSeriesMap[channel] = seriesIndex;
    series.push({
      type: 'line3D',
      data: channelLines[channel],
      lineStyle: {
        width: 2,
        opacity: hoveredChannel.value === channel ? 0.9 : 0.3,
        color: channelColors[channel] || '#ffffff'
      },
      silent: true
    });
    seriesIndex++;
  });

  // 将映射关系存储到全局变量中供高亮函数使用
  window.channelSeriesMap = channelSeriesMap;

  const option = {
    title: {
      text: '排体传感器点位分布图',
      subtext: '(实时监测数据)',
      left: 'center',
      textStyle: {
        color: '#eee',
        fontSize: 18
      },
      subtextStyle: {
        color: '#aaa',
        fontSize: 12
      }
    },
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        if (params.componentType === 'series' && params.data) {
          const point = data[params.dataIndex];
          if (point) {
            return `通道: ${point.channel}<br/>` +
              `位置: (${point.value[0].toFixed(1)}, ${point.value[1].toFixed(1)})<br/>` +
              `Z轴数值: ${point.value[2].toFixed(2)}mm<br/>` +
              `点位索引: ${point.pointIndex + 1}`;
          }
        }
        return `位置: (${params.value[0].toFixed(2)}, ${params.value[1].toFixed(2)})<br/>Z轴数值: ${params.value[2].toFixed(2)}mm`;
      }
    },
    backgroundColor: '#041029',

    visualMap: {
      type: 'continuous',
      min: zRange.value[0],
      max: zRange.value[1],
      dimension: 2,
      calculable: true,
      seriesIndex: 0,
      inRange: {
        color: ['#313695', '#4575b4', '#74add1', '#abd9e9', '#e0f3f8', '#ffffcc', '#fee090', '#fdae61', '#f46d43', '#d73027', '#a50026']
      },
      textStyle: {
        color: '#fff',
        fontSize: 12
      },
      orient: 'vertical',
      right: 30,
      top: 'center',
      itemWidth: 15,
      itemHeight: 200,
      text: ['高', '低'],
      precision: 0,
      formatter: (value) => value.toFixed(0) ,
      show: true
    },

    xAxis3D: {
      type: 'value',
      name: '垂直河道方向',
      nameTextStyle: {
        color: '#eee',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#eee'
        }
      },
      min: xRange.value[0],
      max: xRange.value[1]
    },
    yAxis3D: {
      type: 'value',
      name: '河道方向',
      nameTextStyle: {
        color: '#eee',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#eee'
        }
      },
      min: yRange.value[0],
      max: yRange.value[1]
    },
    zAxis3D: {
      type: 'value',
      name: '波长',
      nameTextStyle: {
        color: '#eee',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#eee'
        }
      },
      min: zRange.value[0],
      max: zRange.value[1]
    },
    grid3D: {
      viewControl: {
        projection: 'perspective',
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
        animationEasingUpdate: 'cubicOut'
      },
      light: {
        main: {
          intensity: 1.2,
          shadow: true
        },
        ambient: {
          intensity: 0.3
        }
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
          color: 'rgba(255,255,255,0.2)',
          width: 1
        }
      }
    },
    series: series
  };

  chartInstance.setOption(option);
};

// 高亮显示同通道点位
const highlightChannel = (channel) => {
  if (!chartInstance || !window.channelSeriesMap) return;

  const option = chartInstance.getOption();
  const channelSeriesMap = window.channelSeriesMap;

  // 更新所有通道线条系列的样式
  Object.keys(channelSeriesMap).forEach(ch => {
    const seriesIndex = channelSeriesMap[ch];
    if (option.series[seriesIndex] && option.series[seriesIndex].type === 'line3D') {
      if (ch === channel) {
        // 高亮当前通道
        option.series[seriesIndex].lineStyle.opacity = 0.9;
        option.series[seriesIndex].lineStyle.width = 4;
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
    Object.keys(window.channelSeriesMap).forEach(ch => {
      const seriesIndex = window.channelSeriesMap[ch];
      if (option.series && option.series[seriesIndex] && option.series[seriesIndex].type === 'line3D') {
        option.series[seriesIndex].lineStyle.opacity = 0.3;
        option.series[seriesIndex].lineStyle.width = 2;
      }
    });

    chartInstance.setOption(option);
  }
};

// 启动定时更新
// const startTimer = () => {
//   timer = window.setInterval(() => {
//     updateZValues();
//   }, 60000); // 每30秒更新一次
// };

onMounted(async () => {
  // 加载传感器数据（默认加载25号排体）
  await loadSensorData(selectedRowBody.value);

  // 启动定时更新
  // startTimer();

  // 响应窗口大小变化
  window.addEventListener('resize', () => {
    chartInstance?.resize();
  });
});

onUnmounted(() => {
  // 清理定时器和图表实例
  if (timer) {
    clearInterval(timer);
    timer = null;
  }

  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }

  // 移除窗口大小变化监听
  window.removeEventListener('resize', () => {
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