<template>
  <div class="surface-display-container">
    <div class="selector-panel">
      <div class="selector-left">
        <div class="selector-item">
          <label>选择排体:</label>
          <el-select v-model="selectedRowBody" placeholder="请选择排体" style="width: 200px" @change="onRowBodyChange">
            <el-option v-for="opt in rowBodyOptions" :key="opt.value" :label="opt.label" :value="opt.value" />
          </el-select>
        </div>
        <div class="selector-item">
          <label>时间点 1:</label>
          <el-date-picker
            v-model="selectedTime1"
            placeholder="请选择时间点 1"
            style="width: 250px"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :clearable="false"
            type="datetime"
            @change="onTimeChange1"
          />
        </div>
        <div class="selector-item">
          <label>时间点 2:</label>
          <el-date-picker
            v-model="selectedTime2"
            placeholder="请选择时间点 2"
            style="width: 250px"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :clearable="false"
            type="datetime"
            :disabled="!selectedTime1"
            @change="onTimeChange2"
          />
        </div>
        <div class="selector-item">
          <el-switch v-model="showCables" active-text="光缆" inactive-text="隐藏" @change="onDisplayToggle" />
        </div>
<!--        <div class="selector-item">-->
<!--          <el-switch v-model="showWireframe" active-text="线框" inactive-text="实体" @change="onDisplayToggle" />-->
<!--        </div>-->
<!--        <div class="selector-item">-->
<!--          <el-button type="primary" size="small" @click="showScaleConfig = !showScaleConfig">-->
<!--            {{ showScaleConfig ? '隐藏' : '显示' }}比例配置-->
<!--          </el-button>-->
<!--        </div>-->
      </div>
      <div class="selector-right">
        <el-button type="success" @click="toggleAutoRotate">{{ isAutoRotate ? '停止旋转' : '开始旋转' }}</el-button>
        <el-button type="info" @click="resetView">重置视角</el-button>
      </div>
    </div>

    <!-- 比例配置面板 -->
