<template>
  <NumberFieldRoot
    v-slot="rootSlotProps"
    data-slot="number-field"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="rootSlotProps">
      <slot name="decrement">
        <UiNumberFieldDecrement />
      </slot>
      <slot name="input">
        <UiNumberFieldInput />
      </slot>
      <slot name="increment">
        <UiNumberFieldIncrement />
      </slot>
    </slot>
  </NumberFieldRoot>
</template>

<script lang="ts">
  import { NumberFieldRoot, useForwardPropsEmits } from "reka-ui";
  import type { NumberFieldRootEmits, NumberFieldRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Number input with step buttons. `<UiNumberField v-model="qty" :min="0" />` renders the buttons
   * and input for you.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      NumberFieldRootProps & {
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {}
  );

  const emit = defineEmits<NumberFieldRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emit);

  const styles = tv({
    base: "border-input selection:bg-primary selection:text-primary-foreground focus-within:border-ring focus-within:ring-ring/50 dark:bg-input/30 flex h-9 w-full items-center gap-1 rounded-md border bg-transparent text-sm shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
  });

  defineSlots<{
    /** Replaces the buttons and input. */
    default?: (props: {
      modelValue: number | undefined;
      textValue: string;
      readonly: boolean;
    }) => any;
    /** Replaces the decrease button. */
    decrement?: () => any;
    /** Replaces the input. */
    input?: () => any;
    /** Replaces the increase button. */
    increment?: () => any;
  }>();
</script>
