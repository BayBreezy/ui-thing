<template>
  <SliderAreaThumb
    data-slot="slider-area-thumb"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </SliderAreaThumb>
</template>

<script lang="ts" setup>
  import { SliderAreaThumb } from "reka-ui";
  import type { SliderAreaThumbProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    SliderAreaThumbProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "border-primary bg-background ring-ring/50 block size-4 shrink-0 cursor-grab rounded-full border shadow-sm transition-[box-shadow] outline-none hover:ring-4 focus-visible:ring-4 active:cursor-grabbing data-disabled:pointer-events-none",
  });

  defineSlots<{
    /** Usually empty. */
    default?: () => any;
  }>();
</script>
