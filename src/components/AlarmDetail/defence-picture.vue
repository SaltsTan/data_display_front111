<!--布控对比图 <defence-picture :defence-info="defenseInfo" />-->
<template>
  <div class="flex flex-row justify-around items-center">
    <div class="flex flex-col items-center">
      <span class="font-bold text-[16px] form-text h-[30px] line-height-[30px]">布控图</span>
      <el-image v-if="defenseInfo.controlPic" class="defence-img" :src="defenseInfo.controlPic" fit="cover" />
      <img v-else class="defence-img" src="@/assets/images/default_person_cover.png" alt="" />
    </div>
    <div class="center-arrow-box flex flex-col justify-center items-center">
      <base-icon icon="el-icon-Right" size="36px" color="var(--el-text-color-primary)" />
      <span class="form-text">{{ defenseInfo.similarity || 0 }}%</span>
    </div>
    <div class="flex flex-col items-center">
      <span class="font-bold text-[16px] form-text h-[30px] line-height-[30px]">结果图</span>
      <el-image v-if="defenseInfo.facePic" class="defence-img" :src="defenseInfo.facePic" fit="cover" />
      <img v-else class="defence-img" src="@/assets/images/default_person_cover.png" alt="" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { DefenceAlarmViewModel } from "@/components/AlarmDetail/useAlarmDetailHook";

defineProps({
  defenseInfo: {
    type: Object as PropType<DefenceAlarmViewModel>,
    default: () => ({
      controlPic: "",
      facePic: "",
      similarity: 0,
    }),
  },
});
</script>
<style lang="scss" scoped>
.defence-img {
  width: 150px;
}
</style>
