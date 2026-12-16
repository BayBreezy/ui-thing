<template>
  <CarouselItem
    v-slot="slotProps"
    data-slot="reka-carousel-item"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </CarouselItem>
</template>

<script lang="ts" setup>
  import { CarouselItem } from "reka-ui";
  import type { CarouselItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    CarouselItemProps & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");

  const styles = tv({
    base: "min-w-0 shrink-0 grow-0 basis-full data-[orientation=horizontal]:ps-4 data-[orientation=vertical]:min-h-0 data-[orientation=vertical]:pt-4",
  });

  defineSlots<{
    /** Content of one slide. */
    default?: (props: { active: boolean; inView: boolean }) => any;
  }>();
</script>
