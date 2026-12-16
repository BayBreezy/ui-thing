<template>
  <SliderAreaRegion
    data-slot="slider-area-region"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </SliderAreaRegion>
</template>

<script lang="ts" setup>
  import { SliderAreaRegion } from "reka-ui";
  import type { SliderAreaRegionProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    SliderAreaRegionProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "bg-primary/15 block",
  });

  defineSlots<{
    /** Usually empty. */
    default?: () => any;
  }>();
</script>
