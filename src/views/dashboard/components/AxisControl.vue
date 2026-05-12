<template>
  <div class="range-control">
    <label>{{ label }}</label>
    <div class="range-inputs">
      <el-input-number
        v-model="localModel[0]"
        :precision="precision"
        :step="step"
        size="small"
        placeholder="Min"
        @change="handleChange"
      />
      <span class="range-separator">-</span>
      <el-input-number
        v-model="localModel[1]"
        :precision="precision"
        :step="step"
        size="small"
        placeholder="Max"
        @change="handleChange"
      />
    </div>
    <el-slider
      v-model="localModel"
      range
      :min="min"
      :max="max"
      :step="step"
      class="range-slider"
      @change="handleChange"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  label: { type: String, default: '' },
  modelValue: { type: Array as () => number[], required: true },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  precision: { type: Number, default: 1 }
});

const emit = defineEmits(['update:modelValue', 'change']);

// 使用计算属性处理 v-model，确保单向数据流
const localModel = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

// 统一触发 change 事件，用于父组件重绘图表
const handleChange = () => {
  emit('change', localModel.value);
};
</script>

<style scoped>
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

/* 样式穿透优化 Element Plus */
:deep(.el-input-number) {
  width: 90px;
}
:deep(.el-input__inner) {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: #fff;
  padding-left: 5px;
  padding-right: 30px;
}
:deep(.el-slider__runway) {
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
