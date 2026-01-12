<template>
  <div class="btn-group flex flex-row absolute right-0" :class="$attrs.class">
    <template v-if="showDateStatus == 2">
      <base-button :class="activeNum == 1 ? 'active-btn' : ''" size="small" text @click="getData(1)">今日</base-button>
      <base-button :class="activeNum == 2 ? 'active-btn' : ''" size="small" text @click="getData(2)">本月</base-button>
      <base-button :class="activeNum == 3 ? 'active-btn' : ''" size="small" text @click="getData(3)">本年</base-button>
    </template>
    <template v-else-if="showDateStatus == 3">
      <base-button size="small" text @click="dateFilterDialog = true">日期</base-button>
    </template>
  </div>
  <date-filter v-model="dateFilterDialog" v-model:value="dateVal" v-bind="$attrs" @confirm="handleConfirm" />
</template>
<script setup lang="ts">
import DateFilter from "@/components/DateFilterDialog/index.vue";
import dayjs from "dayjs";
defineProps({
  showDateStatus: {
    type: Number as PropType<2 | 3>,
    default: 2, // 2: 时间按钮组，3: 弹窗+时间选择
  },
});
const emits = defineEmits(["change-date"]);
const activeNum = ref(1);
const dateVal = ref<string | string[]>(dayjs().format("YYYY-MM-DD"));
const dateFilterDialog = ref(false);
function handleConfirm(val: string) {
  dateVal.value = val;
  emits("change-date", val);
}
function getData(val: number) {
  activeNum.value = val;
  let date = "";
  if (val === 1) {
    date = dayjs().format("YYYY-MM-DD");
  } else if (val === 2) {
    date = dayjs().format("YYYY-MM");
  } else {
    date = dayjs().format("YYYY");
  }
  if (date) {
    emits("change-date", date);
  }
}
</script>
<style lang="scss" scoped>
.btn-group {
  .el-button + .el-button {
    margin-left: 0;
  }

  .el-button--small {
    height: 18px;
    padding: 5px;
    margin: 0 3px 0 0;
    font-size: 10px;
    color: var(--el-color-white);
    border: 1px solid #6c7e8d;
  }
  .active-btn {
    background-color: #6c7e8d;
    border: none;
  }
}
</style>
