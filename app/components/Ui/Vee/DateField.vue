<template>
  <div class="w-full">
    <UiLabel
      v-if="label"
      :for="inputId"
      :hint="labelHint"
      :class="[disabled && 'text-muted-foreground', errorMessage && 'text-destructive', 'mb-2']"
      ><span>{{ label }} <span v-if="required" class="text-destructive">*</span></span></UiLabel
    >
    <UiDateField v-bind="{ ...$attrs, ...props }" v-model="value" :aria-invalid="!!errorMessage" />
    <AnimatePresence multiple as="div" mode="wait">
      <slot name="hint" :error-message="errorMessage" :value>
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
      </slot>
      <slot name="errorMessage" :error-message="errorMessage" :value>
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
      </slot>
    </AnimatePresence>
  </div>
</template>

<script lang="ts">
  import { AnimatePresence, motion } from "motion-v";
  import type { DateFieldRootProps } from "reka-ui";

  /** Vee-validate segmented date input. */
  export default {};
</script>

<script lang="ts" setup>
  const variants = {
    initial: { opacity: 0, y: -2 },
    animate: { opacity: 1, y: 0 },
  };

  const props = defineProps<
    DateFieldRootProps & {
      /** Label shown above the field. */
      label?: string;
      /** Extra text shown next to the label. */
      labelHint?: string;
      /** Help text shown under the field while there is no error. */
      hint?: string;
      /** The field value, bound with `v-model`. Also used as the initial value. */
      modelValue?: string;
      /** Field name. Registers the field with the surrounding `useForm()`. */
      name?: string;

      /** Vee-validate rules for this field. Not needed when the form has a validation schema. */
      rules?: any;
      /** Whether to validate as soon as the field mounts. */
      validateOnMount?: boolean;
      /** Character between the date segments. */
      separator?: string;
      /** Icon used instead of the separator character. */
      separatorIcon?: string;
    }
  >();

  const inputId = props.id || useId();

  const { errorMessage, value } = useField(() => props.name || inputId, props.rules, {
    initialValue: props.modelValue,
    label: props.label,
    validateOnMount: props.validateOnMount,
    syncVModel: true,
  });

  defineSlots<{
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined; value: any }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: { errorMessage: string | undefined; value: any }) => any;
  }>();
</script>
