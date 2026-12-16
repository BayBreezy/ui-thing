<template>
  <SplitterGroup
    v-slot="{ layout }: { layout: number[] }"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot :layout="layout" />
  </SplitterGroup>
</template>

<script lang="ts">
  import { SplitterGroup, useForwardPropsEmits } from "reka-ui";
  import type { SplitterGroupEmits, SplitterGroupProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /** Resizable panels. Alternate `UiSplitterPanel` and `UiSplitterHandle`. */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      Omit<SplitterGroupProps, "direction"> & {
        /** Whether panels sit side by side or stacked. */
        direction?: "horizontal" | "vertical";
        /** Custom class(es) to add to parent element. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      direction: "horizontal",
      as: "div",
      keyboardResizeBy: 10,
    }
  );

  const emit = defineEmits<SplitterGroupEmits>();

  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emit);

  const styles = tv({
    base: "flex h-full w-full data-[orientation=vertical]:flex-col",
  });

  defineSlots<{
    /** Panels and handles. */
    default?: (props: { layout: number[] }) => any;
  }>();
</script>
