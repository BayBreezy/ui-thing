<template>
  <div
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    data-slot="carousel"
    role="region"
    aria-roledescription="carousel"
    tabindex="0"
    @keydown="onKeyDown"
  >
    <slot
      :can-scroll-next
      :can-scroll-prev
      :carousel-api
      :carousel-ref
      :orientation
      :scroll-next
      :scroll-prev
    />
  </div>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";

  import type {
    CarouselApi,
    CarouselEmits,
    CarouselProps,
    WithClassAsProps,
  } from "~/composables/useCarousel";

  /**
   * Embla carousel. Compose `UiCarouselContent` with `UiCarouselItem`s, plus `UiCarouselPrevious`
   * and `UiCarouselNext`.
   */
  export default {};
</script>

<script setup lang="ts">
  const styles = tv({
    base: "focus-visible:ring-border relative focus-visible:ring-1 focus-visible:outline-none",
  });
  const props = withDefaults(defineProps<CarouselProps & WithClassAsProps>(), {
    orientation: "horizontal",
  });
  const emits = defineEmits<CarouselEmits>();

  const {
    canScrollNext,
    canScrollPrev,
    carouselApi,
    carouselRef,
    orientation,
    scrollNext,
    scrollPrev,
  } = useProvideCarousel(props, emits);

  defineExpose({
    /** Whether there is a next slide. */
    canScrollNext,
    /** Whether there is a previous slide. */
    canScrollPrev,
    /** The Embla API, `undefined` until mounted. */
    carouselApi,
    /** Template ref of the Embla viewport. */
    carouselRef,
    /** Direction of the carousel. */
    orientation: props.orientation,
    /** Scrolls to the next slide. */
    scrollNext,
    /** Scrolls to the previous slide. */
    scrollPrev,
  });

  function onKeyDown(event: KeyboardEvent) {
    const prevKey = props.orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = props.orientation === "vertical" ? "ArrowDown" : "ArrowRight";

    if (event.key === prevKey) {
      event.preventDefault();
      scrollPrev();
      return;
    }

    if (event.key === nextKey) {
      event.preventDefault();
      scrollNext();
    }
  }

  defineSlots<{
    /** Content, items and controls. */
    default?: (props: {
      canScrollNext: boolean;
      canScrollPrev: boolean;
      carouselApi: CarouselApi | undefined;
      carouselRef: HTMLElement | undefined;
      orientation: "horizontal" | "vertical" | undefined;
      scrollNext: () => void;
      scrollPrev: () => void;
    }) => any;
  }>();
</script>
