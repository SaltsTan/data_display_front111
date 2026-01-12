<script setup lang="ts">
const iconName = ref("");
</script>

<template>
  <div>
    <h1>个人中心：{{ iconName }}</h1>
    <icon-select v-model="iconName" />
  </div>
</template>
