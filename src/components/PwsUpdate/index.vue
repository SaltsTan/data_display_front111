<script setup lang="ts">
import { encryptToken } from "@/utils";
import { cloneDeep } from "lodash-es";
import { useUserStore } from "@/store";
import { updatePassword } from "@/api/system";
import { FormInstance } from "element-plus";

const userStore = useUserStore();

const emits = defineEmits(["update:modelValue", "confirm"]);
const formRef = ref<FormInstance>();

const dialogData = reactive({
  username: userStore.userInfo.username,
  password: "",
  confirmPassword: "",
});

const pattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[~!@#$%^&*()_+`\-={}:";'<>?,./]).{8,}$/;

function validPass(_: any, num: string, callback: Function) {
  if (!num) {
    callback("密码不能为空！");
  } else if (!pattern.test(num)) {
    callback("密码由8位数字、大小写字母和特殊符号组成！");
  } else {
    callback();
  }
}

function validConfirmPass(item: any, num: string, callback: Function) {
  if (!num) {
    callback("确认密码不能为空！");
  } else if (!pattern.test(num)) {
    callback("密码由8位数字、大小写字母和特殊符号组成！");
  } else if (dialogData.password !== num) {
    callback("两次输入的密码不一致，请重新输入！");
  } else {
    callback();
  }
}

const rules = {
  password: [
    {
      required: true,
      validator: validPass,
      trigger: ["blur", "change"],
    },
  ],
  confirmPassword: [
    {
      required: true,
      validator: validConfirmPass,
      trigger: ["blur", "change"],
    },
  ],
};

/**
 * 弹窗打开，移除表单校验
 */
async function handleOpen() {
  await nextTick();
  if (!formRef.value) return;
  formRef.value.clearValidate();
}

/**
 * 取消 or 关闭弹窗
 */
function handleCancel() {
  emits("update:modelValue", false);
}

/**
 * 密码修改提交
 */
function handleSubmit(formEl: FormInstance | undefined) {
  if (!formEl) return;

  formEl.validate((valid: boolean) => {
    if (valid) {
      ElMessageBox.confirm("此操作将对当前用户名密码进行修改，确认是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const data = cloneDeep(dialogData);
          data.password = encryptToken(data.password);
          data.confirmPassword = encryptToken(data.confirmPassword);
          updatePassword(data).then(() => {
            ElMessage.success("操作成功,即将跳转登录页...");
            userStore.logout();
            emits("confirm", true);
            handleCancel();
          });
        })
        .catch(() => {});
    }
  });
}
</script>

<template>
  <el-dialog v-bind="$attrs" draggable title="修改密码" width="500px" @close="handleCancel" @open="handleOpen">
    <el-form ref="formRef" label-width="80px" :model="dialogData" :rules="rules">
      <el-form-item label="用户名" prop="username">
        <span class="text-white">{{ dialogData.username }}</span>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="dialogData.password" clearable placeholder="请输入密码" show-password type="password" />
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input v-model="dialogData.confirmPassword" clearable placeholder="请输入确认密码" show-password type="password" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="handleSubmit(formRef)">确 认</el-button>
      <el-button @click="handleCancel">取 消</el-button>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss"></style>
