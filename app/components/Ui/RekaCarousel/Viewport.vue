<template>
  <CarouselViewport
    data-slot="reka-carousel-viewport"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </CarouselViewport>
</template>

<script lang="ts" setup>
  import { CarouselViewport } from "reka-ui";
  import type { CarouselViewportProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    CarouselViewportProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "focus-visible:ring-ring/50 [scrollbar-width:none] rounded-md outline-none focus-visible:ring-[3px] [&::-webkit-scrollbar]:hidden",
  });

  defineSlots<{
    /** `UiRekaCarouselContent`. */
    default?: () => any;
  }>();
</script>
