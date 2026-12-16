<template>
  <NumberFieldDecrement
    data-slot="number-field-decrement"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot>
      <Icon :name="props.icon" />
    </slot>
  </NumberFieldDecrement>
</template>

<script lang="ts" setup>
  import { NumberFieldDecrement, useForwardProps } from "reka-ui";
  import type { NumberFieldDecrementProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = withDefaults(
    defineProps<
      NumberFieldDecrementProps & {
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
        /** Icon of the button. */
        icon?: string;
      }
    >(),
    { icon: "lucide:minus" }
  );

  const forwarded = useForwardProps(reactiveOmit(props, "class"));

  const styles = tv({
    base: "flex h-full shrink-0 items-center justify-center bg-transparent p-3 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  });

  defineSlots<{
    /** Replaces the icon. */
    default?: () => any;
  }>();
</script>
