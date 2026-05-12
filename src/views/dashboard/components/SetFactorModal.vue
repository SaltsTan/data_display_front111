<template>
  <el-dialog
    :model-value="modelValue"
    title="设置光缆系数 (C_FACTOR)"
    width="450px"
    :before-close="handleClose"
    append-to-body
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" v-loading="loading">
      <el-form-item label="系数数值" prop="value">
        <el-input-number
          v-model="form.value"
          :precision="4"
          :step="0.001"
          placeholder="例如 -0.05"
          style="width: 100%"
        />
      </el-form-item>

      <div class="factor-desc">
        <p>说明：该系数用于将波长变化量转换为曲率。</p>
        <p>推荐值：-0.05 (根据光缆物理特性决定)</p>
      </div>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSave" :loading="saving">保存并应用</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import { ElMessage } from 'element-plus';
import { getFactorValue, updateFactor } from '@/api/data';

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  paitiNo: { type: String, required: true } // 需要知道当前是哪个排体
});

const emit = defineEmits(['update:modelValue', 'saved']);

const loading = ref(false);
const saving = ref(false);
const formRef = ref();
const form = reactive({ value: -0.05 });

const rules = {
  value: [{ required: true, message: "请输入系数", trigger: "blur" }]
};

// 弹窗打开时获取当前排体的系数
watch(() => props.modelValue, async (val) => {
  if (val && props.paitiNo) {
    loading.value = true;
    try {
      const res = await getFactorValue(props.paitiNo);
      // 如果接口返回 null 或 undefined，使用默认值 -0.05
      form.value = (res !== null && res !== undefined) ? Number(res) : -0.05;
    } catch (e) {
      console.error("获取系数失败", e);
    } finally {
      loading.value = false;
    }
  }
});

const handleClose = () => {
  emit('update:modelValue', false);
};

const handleSave = async () => {
  if (!formRef.value) return;

  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      saving.value = true;
      try {
        await updateFactor({
          paitiNo: props.paitiNo,
          factorValue: form.value
        });

        ElMessage.success("系数保存成功，图表正在更新...");

        // 发射事件通知父组件重新计算
        emit('saved', form.value);
        handleClose();
      } catch (e) {
        ElMessage.error("保存失败");
      } finally {
        saving.value = false;
      }
    }
  });
};
</script>

<style scoped>
.factor-desc {
  margin-left: 120px;
  color: #999;
  font-size: 12px;
  line-height: 1.6;
  background-color: #f5f7fa;
  padding: 8px;
  border-radius: 4px;
}
</style>
