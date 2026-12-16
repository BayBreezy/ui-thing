<template>
  <UiSeparator
    v-bind="forwarded"
    data-slot="button-group-separator"
    :orientation="orientation"
    :class="buttonGroupSeparatorStyles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </UiSeparator>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export const buttonGroupSeparatorStyles = tv({
    base: "bg-input relative m-0! self-stretch data-[orientation=vertical]:h-auto",
  });

  export type ButtonGroupSeparatorProps = {
    /** The orientation of the separator. */
    orientation?: "horizontal" | "vertical";
    /** Additional classes to apply to the button group text. */
    class?: HTMLAttributes["class"];
  };
</script>

<script lang="ts" setup>
  const props = withDefaults(defineProps<ButtonGroupSeparatorProps>(), {
    orientation: "vertical",
  });

  const forwarded = reactiveOmit(props, ["class"]);

  defineSlots<{
    /** Usually empty. */
    default?: () => any;
  }>();
</script>
