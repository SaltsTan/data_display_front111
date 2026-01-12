<!--BaseTable 组件-->
<script setup lang="ts">
import { PropType } from "vue";
import useTableSelection from "@/hooks/useTableSelection";
import { deepClone } from "@/utils";

const { handleSelectionChange, selectIds } = useTableSelection();

defineOptions({
  name: "BaseTable",
});
defineExpose({
  selectIds,
});

interface Column {
  prop: string;
  label: string;
  width?: number | string;
  align?: "left" | "center" | "right";
  slot?: string;
  [key: string]: any; // 其他可能的动态属性
}

defineProps({
  params: {
    type: Object,
    default: () => {},
    required: true,
  },
  columns: {
    type: Array as PropType<Column[]>,
    default: () => [],
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  tableData: {
    type: Array,
    default: () => [],
  },
  total: {
    type: Number,
    default: 0,
  },
  showAdd: {
    // 新增
    type: Boolean,
    default: true,
  },
  showDelete: {
    // 删除
    type: Boolean,
    default: true,
  },
  showEdit: {
    // 编辑
    type: Boolean,
    default: true,
  },
  showView: {
    // 查看
    type: Boolean,
    default: true,
  },
  useSelect: {
    // 表格多选
    type: Boolean,
    default: true,
  },
  showOperation: {
    // 表格操作
    type: Boolean,
    default: true,
  },
  opColWidth: {
    type: [Number, String],
    default: 160,
  },
  selectable: {
    type: Function as PropType<() => boolean>,
  },
});
const emits = defineEmits(["add", "edit", "delete", "view", "change"]);

/**
 * 表格操作
 * @param type 1=详情、2=编辑、3=删除
 * @param row
 */
function handleTableAction(type: number, row: any) {
  if (type === 1) {
    emits("view", deepClone(toRaw(row)));
  } else if (type === 2) {
    emits("edit", deepClone(toRaw(row)));
  } else if (type === 3) {
    emits("delete", [row.id]);
  }
}
</script>

<template>
  <div class="btn-action">
    <slot name="toolbar" :selectIds="selectIds" />
    <base-button v-if="showAdd" icon="DocumentAdd" @click="emits('add')">新增</base-button>
    <base-button v-if="showDelete" :disabled="!selectIds.length" icon="Delete" @click="emits('delete', toRaw(selectIds))">删除</base-button>
    <!--<el-button v-if="showAdd" icon="DocumentAdd" type="primary" @click="emits('add')">新增</el-button>-->
    <!--<el-button v-if="showDelete" :disabled="!selectIds.length" icon="Delete" type="primary" @click="emits('delete', toRaw(selectIds))">删除</el-button>-->
  </div>

  <el-table v-loading="loading" v-bind="$attrs" :data="tableData" @selection-change="handleSelectionChange">
    <el-table-column v-if="useSelect" type="selection" :selectable="selectable" width="55" />

    <el-table-column v-for="item in columns" :key="item.prop" v-bind="item">
      <template v-if="item.slot" #default="{ row }">
        <slot :name="item.slot" :row="row" />
      </template>
    </el-table-column>

    <el-table-column v-if="showOperation" align="center" class-name="action-column" label="操作" :width="opColWidth">
      <template #default="{ row }">
        <slot name="operation" :row="row" />
        <el-button v-if="showView" text icon="Tickets" title="详情" @click="handleTableAction(1, row)" />
        <el-button v-if="showEdit" text icon="Edit" title="编辑" @click="handleTableAction(2, row)" />
        <el-button v-if="showDelete" text icon="Delete" title="删除" @click="handleTableAction(3, row)" />
      </template>
    </el-table-column>
    <template #empty>
      <empty />
    </template>
  </el-table>
  <pagination v-model:current-page="params.pageNo" v-model:page-size="params.pageSize" :total="total" @change="emits('change')" />
</template>

<style scoped lang="scss">
:deep(.action-column) {
  .el-button + .el-button {
    margin-left: 0;
  }
}
</style>
