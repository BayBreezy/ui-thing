<template>
  <StepperRoot
    v-slot="slotProps"
    data-slot="stepper"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </StepperRoot>
</template>

<script lang="ts">
  import { StepperRoot, useForwardPropsEmits } from "reka-ui";
  import type { StepperRootEmits, StepperRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Multi step progress. Compose `UiStepperItem` (with `step`) > `UiStepperTrigger` >
   * `UiStepperIndicator`, `UiStepperTitle`, and `UiStepperSeparator`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    StepperRootProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const emit = defineEmits<StepperRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emit);

  const styles = tv({
    base: "group/stepper inline-flex data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
  });

  defineSlots<{
    /** The steps. */
    default?: (props: {
      modelValue: number | undefined;
      totalSteps: number;
      isNextDisabled: boolean;
      isPrevDisabled: boolean;
      isFirstStep: boolean;
      isLastStep: boolean;
      goToStep: (step: number) => void;
      nextStep: () => void;
      prevStep: () => void;
      hasNext: () => boolean;
      hasPrev: () => boolean;
    }) => any;
  }>();
</script>
