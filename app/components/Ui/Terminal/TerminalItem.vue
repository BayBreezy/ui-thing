<template>
  <slot />
</template>
<script lang="ts" setup>
  import { ItemIndexKey } from "./Terminal.vue";

  const props = defineProps<{
    /** Position of the line in the sequence, starting at 0. */
    index: number;
  }>();

  provide(ItemIndexKey, props.index);

  defineSlots<{
    /** One animated line. */
    default?: () => any;
  }>();
</script>
