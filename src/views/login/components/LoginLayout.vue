<template>
  <div class="login-container">
    <div class="header px-2">
      <img src="" class="login_logo select-none" alt="" />
      <h1 class="ml-10 text-[38px] pos-relative top-[-5px] select-none"   style="color:#fff">数据展示系统</h1>
    </div>
   
    <el-row class="login_box">
  
      <el-col :sm="24" :md="24" class="p-3 !flex justify-center items-center fixed h-[100vh] top-0 right-0 w-[50%] bottom-0" style="width: 100%;">
        <router-view />
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
defineOptions({
  name: "LoginLayout",
});
</script>

<style lang="scss" scoped>
.login-container {
  --login-block-color: #333;
  width: 100%;
  height: 100%;
  padding-top: 20px;
  padding-left: 20px;
  overflow: hidden;
  background: url("@/assets/images/login/bg.png") no-repeat left;
  background-size: cover;

  :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
    font-weight: 500;
    color: var(--login-block-color);
  }
  :deep(.el-checkbox__label) {
    color: var(--login-block-color);
  }
  .login_box {
    justify-content: center;
    height: calc(100% - 160px);
    overflow: hidden;

    .login-form {
      width: 550px;
      height: 500px;
      padding: 40px;
      margin-top: 30px;
      background-color: rgba(255, 255, 255, 0.8);
      border-radius: 0;
    }
  }
  :deep(.el-input__inner) {
    color: var(--login-block-color);
  }
  .header {
    display: flex;
    align-items: center;
    height: 80px;

    .login_logo {
      height: 55px;
    }
  }
  :deep(.layout-title) {
    margin: 0 0 20px 0;
    font-size: 40px;
    font-weight: 400;
    text-align: center;
    letter-spacing: 5px;
  }

  //登录表单
  :deep(.el-form) {
    .form-item {
      border-bottom: 1px solid #abb3bf;
      transition: all 0.3s;

      &:hover {
        border-color: var(--el-color-primary);
      }

      .icon {
        width: 20px;
        height: 20px;
        background-size: 20px !important;

        &-user {
          background: url("@/assets/icons/login_account.svg") no-repeat;
        }

        &-pwd {
          background: url("@/assets/icons/login_password.svg") no-repeat;
        }

        &-captcha {
          background: url("@/assets/icons/login_valid.svg") no-repeat;
        }
      }

      .el-form-item__content {
        .el-input__wrapper {
          padding: 0;
          box-shadow: none !important;
        }

        .el-input-group__append {
          cursor: pointer;
          background: inherit;
          box-shadow: none;
        }

        input {
          height: 55px;
          padding: 12px 15px;
          font-size: 16px;
          -webkit-appearance: none;
          background: transparent;
          border: 0;
          border-radius: 0;
          &:-webkit-autofill {
            box-shadow: 0 0 0 1000px var(--el-bg-color) inset !important;
            -webkit-text-fill-color: var(--el-color-black) !important;
          }
          &::-webkit-input-placeholder {
            letter-spacing: 4px;
          }
        }

        .el-form-item__error {
          margin-top: 2px;
          font-size: 14px;
        }
      }
    }

    // 登录按钮
    .login-btn {
      width: 100%;
      height: 55px;
      margin-top: 23px;
      margin-bottom: 20px;
      font-size: 16px;
      border-radius: 55px;
    }
  }
}

@media (max-width: 1500px) {
  .login-form {
    transform: scale(0.8);
  }
}
@media (max-width: 1200px) {
  .login-form {
    transform: scale(0.6);
  }
}
@media (max-width: 1000px) {
  .login-form {
    transform: scale(0.5);
  }
}
</style>
