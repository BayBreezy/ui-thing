<template>
  <SliderAreaArea
    data-slot="slider-area-track"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </SliderAreaArea>
</template>

<script lang="ts" setup>
  import { SliderAreaArea } from "reka-ui";
  import type { SliderAreaAreaProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    SliderAreaAreaProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "bg-muted relative block size-full overflow-hidden rounded-md border",
  });

  defineSlots<{
    /** The region. */
    default?: () => any;
  }>();
</script>
