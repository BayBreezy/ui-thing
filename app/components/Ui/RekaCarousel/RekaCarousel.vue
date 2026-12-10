<template>
  <CarouselRoot
    v-slot="slotProps"
    data-slot="reka-carousel"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </CarouselRoot>
</template>

<script lang="ts" setup>
  import { CarouselRoot, useForwardPropsEmits } from "reka-ui";
  import type { CarouselRootEmits, CarouselRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    CarouselRootProps & {
      /** Custom class(es) to add to the parent. */
      class?: HTMLAttributes["class"];
    }
  >();
  const emits = defineEmits<CarouselRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "relative w-full",
  });
</script>
