<!--人员布控特征值标签信息-->
<template>
  <div class="flex flex-row gap-[10px] py-[20px] control-border px-2">
    <base-dict-label :value="defenseInfo.gender" :code="'sex'" :label-prefix="'性别:'" tag-type="1" />
    <base-tag tag-type="1">年龄:{{ defenseInfo.age }}</base-tag>
    <base-dict-label :value="defenseInfo.glass" :code="'glassesList'" :label-prefix="'戴眼镜:'" tag-type="1" />
    <base-dict-label :value="defenseInfo.mask" :code="'maskList'" :label-prefix="'戴口罩:'" tag-type="1" />
  </div>
</template>
<script setup lang="ts">
import { DefenceAlarmViewModel } from "@/components/AlarmDetail/useAlarmDetailHook";
defineProps({
  defenseInfo: {
    type: Object as PropType<DefenceAlarmViewModel>,
    default: () => ({
      gender: "1",
      age: 30,
      glass: "1",
      mask: "15",
    }),
  },
});
</script>
<style lang="scss" scoped>
.control-border {
  border: 1px solid var(--el-border-color);
  border-top: none;
}
</style>
