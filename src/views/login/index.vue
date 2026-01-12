<template>
  <div class="login-form flex justify-center flex-col">
    <h3 class="layout-title">登 录</h3>
    <el-form ref="loginFormRef" :model="loginForm" class="d-flex flex-column" :rules="rules" @keyup.enter="handleSubmit(loginFormRef)">
      <el-form-item prop="username" class="form-item">
        <el-input v-model="loginForm.username" placeholder="账号">
          <template #prefix>
            <i class="icon icon-user" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="password" class="form-item">
        <el-input v-model="loginForm.password" type="password" show-password placeholder="密码" @keydown="checkCapsLock">
          <template #prefix>
            <i class="icon icon-pwd" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item class="form-item" prop="captcha">
        <el-input v-model="loginForm.captcha" clearable placeholder="验证码">
          <template #prefix>
            <i class="icon icon-captcha" />
          </template>
          <template #append>
            <div class="captcha">
              <img alt="" :src="captchaInfo" @click="getCaptcha" />
            </div>
          </template>
        </el-input>
      </el-form-item>
      <div class="flex-x-between">
        <el-checkbox v-model="loginForm.saveForm" label="记住我" />
        <span v-if="isCapsLockOn" class="font-size-14px">大写锁定已打开</span>
        <el-link type="primary" class="forget-pwd" @click="router.push('/update-password')">忘记密码</el-link>
      </div>
      <el-button :loading="isLoading" type="primary" class="login-btn" @click="handleSubmit(loginFormRef)">登 录</el-button>
    </el-form>
  </div>
</template>

<script setup>
import { useUserStore } from "@/store";
import { getCodeInfoApi } from "@/api/system/user.api.js";
import { useSM2Encrypt } from "@/hooks/useRSAEncrypt.js";
import { deepClone } from "@/utils/index.js";

const router = useRouter();
const userStore = useUserStore();

const loginForm = ref({
  username: null, // 用户名
  password: null, // 密码
  captcha: null, // 验证码
  checkKey: null, // 验证码刷新时间戳
  saveForm: false, // 是否记住密码
});

const saveData = JSON.parse(localStorage.getItem("loginForm")) || {};
if (saveData.saveForm) {
  loginForm.value = saveData;
}

const captchaInfo = ref(null);

/**
 * 获取验证码
 */
function getCaptcha() {
  loginForm.value.checkKey = new Date().getTime();
  loginForm.value.captcha = null;
  getCodeInfoApi(loginForm.value.checkKey).then((res) => {
    captchaInfo.value = res;
  });
}

getCaptcha();

const loginFormRef = ref(null);
const isLoading = ref(false);
const rules = ref({
  username: [{ required: true, message: "请输入账号", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
});
const { doEncryptKey } = useSM2Encrypt();
/**
 * 提交表单
 */
async function handleSubmit(formEl) {
  await formEl.validate((valid) => {
    if (valid) {
      isLoading.value = true;
      const data = deepClone(toRaw(loginForm.value));
      data.password = doEncryptKey(data.password);
      userStore
        .login(data)
        .then(() => {
          if (loginForm.value.saveForm) {
            localStorage.setItem("loginForm", JSON.stringify(loginForm.value));
          } else {
            localStorage.removeItem("loginForm");
          }
          ElMessage.success("登录成功！");
          setTimeout(() => {
            router.push("/dashboard");
          }, 500);
        })
        .catch(() => {
          getCaptcha();
        })
        .finally(() => {
          isLoading.value = false;
        });
    }
  });
}

const isCapsLockOn = ref(false);

/**
 * 监听键盘大小写状态
 * @param event
 */
function checkCapsLock(event) {
  isCapsLockOn.value = event.getModifierState && event.getModifierState("CapsLock");
}
</script>
