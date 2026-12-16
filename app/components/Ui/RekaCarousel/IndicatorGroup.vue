<template>
  <CarouselIndicatorGroup
    data-slot="reka-carousel-indicator-group"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </CarouselIndicatorGroup>
</template>

<script lang="ts" setup>
  import { CarouselIndicatorGroup } from "reka-ui";
  import type { CarouselIndicatorGroupProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    CarouselIndicatorGroupProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "flex items-center justify-center gap-1 data-[orientation=vertical]:flex-col",
  });

  defineSlots<{
    /** `UiRekaCarouselIndicator`s. */
    default?: () => any;
  }>();
</script>
