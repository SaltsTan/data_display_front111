<script setup lang="ts">
import { cloneDeep } from "lodash-es";
import { personListApi } from "@/api/person";
import { PersonFormModel } from "@/api/person/type";
import { FormInstance } from "element-plus";
import PersonDialog from "@/views/peopleManage/person/PersonDialog.vue";
const emits = defineEmits(["update:modelValue", "confirm", "cancel"]);
const props = defineProps({
  orgId: {
    type: String,
    default: "",
  },
});
defineOptions({
  name: "PersonListDialog",
});
const total = ref(10);
const loading = ref(false);
const tableData = ref<PersonFormModel[]>([]);
const params = reactive<any>({
  pageSize: 10,
  pageNo: 1,
  name: "",
  orgId: "",
  isSync: "",
  certificateType: "",
  personType: "",
  order: "desc", // 解决倒序的
  column: "createTime", // 排序字段
});
const columns: any = [
  { prop: "name", label: "人员名称", showOverflowTooltip: true },
  { label: "人员类型", prop: "personType_dictText" },
  { label: "证件编号", prop: "certificateNo", width: "180px", align: "left" },
  { label: "证件类型", prop: "certificateType_dictText" },
  { label: "所属组织", prop: "orgId_dictText" },
  { prop: "phoneNo", label: "电话号", width: "160px", showOverflowTooltip: true },
  { prop: "action", label: "操作", slot: "action", align: "center" },
];

/**
 * 取消
 * @param type
 */
function handleCancel(type = false) {
  emits("cancel", type);
  emits("update:modelValue", false);
}
function handleConfirm(row: PersonFormModel) {
  emits("confirm", row);
  emits("update:modelValue", false);
}
function getDataList(flag?: boolean) {
  if (flag) {
    params.pageNo = 1;
  }

  loading.value = true;
  const data = cloneDeep(params);
  data.orgId = props.orgId;
  personListApi(data)
    .then((res) => {
      total.value = res.total;
      tableData.value = res.records;
    })
    .finally(() => {
      loading.value = false;
    });
}
const formRef = ref<FormInstance>();

function handleReset(formEl: FormInstance | undefined) {
  formEl?.resetFields();
}

const personDialogVisible = ref(false);
const personDialogData = ref<PersonFormModel>({});

/**
 * 添加人员
 */
function handleAddPerson() {
  personDialogVisible.value = true;
}
</script>

<template>
  <el-dialog v-bind="$attrs" draggable title="人员列表" width="1200px" @close="handleCancel" @open="getDataList(true)">
    <el-form ref="formRef" inline :model="params" @keyup.enter="getDataList(true)">
      <el-form-item label="人员名称" prop="name">
        <el-input v-model="params.name" placeholder="请输入人员名称" clearable />
      </el-form-item>
      <el-form-item label="人员类型" prop="personType">
        <base-dict v-model="params.personType" clearable code="person_basic_type" placeholder="请选择人员类型" />
      </el-form-item>
      <el-form-item label="选择证件类型" prop="certificateType">
        <base-dict v-model="params.certificateType" clearable code="credential_type" placeholder="请选择证件类型" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="loading" @click="getDataList(true)">查 询</el-button>
        <el-button @click="handleReset(formRef)">重 置</el-button>
      </el-form-item>
    </el-form>
    <base-button icon="DocumentAdd" @click="handleAddPerson">添加人员</base-button>

    <base-table
      :columns="columns"
      :loading="loading"
      :show-add="false"
      :show-delete="false"
      :show-edit="false"
      :show-view="false"
      :show-operation="false"
      :table-data="tableData"
      :use-select="false"
      :total="total"
      :params="params"
      :op-col-width="200"
      @change="getDataList"
    >
      <template #action="{ row }">
        <el-button type="primary" size="small" @click="handleConfirm(row)">选 择</el-button>
      </template>
    </base-table>
    <template #footer>
      <el-button @click="handleCancel(false)">取 消</el-button>
    </template>
    <person-dialog v-model="personDialogVisible" :dialog-data="personDialogData" @confirm="getDataList" />
  </el-dialog>
</template>

<style scoped lang="scss"></style>
