<template>
  <RadioGroupRoot
    v-slot="slotProps"
    data-slot="radio-group"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </RadioGroupRoot>
</template>

<script lang="ts">
  import { RadioGroupRoot, useForwardPropsEmits } from "reka-ui";
  import type { RadioGroupRootEmits, RadioGroupRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Single choice from a set. Add a `UiRadioGroupItem` with a `value` and a `<UiLabel :for>` for
   * each option.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      RadioGroupRootProps & {
        /** Custom class(es) to add to the parent. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      orientation: "vertical",
      loop: true,
    }
  );

  const emits = defineEmits<RadioGroupRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({ base: "grid gap-3" });

  defineSlots<{
    /** Items and their labels. */
    default?: (props: { modelValue: RadioGroupRootProps["modelValue"] }) => any;
  }>();
</script>
