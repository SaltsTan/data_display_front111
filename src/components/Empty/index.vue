<script setup lang="ts">
import emptyIcon from "@/assets/images/empty.png";

defineOptions({
  name: "Empty",
});

const props = defineProps({
  description: {
    type: String,
    default: "",
  },
});
const slots = useSlots();
const attrs = useAttrs();
const attr = {
  ...attrs,
  description: props.description,
  image: emptyIcon,
  class: "empty",
};
</script>
<template>
  <el-empty v-bind="attr">
    <template v-for="(_, name) in slots" #[name]>
      <slot :name="name"></slot>
    </template>
  </el-empty>
</template>

<style lang="scss">
.empty {
  position: relative;
  margin: 0 auto;
}
</style>
