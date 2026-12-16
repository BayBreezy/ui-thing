<template>
  <StepperTrigger
    v-bind="forwarded"
    data-slot="stepper-trigger"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </StepperTrigger>
</template>

<script lang="ts" setup>
  import { StepperTrigger, useForwardProps } from "reka-ui";
  import type { StepperTriggerProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    StepperTriggerProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();

  const forwarded = useForwardProps(reactiveOmit(props, "class"));

  const styles = tv({
    base: "focus-visible:border-ring focus-visible:ring-ring/50 inline-flex items-center gap-3 rounded-full outline-none focus-visible:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50",
  });

  defineSlots<{
    /** Indicator and texts. */
    default?: () => any;
  }>();
</script>
