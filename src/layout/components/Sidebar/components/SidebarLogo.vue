<template>
  <div class="logo">
    <transition enter-active-class="animate__animated animate__fadeInLeft">
      <router-link :key="+collapse" class="wh-full flex-center p-2" to="/">
        <!-- <img v-if="collapse" src="" class="logo_img" alt="" />
        <img v-else src="" class="logo_img" alt="" /> -->
      </router-link>
    </transition>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  collapse: {
    type: Boolean,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.logo {
  width: 100%;
  height: $navbar-height;
  background-color: $sidebar-logo-background;

  .logo_img {
    flex-shrink: 0; /* 防止容器在空间不足时缩小 */
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.layout-top,
.layout-mix {
  .logo {
    width: $sidebar-width;
  }

  &.hideSidebar {
    .logo {
      width: $sidebar-width-collapsed;
    }
  }
}
</style>
