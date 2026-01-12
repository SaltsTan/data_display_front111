<!-- 单图上传组件 -->
<template>
  <div>
    <template v-if="disabled">
      <el-image
        v-if="modelValue"
        v-bind="$attrs"
        :src="imgFullPath"
        fit="cover"
        :style="style"
        hide-on-click-modal
        preview-teleported
        :preview-src-list="[imgFullPath]"
      />
      <div v-else :style="style">
        <img :style="style" src="@/assets/images/default_person_cover.png" alt="" class="default_image" />
      </div>
    </template>
    <el-upload
      v-else
      v-model="modelValue"
      class="single-upload"
      list-type="picture-card"
      :show-file-list="false"
      :accept="props.accept"
      :before-upload="handleBeforeUpload"
      :http-request="handleUpload"
      :on-success="onSuccess"
      :on-error="onError"
    >
      <template #default>
        <template v-if="modelValue">
          <el-image :src="imgFullPath" />
          <base-icon v-if="!disabled" icon="el-icon-CircleCloseFilled" size="24px" class="delete-btn" @click.stop="handleDelete" />
        </template>
        <div v-else class="upload-text">
          <base-icon icon="el-icon-Plus" size="28px" />
          <span>{{ tipsText }}</span>
        </div>
      </template>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { UploadRawFile, UploadRequestOptions } from "element-plus";
import FileAPI from "@/api/file.api";

defineOptions({
  name: "SingleImageUpload",
});
const props = defineProps({
  /**
   * 请求携带的额外参数
   */
  data: {
    type: Object,
    default: () => {
      return {};
    },
  },
  /**
   * 上传文件的参数名
   */
  name: {
    type: String,
    default: "file",
  },
  /**
   * 最大文件大小（单位：M）
   */
  maxFileSize: {
    type: Number,
    default: 10,
  },

  /**
   * 上传图片格式，默认支持所有图片(image/*)，指定格式示例：'.png,.jpg,.jpeg,.gif,.bmp'
   */
  accept: {
    type: String,
    default: "image/*",
  },

  /**
   * 自定义样式，用于设置组件的宽度和高度等其他样式
   */
  style: {
    type: Object,
    default: () => {
      return {
        width: "150px",
        height: "150px",
      };
    },
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  tipsText: {
    type: String,
    default: "点击上传图片",
  },
  api: {
    type: Function,
    default: FileAPI.upload,
  },
  urlPrefix: {
    type: String,
    default: "",
  },
});

const modelValue = defineModel("modelValue", {
  type: String,
  default: () => "",
});
const imgFullPath = computed(() => {
  if (modelValue.value) {
    return props.urlPrefix + modelValue.value;
  }
  return modelValue.value;
});
/**
 * 限制用户上传文件的格式和大小
 */
function handleBeforeUpload(file: UploadRawFile) {
  // 校验文件类型：虽然 accept 属性限制了用户在文件选择器中可选的文件类型，但仍需在上传时再次校验文件实际类型，确保符合 accept 的规则
  const acceptTypes = props.accept.split(",").map((type) => type.trim());

  // 检查文件格式是否符合 accept
  const isValidType = acceptTypes.some((type) => {
    if (type === "image/*") {
      // 如果是 image/*，检查 MIME 类型是否以 "image/" 开头
      return file.type.startsWith("image/");
    } else if (type.startsWith(".")) {
      // 如果是扩展名 (.png, .jpg)，检查文件名是否以指定扩展名结尾
      return file.name.toLowerCase().endsWith(type);
    } else {
      // 如果是具体的 MIME 类型 (image/png, image/jpeg)，检查是否完全匹配
      return file.type === type;
    }
  });

  if (!isValidType) {
    ElMessage.warning(`上传文件的格式不正确，仅支持：${props.accept}`);
    return false;
  }

  // 限制文件大小
  if (file.size > props.maxFileSize * 1024 * 1024) {
    ElMessage.warning("上传图片不能大于" + props.maxFileSize + "M");
    return false;
  }
  return true;
}

/*
 * 上传图片
 */
function handleUpload(options: UploadRequestOptions) {
  return new Promise((resolve, reject) => {
    const file = options.file;

    const formData = new FormData();
    formData.append(props.name, file);

    // 处理附加参数
    Object.keys(props.data).forEach((key) => {
      formData.append(key, props.data[key]);
    });

    props
      .api(formData)
      .then((data) => {
        resolve(data);
      })
      .catch((error) => {
        reject(error);
      });
  });
}

/**
 * 删除图片
 */
function handleDelete() {
  modelValue.value = "";
}

/**
 * 上传成功回调
 *
 * @param fileInfo 上传成功后的文件信息
 */
const onSuccess = (fileInfo: any) => {
  ElMessage.success("上传成功");
  modelValue.value = fileInfo;
};

/**
 * 上传失败回调
 */
const onError = (error: any) => {
  ElMessage.error("上传失败: " + error.message);
};
</script>

<style scoped lang="scss">
:deep(.el-upload--picture-card) {
  width: v-bind("props.style.width");
  height: v-bind("props.style.height");
  background-color: transparent;
  border: none;
}

.single-upload {
  position: relative;
  display: flex;
  width: v-bind("props.style.width");
  height: v-bind("props.style.height");
  overflow: hidden;
  cursor: pointer;
  border: 1px dashed var(--el-border-color);
  border-radius: 5px;

  &:hover {
    border-color: var(--el-color-primary);
  }

  .delete-btn {
    position: absolute;
    top: 1px;
    right: 1px;
    color: #ff7901;
    border-radius: 100%;

    :hover {
      color: #ff4500;
    }
  }
}

.upload-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--el-text-color-primary);
}

.default_image {
  object-fit: cover;
}
</style>
