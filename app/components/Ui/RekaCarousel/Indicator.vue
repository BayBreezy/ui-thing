<template>
  <CarouselIndicator
    data-slot="reka-carousel-indicator"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </CarouselIndicator>
</template>

<script lang="ts" setup>
  import { CarouselIndicator } from "reka-ui";
  import type { CarouselIndicatorProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    CarouselIndicatorProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  // The button is 24px for an easy target; the dot is drawn by `::before`.
  const styles = tv({
    base: "focus-visible:ring-ring/50 before:bg-muted-foreground/30 data-active:before:bg-primary grid size-6 cursor-pointer place-items-center rounded-full outline-none before:size-2 before:rounded-full before:transition-colors focus-visible:ring-[3px]",
  });

  defineSlots<{
    /** Usually empty. */
    default?: () => any;
  }>();
</script>
