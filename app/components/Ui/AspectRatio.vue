<template>
  <AspectRatio v-slot="slotProps" data-slot="aspect-ratio" v-bind="props">
    <slot v-bind="slotProps" />
  </AspectRatio>
</template>

<script lang="ts">
  import { AspectRatio } from "reka-ui";
  import type { AspectRatioProps } from "reka-ui";

  /** Keeps its content at a fixed `ratio` (width / height). */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<AspectRatioProps>();

  defineSlots<{
    /** Content to size, usually an image. */
    default?: (props: { aspect: number }) => any;
  }>();
</script>
