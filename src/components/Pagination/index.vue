<script setup lang="ts">
/**
 * 二次封装 el-pagination 组件，组件参数同原组件保持一致
 * 官方文档 https://element-plus.org/zh-CN/component/pagination.html
 * 抛出 change 事件，触发列表更新
 */
defineOptions({
  name: "Pagination",
});
defineProps({
  currentPage: {
    type: Number,
    default: 1,
  },
  pageSize: {
    type: Number,
    default: 10,
  },
  pageSizes: {
    type: Array as PropType<number[]>,
    default: () => [10, 20, 50, 100],
  },
  layout: {
    type: String,
    default: "total, sizes, prev, pager, next, jumper",
  },
  pagerCount: {
    type: Number,
    default: 7,
  },
});
const emits = defineEmits(["update:currentPage", "update:pageSize", "change"]);

/**
 * page-size 每页显示条目个数改变时触发
 * @param pageSize {Number} 每页显示条目个数
 */
function sizeChange(pageSize: number) {
  emits("update:pageSize", pageSize);
}

/**
 * current-page 当前页数改变时触发
 * @param currentPage {Number} 当前页数
 */
function currentChange(currentPage: number) {
  emits("update:currentPage", currentPage);
}

/**
 * current-page 或 page-size 更改时触发
 */
function change() {
  emits("change");
}
</script>

<template>
  <el-pagination
    class="pagination"
    :current-page="currentPage"
    :layout="layout"
    :page-size="pageSize"
    :page-sizes="pageSizes"
    :pager-count="pagerCount"
    v-bind="$attrs"
    @change="change"
    @current-change="currentChange"
    @size-change="sizeChange"
  />
</template>

<style scoped lang="scss">
.pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
