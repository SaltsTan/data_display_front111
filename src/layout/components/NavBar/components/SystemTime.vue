<script setup lang="ts">
import dayjs from "dayjs";

defineOptions({
  name: "SystemTime",
});
const date = ref(dayjs().format("YYYY年MM月DD日"));
const time = ref(dayjs().format("HH:mm:ss"));
const timer = ref();

watchEffect(() => {
  timer.value = setInterval(() => {
    time.value = dayjs().format("HH:mm:ss");
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timer.value);
});
</script>

<template>
  <div class="system_time">
    <span>{{ date }}</span>
    <span class="time">{{ time }}</span>
  </div>
</template>

<style scoped lang="scss">
.system_time {
  padding: 0 10px;
  color: var(--text-color) !important;

  .time {
    margin-left: 10px;
    font-size: 20px;
    font-weight: bold;
  }
}
</style>
