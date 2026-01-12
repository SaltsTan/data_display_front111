<template>
  <div class="report-box">
    <second-nums v-model:list="countList" :class-name="'w-[50%]'" />
  </div>
</template>
<script lang="ts" setup>
import SecondNums from "@/components/TitleNums/second.vue";
const countList = ref<{ name: string; num: number }[]>([]);
const changeData = (data: any) => {
  countList.value = [
    {
      name: "坝区总人数",
      num: data.total || 0,
    },
    {
      name: "员工人数",
      num: data.employeeNum || 0,
    },
    {
      name: "外协人数",
      num: data.assistNum || 0,
    },
    {
      name: "访客人数",
      num: data.visitorNum || 0,
    },
  ];
};
changeData({ total: 0, employeeNum: 0, assistNum: 0, visitorNum: 0 });
defineExpose({
  changeData,
});
</script>
<style lang="scss" scoped>
.report-box {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  height: 100%;
  font-size: 14px;
}
</style>
