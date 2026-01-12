<template>
  <el-row v-if="type == 0" :gutter="20" class="w-full">
    <el-col v-for="item in data.authRegionList" :key="item.id" :span="6" class="text-left mb-2">
      <base-tag tag-type="1" type="info" effect="dark">{{ item.name }}</base-tag>
    </el-col>
  </el-row>
  <el-select v-else v-model="data.parkingLotCodeList" placeholder="请选择" class="w-100" :popper-class="'region-list'" multiple collapse-tags clearable>
    <el-option v-for="item in parklotList" :key="item.id" :label="item.name" :value="item.code" />
  </el-select>
</template>
<script lang="ts" setup>
import { RegionCertificateModel } from "@/api/vehicle/type";
import { parkingLotApi } from "@/api/vehicle";

defineProps({
  type: {
    type: Number,
    default: 0,
  },
  data: {
    type: Object,
    default: () => ({
      parkingLotCodeList: [],
      authRegionList: [],
    }),
  },
});
const parklotList = ref<RegionCertificateModel[]>([]);
function getParkinglotList() {
  parkingLotApi().then((res: RegionCertificateModel[]) => {
    parklotList.value = res;
  });
}
onMounted(() => {
  getParkinglotList();
});
defineExpose({
  parklotList,
});
</script>
<style lang="scss" scoped></style>