<!--    <div v-if="showScaleConfig" class="scale-config-panel">-->
<!--      <div class="config-section-title">显示比例配置</div>-->
<!--      <div class="config-row">-->
<!--        <div class="config-item">-->
<!--          <label>X轴缩放:</label>-->
<!--          <el-slider v-model="scaleX" :min="0.1" :max="5" :step="0.1" show-input style="width: 200px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>Y轴缩放:</label>-->
<!--          <el-slider v-model="scaleY" :min="0.1" :max="5" :step="0.1" show-input style="width: 200px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>Z轴缩放:</label>-->
<!--          <el-slider v-model="scaleZ" :min="1" :max="50" :step="1" show-input style="width: 200px" @change="onScaleChange" />-->
<!--        </div>-->
<!--      </div>-->
<!--      -->
<!--      <div class="config-section-title">盒子尺寸配置</div>-->
<!--      <div class="config-row">-->
<!--        <div class="config-item">-->
<!--          <label>盒子宽度:</label>-->
<!--          <el-slider v-model="boxWidth" :min="50" :max="500" :step="10" show-input style="width: 200px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>盒子高度:</label>-->
<!--          <el-slider v-model="boxHeight" :min="20" :max="200" :step="10" show-input style="width: 200px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>盒子深度:</label>-->
<!--          <el-slider v-model="boxDepth" :min="20" :max="300" :step="10" show-input style="width: 200px" @change="onScaleChange" />-->
<!--        </div>-->
<!--      </div>-->
<!--      -->
<!--      <div class="config-section-title">坐标轴范围配置（固定值）</div>-->
<!--      <div class="config-row">-->
<!--        <div class="config-item">-->
<!--          <label>X轴最小值:</label>-->
<!--          <el-input-number v-model="axisXMin" :min="-1000" :max="1000" :step="10" style="width: 150px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>X轴最大值:</label>-->
<!--          <el-input-number v-model="axisXMax" :min="-1000" :max="1000" :step="10" style="width: 150px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>Y轴最小值:</label>-->
<!--          <el-input-number v-model="axisYMin" :min="-1000" :max="1000" :step="10" style="width: 150px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>Y轴最大值:</label>-->
<!--          <el-input-number v-model="axisYMax" :min="-1000" :max="1000" :step="10" style="width: 150px" @change="onScaleChange" />-->
<!--        </div>-->
<!--      </div>-->
<!--      <div class="config-row">-->
<!--        <div class="config-item">-->
<!--          <label>Z轴最小值:</label>-->
<!--          <el-input-number v-model="axisZMin" :min="-50000" :max="50000" :step="50" style="width: 150px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <label>Z轴最大值:</label>-->
<!--          <el-input-number v-model="axisZMax" :min="-50000" :max="50000" :step="50" style="width: 150px" @change="onScaleChange" />-->
<!--        </div>-->
<!--        <div class="config-item">-->
<!--          <el-button type="warning" size="small" @click="resetScale">重置所有配置</el-button>-->
<!--          <el-button type="success" size="small" @click="copyScaleConfig">复制配置</el-button>-->
<!--        </div>-->
<!--      </div>-->
<!--      <div class="config-info">-->
<!--        当前配置: 比例(X={{ scaleX }}, Y={{ scaleY }}, Z={{ scaleZ }}) | 盒子({{ boxWidth }}×{{ boxHeight }}×{{ boxDepth }}) | X轴[{{ axisXMin }}, {{ axisXMax }}] | Y轴[{{ axisYMin }}, {{ axisYMax }}] | Z轴[{{ axisZMin }}, {{ axisZMax }}]-->
<!--      </div>-->
<!--    </div>-->

    <div ref="chart3dRef" class="surface-chart-container" />

    <div class="legend-bar">
      <div class="legend-item">
        <span class="legend-color" style="background:#313695" />
        <span>凹陷</span>
      </div>
      <div class="legend-item">
        <span class="legend-color" style="background:#ffffcc" />
        <span>中性</span>
      </div>
      <div class="legend-item">
        <span class="legend-color" style="background:#a50026" />
        <span>凸起</span>
      </div>
      <div class="legend-divider" />
      <div class="legend-item">
        <span class="legend-line" style="background:#FFD700" />
        <span>大U光缆</span>
      </div>
      <div class="legend-item">
        <span class="legend-line" style="background:#00CED1" />
        <span>小U光缆</span>
      </div>
      <div v-if="surfaceData?.hasBrokenCable" class="legend-item">
        <span class="legend-line" style="background:#808080; border-style: dashed" />
        <span>#25断裂补偿段</span>
      </div>
      <div class="legend-info">
        <span>排体 {{ selectedRowBody }} | 网格 {{ surfaceData?.gridWidth || 0 }}×{{ surfaceData?.gridHeight || 0 }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { VisualMapComponent, TooltipComponent, TitleComponent } from 'echarts/components'
import { getSurfaceSingle, getDefaultTime, type SurfaceMeshVO } from '@/api/data'
import 'echarts-gl'
import dayjs from 'dayjs'
import { ElMessage } from 'element-plus'

echarts.use([CanvasRenderer, VisualMapComponent, TooltipComponent, TitleComponent])

// --- 常量 ---
const CONSTANTS = {
  IDLE_TIMEOUT: 10000,
  UPDATE_INTERVAL: 30000,
  // 3D 显示比例配置（固定）
  SCALE: {
    X: 1,      // X轴缩放比例（长度方向）
    Y: 1,      // Y轴缩放比例（宽度方向）
    Z: 10,     // Z轴缩放比例（形变方向，放大显示）
  },
  // 3D 盒子尺寸配置（固定）
  BOX: {
    WIDTH: 500,   // X方向盒子宽度
    HEIGHT: 100,  // Y方向盒子高度
    DEPTH: 300,   // Z方向盒子深度
  },
  // 坐标轴范围配置
  AXIS_RANGE: {
    X_MIN: 0,      // X轴最小值（米）
    X_MAX: 200,    // X轴最大值（米）- 软体排长度
    Y_MIN: 0,      // Y轴最小值（米）
    Y_MAX: 40,     // Y轴最大值（米）- 软体排宽度
    // Z轴范围根据数据动态计算，以下为默认值
    Z_MIN: -500,
    Z_MAX: 500,
  }
}

// --- 响应式状态 ---
const chart3dRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

const selectedRowBody = ref('25')
const selectedTime1 = ref('')
const selectedTime2 = ref('')
const loading = ref(false)

const isAutoRotate = ref(false)
const showCables = ref(true)
const showWireframe = ref(false)
const showScaleConfig = ref(false)

// 比例配置
const scaleX = ref(CONSTANTS.SCALE.X)
const scaleY = ref(CONSTANTS.SCALE.Y)
const scaleZ = ref(CONSTANTS.SCALE.Z)
const boxWidth = ref(CONSTANTS.BOX.WIDTH)
const boxHeight = ref(CONSTANTS.BOX.HEIGHT)
const boxDepth = ref(CONSTANTS.BOX.DEPTH)

// 坐标轴范围配置（固定值，可通过UI调整）
const axisXMin = ref(CONSTANTS.AXIS_RANGE.X_MIN)
const axisXMax = ref(CONSTANTS.AXIS_RANGE.X_MAX)
const axisYMin = ref(CONSTANTS.AXIS_RANGE.Y_MIN)
const axisYMax = ref(CONSTANTS.AXIS_RANGE.Y_MAX)
const axisZMin = ref(CONSTANTS.AXIS_RANGE.Z_MIN)
const axisZMax = ref(CONSTANTS.AXIS_RANGE.Z_MAX)

const surfaceData = shallowRef<SurfaceMeshVO | null>(null)

const rowBodyOptions = [
  { value: '19', label: '排体 19 号' },
  { value: '20', label: '排体 20 号' },
  { value: '21', label: '排体 21 号' },
  { value: '22', label: '排体 22 号' },
  { value: '23', label: '排体 23 号' },
  { value: '24', label: '排体 24 号' },
  { value: '25', label: '排体 25 号' },
]

let updateTimer: number | null = null
let idleTimer: number | null = null

// ==================== 数据获取 ====================

const fetchSurfaceData = async () => {
  if (!selectedTime1.value || !selectedTime2.value || !selectedRowBody.value) return

  loading.value = true
  try {
    console.log('请求曲面数据:', {
      time1: selectedTime1.value,
      time2: selectedTime2.value,
      rowBody: selectedRowBody.value,
    })
    
    const data = await getSurfaceSingle({
      time1: selectedTime1.value,
      time2: selectedTime2.value,
      rowBody: selectedRowBody.value,
    })
    
    console.log('接收到曲面数据:', {
      hasData: !!data,
      rowBody: data?.rowBody,
      gridWidth: data?.gridWidth,
      gridHeight: data?.gridHeight,
      zGridIsArray: Array.isArray(data?.zGrid),
      zGridLength: data?.zGrid?.length,
      firstRowLength: data?.zGrid?.[0]?.length,
      sampleZValues: data?.zGrid?.[0]?.slice(0, 5), // 前5个Z值样本
    })
    
    if (data) {
      surfaceData.value = data
      await nextTick()
      renderSurfaceChart(data)
    } else {
      console.warn('后端返回数据为空')
      ElMessage.warning('未获取到曲面数据')
    }
  } catch (error) {
    console.error('获取曲面数据失败:', error)
    ElMessage.error('获取曲面数据失败，请检查后端服务')
  } finally {
    loading.value = false
  }
}

// ==================== 事件处理 ====================

const onRowBodyChange = async (val: string) => {
  if (chartInstance) {
    chartInstance.clear()
  }
  surfaceData.value = null
  if (selectedTime1.value) {
    onTimeChange1(selectedTime1.value)
  }
}

const onTimeChange1 = async (val: string) => {
  if (!val) return
  if (!selectedTime2.value) {
    selectedTime2.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
  }
  if (selectedTime2.value) {
    onTimeChange2(selectedTime2.value)
  }
}

const onTimeChange2 = async (val: string) => {
  if (!val || !selectedTime1.value) return
  await fetchSurfaceData()
}

const onDisplayToggle = () => {
  if (surfaceData.value) {
    renderSurfaceChart(surfaceData.value)
  }
}

const onScaleChange = () => {
  if (surfaceData.value) {
    renderSurfaceChart(surfaceData.value)
  }
}

const resetScale = () => {
  scaleX.value = CONSTANTS.SCALE.X
  scaleY.value = CONSTANTS.SCALE.Y
  scaleZ.value = CONSTANTS.SCALE.Z
  boxWidth.value = CONSTANTS.BOX.WIDTH
  boxHeight.value = CONSTANTS.BOX.HEIGHT
  boxDepth.value = CONSTANTS.BOX.DEPTH
  axisXMin.value = CONSTANTS.AXIS_RANGE.X_MIN
  axisXMax.value = CONSTANTS.AXIS_RANGE.X_MAX
  axisYMin.value = CONSTANTS.AXIS_RANGE.Y_MIN
  axisYMax.value = CONSTANTS.AXIS_RANGE.Y_MAX
  axisZMin.value = CONSTANTS.AXIS_RANGE.Z_MIN
  axisZMax.value = CONSTANTS.AXIS_RANGE.Z_MAX
  onScaleChange()
}

const copyScaleConfig = () => {
  const config = {
    scaleX: scaleX.value,
    scaleY: scaleY.value,
    scaleZ: scaleZ.value,
    boxWidth: boxWidth.value,
    boxHeight: boxHeight.value,
    boxDepth: boxDepth.value,
    axisXMin: axisXMin.value,
    axisXMax: axisXMax.value,
    axisYMin: axisYMin.value,
    axisYMax: axisYMax.value,
    axisZMin: axisZMin.value,
    axisZMax: axisZMax.value,
  }
  navigator.clipboard.writeText(JSON.stringify(config, null, 2))
  ElMessage.success('配置已复制到剪贴板')
}

// ==================== 自动刷新 ====================

const handleUserActivity = () => {
  if (updateTimer) { clearInterval(updateTimer); updateTimer = null }
  if (idleTimer) clearTimeout(idleTimer)
  idleTimer = window.setTimeout(() => {
    updateTimer = window.setInterval(() => {
      selectedTime2.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
      onTimeChange2(selectedTime2.value)
    }, CONSTANTS.UPDATE_INTERVAL)
  }, CONSTANTS.IDLE_TIMEOUT)
}

// ==================== 图表渲染 ====================

const renderSurfaceChart = (mesh: SurfaceMeshVO) => {
  if (!chart3dRef.value) {
    console.error('chart3dRef 未初始化')
    return
  }
  if (!mesh) {
    console.error('mesh 数据为空')
    return
  }

  // 兼容后端可能返回的不同命名格式（zGrid 或 zgrid）
  const zGrid = (mesh as any).zGrid || (mesh as any).zgrid
  const { gridWidth, gridHeight } = mesh
  // 兼容后端字段名（Java Bean 对 xMin 生成 getxMin() → 序列化为 xmin）
  const xMin = (mesh as any).xMin ?? (mesh as any).xmin ?? 0
  const xMax = (mesh as any).xMax ?? (mesh as any).xmax ?? 200
  const yMin = (mesh as any).yMin ?? (mesh as any).ymin ?? 0
  const yMax = (mesh as any).yMax ?? (mesh as any).ymax ?? 40

  console.log('开始渲染曲面:', {
    rowBody: mesh.rowBody,
    gridWidth,
    gridHeight,
    xRange: [xMin, xMax],
    yRange: [yMin, yMax],
    zGridType: Array.isArray(zGrid) ? 'array' : typeof zGrid,
    zGridLength: Array.isArray(zGrid) ? zGrid.length : 'N/A',
    hasZGrid: !!(mesh as any).zGrid,
    hasZgrid: !!(mesh as any).zgrid,
  })

  if (!zGrid || !Array.isArray(zGrid) || zGrid.length === 0) {
    console.error('zGrid为空或无效，无法渲染曲面', { zGrid, mesh })
    ElMessage.error('曲面数据格式错误：zGrid字段缺失或为空')
    return
  }

  // 动态计算Z轴范围：从所有轨迹数据中提取Z值的最大最小值
  let zMin = Infinity
  let zMax = -Infinity
  const allTracks = [mesh.largeULeft, mesh.largeURight, mesh.largeUBottom, mesh.smallULeft, mesh.smallURight, mesh.smallUBottom]
  allTracks.forEach(track => {
    if (track && track.length > 0) {
      track.forEach(pt => {
        if (pt && pt.length >= 3 && pt[2] != null && !isNaN(pt[2])) {
          if (pt[2] < zMin) zMin = pt[2]
          if (pt[2] > zMax) zMax = pt[2]
        }
      })
    }
  })
  // 如果没有有效数据，使用默认范围
  if (!isFinite(zMin) || !isFinite(zMax)) {
    zMin = -500
    zMax = 500
  }
  // 上下各留10%空间（中间80%展示数据）
  const zRange = zMax - zMin
  const zPadding = zRange * 0.1 / 0.8  // 10%的空间对应的数值
  const dynamicZMin = Math.floor(zMin - zPadding)
  const dynamicZMax = Math.ceil(zMax + zPadding)

  // 更新Z轴范围
  axisZMin.value = dynamicZMin
  axisZMax.value = dynamicZMax

  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }

  chartInstance = echarts.init(chart3dRef.value)

  const series: any[] = []

  // 将 zGrid 存储到 window 上，供 equation.z 函数访问（避免闭包序列化问题）
  ;(window as any).__surfaceZGrid = zGrid
  ;(window as any).__surfaceGridWidth = gridWidth
  ;(window as any).__surfaceGridHeight = gridHeight
  ;(window as any).__surfaceXMin = xMin
  ;(window as any).__surfaceXMax = xMax
  ;(window as any).__surfaceYMin = yMin
  ;(window as any).__surfaceYMax = yMax

  // ECharts GL Surface 曲面（使用 equation 方式）
  // equation 模式：x/y 定义范围和步长，z 是一个函数 z(x, y) 返回高度值
  series.push({
    type: 'surface',
    wireframe: {
      show: true,
      lineStyle: { color: 'rgba(100,200,255,0.3)', width: 0.5 },
    },
    shading: 'color',
    itemStyle: {
      opacity: 0.7,
    },
    equation: {
      x: { min: xMin, max: xMax, step: (xMax - xMin) / 50 },
      y: { min: yMin, max: yMax, step: (yMax - yMin) / 20 },
      z: function (x: number, y: number) {
        const grid = (window as any).__surfaceZGrid
        const gw = (window as any).__surfaceGridWidth
        const gh = (window as any).__surfaceGridHeight
        const xm = (window as any).__surfaceXMin
        const xM = (window as any).__surfaceXMax
        const ym = (window as any).__surfaceYMin
        const yM = (window as any).__surfaceYMax
        if (!grid) return 0
        // 将 x,y 坐标映射回网格索引
        const i = Math.round((x - xm) / (xM - xm) * (gw - 1))
        const j = Math.round((y - ym) / (yM - ym) * (gh - 1))
        if (i >= 0 && i < gw && grid[i] && j >= 0 && j < grid[i].length) {
          const val = grid[i][j]
          return (val != null && !isNaN(val)) ? val : 0
        }
        return 0
      },
    },
    silent: true,
  })

  if (showCables.value) {
    const cableSets = [
      { data: mesh.largeULeft, color: '#FFD700', width: 3, name: '大U左侧' },
      { data: mesh.largeURight, color: '#FFD700', width: 3, name: '大U右侧' },
      { data: mesh.largeUBottom, color: '#FFD700', width: 3, name: '大U横边' },
      { data: mesh.smallULeft, color: '#00CED1', width: 2, name: '小U左侧' },
      { data: mesh.smallURight, color: '#00CED1', width: 2, name: '小U右侧' },
      { data: mesh.smallUBottom, color: '#00CED1', width: 2, name: '小U横边' },
    ]

    cableSets.forEach(cable => {
      if (!cable.data || cable.data.length < 2) return

      const isBrokenRight = cable === cableSets[1] && mesh.hasBrokenCable
      const ghostIndices = mesh.ghostCableIndices || []

      if (isBrokenRight && ghostIndices.length > 0) {
        const normalPts: number[][] = []
        const ghostPts: number[][] = []
        cable.data.forEach((pt, idx) => {
          if (ghostIndices.includes(idx)) {
            ghostPts.push(pt)
          } else {
            normalPts.push(pt)
          }
        })
        if (ghostPts.length >= 2) {
          series.push({
            type: 'line3D', data: ghostPts,
            lineStyle: { color: '#808080', width: 2, type: 'dashed', opacity: 0.6 },
            itemStyle: { opacity: 0 }, silent: true,
          })
        }
        if (normalPts.length >= 2) {
          series.push({
            type: 'line3D', data: normalPts,
            lineStyle: { color: cable.color, width: cable.width, opacity: 0.9 },
            itemStyle: { opacity: 0 }, silent: true,
          })
        }
      } else {
        series.push({
          type: 'line3D', data: cable.data,
          lineStyle: { color: cable.color, width: cable.width, opacity: 0.9 },
          itemStyle: { opacity: 0 }, silent: true,
        })
      }

      // 传感器散点（小圆点），鼠标悬停显示形变值
      if (cable.data && cable.data.length > 0) {
        if (isBrokenRight && ghostIndices.length > 0) {
          // 补偿段散点（灰色）
          const ghostScatter = cable.data
            .map((pt, idx) => ({ value: pt, name: cable.name + '(补偿)', pointIndex: idx }))
            .filter((_, idx) => ghostIndices.includes(idx))
          if (ghostScatter.length > 0) {
            series.push({
              type: 'scatter3D',
              data: ghostScatter,
              symbolSize: 3,
              itemStyle: { color: '#808080', opacity: 0.6 },
              emphasis: { itemStyle: { color: '#fff', opacity: 1, borderColor: '#808080', borderWidth: 2 } },
              silent: false,
            })
          }
          // 正常段散点
          const normalScatter = cable.data
            .map((pt, idx) => ({ value: pt, name: cable.name, pointIndex: idx }))
            .filter((_, idx) => !ghostIndices.includes(idx))
          if (normalScatter.length > 0) {
            series.push({
              type: 'scatter3D',
              data: normalScatter,
              symbolSize: 4,
              itemStyle: { color: cable.color, opacity: 0.85, borderColor: '#fff', borderWidth: 0.5 },
              emphasis: { itemStyle: { color: '#fff', opacity: 1, borderColor: cable.color, borderWidth: 2 } },
              silent: false,
            })
          }
        } else {
          const scatterData = cable.data.map((pt, idx) => ({
            value: pt,
            name: cable.name,
            pointIndex: idx,
          }))
          series.push({
            type: 'scatter3D',
            data: scatterData,
            symbolSize: 4,
            itemStyle: {
              color: cable.color,
              opacity: 0.85,
              borderColor: '#fff',
              borderWidth: 0.5,
            },
            emphasis: {
              itemStyle: {
                color: '#fff',
                opacity: 1,
                borderColor: cable.color,
                borderWidth: 2,
              },
              label: {
                show: false,
              },
            },
            silent: false,
          })
        }
      }
    })
  }

  const option: any = {
    backgroundColor: '#041029',
    title: {
      text: `排体 ${mesh.rowBody} 排体变形可视化`,
      subtext: '三维空间曲面网格',
      left: 'center',
      textStyle: { color: '#eee', fontSize: 18 },
      subtextStyle: { color: '#aaa', fontSize: 12 },
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        if (params.value && params.value.length >= 3) {
          const x = params.value[0]
          const y = params.value[1]
          const z = params.value[2]
          // 散点（传感器）显示详细信息
          if (params.seriesType === 'scatter3D') {
            const name = params.data?.name || '传感器'
            const idx = params.data?.pointIndex ?? ''
            return `<b>${name}</b> #${idx}<br/>`
              + `X(长度): ${x.toFixed(1)} m<br/>`
              + `Y(宽度): ${y.toFixed(1)} m<br/>`
              + `形变值: <b style="color:#ff6600">${z.toFixed(2)} mm</b>`
          }
          // 曲面网格点
          return `X(长度): ${x.toFixed(1)} m<br/>`
            + `Y(宽度): ${y.toFixed(1)} m<br/>`
            + `Z(形变): ${z.toFixed(2)} mm`
        }
        return ''
      },
    },
    visualMap: {
      type: 'continuous',
      min: axisZMin.value,
      max: axisZMax.value,
      dimension: 2,
      calculable: true,
      seriesIndex: 0,
      inRange: {
        color: [
          '#313695', '#4575b4', '#74add1', '#abd9e9',
          '#e0f3f8', '#ffffcc',
          '#fee090', '#fdae61', '#f46d43', '#d73027', '#a50026',
        ],
      },
      textStyle: { color: '#fff', fontSize: 12 },
      orient: 'vertical',
      right: 30,
      top: 'center',
      itemWidth: 15,
      itemHeight: 200,
      text: ['凸起 (mm)', '凹陷 (mm)'],
      precision: 1,
      show: true,
    },
    xAxis3D: {
      type: 'value',
      name: '长度 (m)',
      nameTextStyle: { color: '#eee', fontSize: 12 },
      axisLine: { lineStyle: { color: '#eee' } },
      min: axisXMin.value,
      max: axisXMax.value,
      splitLine: { show: true, lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    yAxis3D: {
      type: 'value',
      name: '宽度 (m)',
      nameTextStyle: { color: '#eee', fontSize: 12 },
      axisLine: { lineStyle: { color: '#eee' } },
      min: axisYMin.value,
      max: axisYMax.value,
      splitLine: { show: true, lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    zAxis3D: {
      type: 'value',
      name: '形变 (mm)',
      nameTextStyle: { color: '#eee', fontSize: 12 },
      axisLine: { lineStyle: { color: '#eee' } },
      min: axisZMin.value,
      max: axisZMax.value,
      splitLine: { show: true, lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    grid3D: {
      viewControl: {
        projection: 'perspective',
        autoRotate: isAutoRotate.value,
        autoRotateSpeed: 6,
        distance: 350,
        alpha: 40,
        beta: 30,
        center: [0, 0, 0],
        minDistance: 80,
        maxDistance: 600,
        rotateSensitivity: 2,
        zoomSensitivity: 2,
        panSensitivity: 3,
        animation: true,
        damping: 0.8,
      },
      light: {
        main: { intensity: 1.5, shadow: true, shadowQuality: 'medium' },
        ambient: { intensity: 0.4 },
      },
      boxWidth: boxWidth.value,
      boxHeight: boxHeight.value,
      boxDepth: boxDepth.value,
      environment: '#041029',
      splitLine: {
        show: true,
        lineStyle: { color: 'rgba(255,255,255,0.08)', width: 0.5 },
      },
    },
    series: series,
  }

  chartInstance.setOption(option)
  
  console.log('曲面渲染完成:', {
    seriesCount: series.length,
    gridSize: `${gridWidth}×${gridHeight}`,
    showCables: showCables.value,
  })
}

// ==================== 交互控制 ====================

const toggleAutoRotate = () => {
  isAutoRotate.value = !isAutoRotate.value
  if (chartInstance) {
    chartInstance.setOption({
      grid3D: [{ viewControl: { autoRotate: isAutoRotate.value } }],
    } as any)
  }
}

const resetView = () => {
  if (chartInstance) {
    chartInstance.setOption({
      grid3D: [{
        viewControl: {
          alpha: 40, beta: 30, distance: 350, center: [0, 0, 0],
          autoRotate: isAutoRotate.value,
        },
      }],
    } as any)
  }
}

// ==================== 生命周期 ====================

onMounted(async () => {
  const defTime = await getDefaultTime(selectedRowBody.value)
  selectedTime1.value = defTime as unknown as string
  if (!selectedTime2.value) {
    selectedTime2.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
  }
  await onTimeChange2(selectedTime2.value)

  ;['mousemove', 'mousedown', 'keydown'].forEach(ev =>
    window.addEventListener(ev, handleUserActivity)
  )
  handleUserActivity()

  window.addEventListener('resize', () => {
    chartInstance?.resize()
  })
})

onUnmounted(() => {
  if (updateTimer) clearInterval(updateTimer)
  if (idleTimer) clearTimeout(idleTimer)
  window.removeEventListener('resize', () => {
    chartInstance?.resize()
  })
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
})
</script>

<style scoped>
.surface-display-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #041029;
}

.selector-panel {
  padding: 12px 20px;
  background-color: #041029;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.scale-config-panel {
  padding: 15px 20px;
  background-color: rgba(4, 16, 41, 0.95);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.config-section-title {
  color: #4a9eff;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(74, 158, 255, 0.3);
}

.config-row {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.config-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.config-item label {
  color: #ddd;
  font-size: 13px;
  white-space: nowrap;
  min-width: 80px;
}

.config-info {
  color: #888;
  font-size: 12px;
  padding: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  font-family: 'Courier New', monospace;
}

.selector-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.selector-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.selector-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.selector-item label {
  color: #ddd;
  font-size: 13px;
  white-space: nowrap;
}

.surface-chart-container {
  flex: 1;
  min-height: 800px;
  position: relative;
}

.legend-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 20px;
  background-color: rgba(4, 16, 41, 0.95);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #bbb;
  font-size: 12px;
}

.legend-color {
  display: inline-block;
  width: 16px;
  height: 12px;
  border-radius: 2px;
}

.legend-line {
  display: inline-block;
  width: 24px;
  height: 3px;
  border-radius: 1px;
}

.legend-divider {
  width: 1px;
  height: 16px;
  background: rgba(255, 255, 255, 0.2);
}

.legend-info {
  margin-left: auto;
  color: #888;
  font-size: 12px;
}
</style>
