# 前端改造说明 - 后端计算模式

## 改造概述

将原本在前端进行的形变计算逻辑迁移到后端，前端只负责调用接口和渲染结果。

## 新增文件

| 文件 | 说明 |
|------|------|
| `index_new.vue` | 改造后的新页面（使用后端计算） |
| `README_改造说明.md` | 本说明文档 |

## 修改文件

| 文件 | 修改内容 |
|------|---------|
| `src/api/data.ts` | 新增 `calculateDeformation` 接口和 `SensorDataPoint` 类型 |

## 核心改动对比

### 原版 (index.vue)
```
前端获取原始数据 → 6 步计算管道 → 渲染图表
```

### 新版 (index_new.vue)
```
前端调用后端接口 → 直接获取计算结果 → 渲染图表
```

## 改造要点

### 1. 新增 API 方法 (`src/api/data.ts`)

```typescript
// 调用后端计算接口
export function calculateDeformation(data: {
  rowBodyNo: string;
  time1: string;
  time2: string;
}): Promise<any>

// 数据点类型
export interface SensorDataPoint {
  x: number;
  y: number;
  strain: number;
  deformation: number;
  channel: string;
  pointIndex: number;
}
```

### 2. 核心计算逻辑变更

**原版** - 前端 6 步计算管道：
```typescript
const calculateWavelengthDifference = () => {
  // 1. 数据合并
  // 2. 空间滤波
  // 3. 信号去噪
  // 4. 基准修正
  // 5. 物理反演
  // 6. 更新全局状态
}
```

**新版** - 调用后端接口：
```typescript
const fetchDeformationData = async () => {
  const result = await calculateDeformation({
    rowBodyNo: selectedRowBody.value,
    time1: selectedTime1.value,
    time2: selectedTime2.value,
  });
  
  const processedData = transformBackendData(result.data.dataPoints);
  updateGlobalData(processedData, result.data.totalSensorCount);
}
```

### 3. 时间变化处理简化

**原版** `onTimeChange1` / `onTimeChange2`：
- 调用 `datqQuery` 获取原始波长数据
- 存储到 `timeData1` / `timeData2`
- 触发 `calculateWavelengthDifference()`

**新版**：
- 不再获取原始数据
- 直接调用 `fetchDeformationData()`

### 4. 数据格式转换

```typescript
const transformBackendData = (dataPoints: SensorDataPoint[]) => {
  return dataPoints.map((point: SensorDataPoint) => ({
    value: [point.x, point.y, point.strain, point.deformation],
    channel: point.channel,
    pointIndex: point.pointIndex,
    deformation: point.deformation,
    // ...
  }));
}
```

## 保留部分

以下内容与原版完全一致，未做修改：

- ✅ ECharts 渲染逻辑 (`renderChart`)
- ✅ 图表初始化 (`initChart`)
- ✅ 图例切换、高亮、Tooltip
- ✅ 坐标轴范围控制
- ✅ 数据导出功能
- ✅ 自动刷新机制
- ✅ 所有样式

## 测试步骤

### 1. 准备环境

确保后端服务已启动，新接口可访问：
```
GET /basic/basicData/calculateDeformation?rowBodyNo=25&time1=2025-03-09 10:00:00&time2=2025-03-09 14:00:00
```

### 2. 临时替换测试

```bash
# 备份原文件
cp src/views/dashboard/index.vue src/views/dashboard/index.vue.bak

# 替换为新版本
cp src/views/dashboard/index_new.vue src/views/dashboard/index.vue

# 启动前端测试
npm run dev
```

### 3. 验证功能

- [ ] 选择排体后正常加载
- [ ] 选择时间点后图表正常渲染
- [ ] 形变/微应变切换正常
- [ ] 坐标轴范围调整正常
- [ ] Tooltip 显示正确
- [ ] 数据导出功能正常
- [ ] 自动刷新正常

### 4. 数据对比

对比原版和新版的计算结果：
- 同一排体、同一时间点
- 形变数值是否一致
- 图表显示是否一致

### 5. 恢复原版

```bash
# 测试完成后恢复
cp src/views/dashboard/index.vue.bak src/views/dashboard/index.vue
```

## 正式切换

测试无误后，有两种方案：

### 方案 A：直接替换
```bash
# 删除备份，正式使用新版本
rm src/views/dashboard/index.vue.bak
mv src/views/dashboard/index_new.vue src/views/dashboard/index.vue
```

### 方案 B：路由切换
在 `router/index.ts` 中修改路由配置：
```typescript
{
  path: '/dashboard',
  name: 'Dashboard',
  component: () => import('@/views/dashboard/index_new.vue') // 新版本
}
```

## 注意事项

1. **后端依赖** - 新版本依赖后端 `/calculateDeformation` 接口，确保接口正常
2. **曲率系数** - 当前后端 cFactor 硬编码为 -0.05，如需调整请修改后端或从数据库读取
3. **基准修正** - 当前版本简化了基准修正逻辑，如需完整实现请补充后端代码
4. **错误处理** - 新增接口调用失败提示，注意查看浏览器控制台

## 性能对比

| 项目 | 原版 (前端计算) | 新版 (后端计算) |
|------|----------------|----------------|
| 前端代码量 | ~800 行 | ~600 行 (-25%) |
| 计算耗时 | 前端 CPU 密集 | 后端计算 |
| 数据传输 | 原始波长数据 | 计算结果数据 |
| 浏览器负载 | 高 | 低 |
| 可维护性 | 计算逻辑分散 | 逻辑集中在后端 |

## 回滚方案

如遇问题，快速回滚：
```bash
# 恢复原版文件
cp src/views/dashboard/index.vue.bak src/views/dashboard/index.vue

# 恢复 API 文件（删除新增部分）
# 手动编辑 src/api/data.ts，删除 calculateDeformation 相关代码
```
