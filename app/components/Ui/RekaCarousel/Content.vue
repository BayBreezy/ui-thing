<template>
  <CarouselContent
    data-slot="reka-carousel-content"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </CarouselContent>
</template>

<script lang="ts" setup>
  import { CarouselContent } from "reka-ui";
  import type { CarouselContentProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    CarouselContentProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "data-[orientation=horizontal]:-ms-4 data-[orientation=vertical]:-mt-4 data-[orientation=vertical]:h-[calc(100%+1rem)]",
  });

  defineSlots<{
    /** `UiRekaCarouselItem`s. */
    default?: () => any;
  }>();
</script>
