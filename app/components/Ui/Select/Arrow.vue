<template>
  <SelectArrow
    data-slot="select-arrow"
    v-bind="forwarded"
    :class="
      styles({
        translucent: props.translucent,
        class: normalizeClass(props.class) || undefined,
      })
    "
  />
</template>

<script lang="ts" setup>
  import { SelectArrow, useForwardProps } from "reka-ui";
  import type { SelectArrowProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = withDefaults(
    defineProps<
      SelectArrowProps & {
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
        /** Whether the arrow matches a translucent panel. */
        translucent?: boolean;
      }
    >(),
    {
      width: 12,
      height: 6,
    }
  );

  const forwarded = useForwardProps(reactiveOmit(props, "class", "translucent"));
  const styles = tv({
    base: "fill-popover stroke-border",
    variants: {
      translucent: {
        true: getTranslucentFloatingArrowClasses("popover"),
      },
    },
  });
</script>
