<template>
  <ScrollAreaVirtualizer
    ref="virtualizerRef"
    v-slot="slotProps"
    data-slot="scroll-area-virtualizer"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </ScrollAreaVirtualizer>
</template>

<script lang="ts" setup generic="T">
  import type { VirtualItem, Virtualizer } from "@tanstack/vue-virtual";
  import { ScrollAreaVirtualizer, useForwardProps } from "reka-ui";
  import type { ScrollAreaVirtualizerProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ScrollAreaVirtualizerProps<T> & {
      /** Custom class(es) to add to the element. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = useForwardProps(reactiveOmit(props, "class"));

  const virtualizerRef = useTemplateRef("virtualizerRef");

  defineExpose({
    /** The TanStack Virtual instance: `scrollToIndex()`, `measure()` and so on. */
    virtualizer: computed(() => virtualizerRef.value?.virtualizer),
  });

  const styles = tv({
    base: "",
  });

  defineSlots<{
    /** Renders one option of the virtualized list. */
    default?: (props: {
      option: T;
      virtualizer: Virtualizer<HTMLElement, Element>;
      virtualItem: VirtualItem;
    }) => any;
  }>();
</script>
