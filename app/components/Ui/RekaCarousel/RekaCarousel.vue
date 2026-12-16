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

<script lang="ts">
  import { CarouselRoot, useForwardPropsEmits } from "reka-ui";
  import type { CarouselRootEmits, CarouselRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Reka UI carousel. Compose `UiRekaCarouselViewport` > `UiRekaCarouselContent` >
   * `UiRekaCarouselItem`, plus previous, next and indicators. `UiCarousel` is the Embla based
   * alternative.
   */
  export default {};
</script>

<script lang="ts" setup>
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

  defineSlots<{
    /** Viewport and controls. */
    default?: (props: {
      modelValue: number;
      snapCount: number;
      canScrollPrev: boolean;
      canScrollNext: boolean;
      scrollPrev: () => boolean;
      scrollNext: () => boolean;
      scrollTo: (index: number) => boolean;
      playing: boolean;
      paused: boolean;
      play: () => boolean;
      stop: () => boolean;
    }) => any;
  }>();
</script>
