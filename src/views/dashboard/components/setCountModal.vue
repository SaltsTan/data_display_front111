<template>
  <el-dialog
    title="设置查询结果平均条数"
    :visible.sync="visible"
    width="30%"
  >
    <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
      <el-form-item label="平均条数" prop="count">
        <el-input-number
          v-model="form.count"
          type="number"
          placeholder="请输入平均条数"
        />
      </el-form-item>
    </el-form>
    <template slot="footer" class="dialog-footer">
      <el-button type="primary" @click="setCountFunc">设置平均条数</el-button>
      <el-button @click="visible = false">取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { setCount } from '@/api/data';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:visible']);

const form = ref({
  count: 0,
});

const rules = ref({
  count: [
    { required: true, message: '请输入平均条数', trigger: 'blur' },
    { min: 1, max: 1000000, message: '平均条数必须在1到1000000之间', trigger: 'blur' },
  ],
});

const setCountFunc = async () => {
  await setCount(form.value.count);
  ElMessage.success('平均条数设置成功');
  emit('update:visible', false);
};
</script>
