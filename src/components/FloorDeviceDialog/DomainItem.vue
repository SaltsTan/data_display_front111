<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    default: () => {},
  },
  list: {
    type: Array,
    default: () => [],
  },
});
/**
 * 获取告警类型
 * @param list
 */
function getAlarmLevelBg(alarmLevel: string) {
  return alarmLevel || "1";
}
</script>
<template>
  <span
    v-if="data.dataCount"
    class="alarm-count"
    :class="['el-tag-' + (data.alarmLevel || 1)]"
    :style="`background-color:var(--alarm-level-${getAlarmLevelBg(data.alarmLevel)})`"
  >
    {{ data.dataCount }}
  </span>
  <span>{{ data.domainName }}</span>
</template>
<style scoped lang="scss">
//告警数量
.alarm-count {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 25px;
  min-width: 15px;
  height: 25px;
  padding: 1px 2px;
  font-size: 12px;
  line-height: 25px;
  color: var(--el-color-white);
  text-align: center;
  background-color: transparent;
  border-radius: 50%;
}
</style>
