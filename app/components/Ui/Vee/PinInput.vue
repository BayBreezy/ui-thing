<template>
  <div class="w-full">
    <UiLabel
      v-if="label"
      :for="inputId"
      :class="[disabled && 'text-muted-foreground', errorMessage && 'text-destructive', 'mb-2']"
      ><span>{{ label }} <span v-if="required" class="text-destructive">*</span></span></UiLabel
    >
    <div class="relative">
      <UiPinInput
        :id="inputId"
        v-bind="{ ...$attrs, ...forwarded }"
        v-model="value"
        :aria-invalid="!!errorMessage"
        @complete="emits('complete', $event)"
      />
    </div>
    <AnimatePresence as="div" multiple mode="wait">
      <motion.p
        v-if="hint && !errorMessage"
        :variants
        initial="initial"
        exit="initial"
        animate="animate"
        :transition="{ type: 'keyframes' }"
        class="text-muted-foreground mt-1.5 text-sm"
      >
        {{ hint }}
      </motion.p>

      <motion.p
        v-if="errorMessage"
        :variants
        initial="initial"
        exit="initial"
        animate="animate"
        :transition="{ type: 'keyframes' }"
        class="text-destructive mt-1.5 text-sm"
      >
        {{ errorMessage }}
      </motion.p>
    </AnimatePresence>
  </div>
</template>

<script lang="ts">
  import { motion } from "motion-v";
  import type { PinInputRootProps } from "reka-ui";

  /** Vee-validate one time code input. The value is an array with one entry per box. */
  export default {};
</script>

<script lang="ts" setup>
  const variants = {
    initial: { opacity: 0, y: -2 },
    animate: { opacity: 1, y: 0 },
  };

  const props = defineProps<
    Omit<PinInputRootProps, "as" | "asChild"> & {
      /** Label shown above the field. */
      label?: string;
      /** Help text shown under the field while there is no error. */
      hint?: string;
      /** Id of the control. Generated when omitted. */
      id?: string;
      /** Vee-validate rules for this field. Not needed when the form has a validation schema. */
      rules?: any;
      /** Whether to validate as soon as the field mounts. */
      validateOnMount?: boolean;
      /** Character shown between groups of boxes. */
      separator?: string;
      /** Number of boxes. */
      inputCount?: number;
    }
  >();

  const emits = defineEmits<{
    /** Fired when every box is filled. */
    complete: [value: string[]];
    /** Fired when the value changes. */
    "update:modelValue": [value: string[]];
  }>();

  const forwarded = reactiveOmit(
    props,
    "label",
    "hint",
    "id",
    "rules",
    "validateOnMount",
    "modelValue"
  );
  const inputId = props.id || useId();

  const { errorMessage, value } = useField(() => props.name || inputId, props.rules, {
    initialValue: props.modelValue || [],
    label: props.label,
    validateOnMount: props.validateOnMount,
    syncVModel: true,
  });
</script>
