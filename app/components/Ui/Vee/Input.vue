<template>
  <div class="w-full">
    <UiLabel
      v-if="label"
      :for="inputId"
      :hint="labelHint"
      :class="[disabled && 'text-muted-foreground', errorMessage && 'text-destructive', 'mb-2']"
      ><span>{{ label }} <span v-if="required" class="text-destructive">*</span></span></UiLabel
    >
    <div class="relative">
      <slot name="icon">
        <span v-if="hasIcon" class="absolute inset-y-0 left-3 flex items-center justify-center">
          <Icon v-if="icon" :name="icon" class="text-muted-foreground/70 size-4" />
        </span>
      </slot>
      <slot name="trailingIcon">
        <span
          v-if="hasTrailingIcon"
          class="absolute inset-y-0 right-3 flex items-center justify-center"
        >
          <Icon v-if="trailingIcon" :name="trailingIcon" class="text-muted-foreground/70 size-4" />
        </span>
      </slot>
      <UiInput
        :id="inputId"
        v-model="value"
        :type="type"
        :required="required"
        :name="name"
        :disabled="disabled"
        :aria-invalid="!!errorMessage"
        v-bind="$attrs"
        :class="[hasIcon && 'pl-9', hasTrailingIcon && 'pr-9']"
        :placeholder="placeholder"
        @blur="handleBlur"
      />
    </div>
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
  import { motion } from "motion-v";

  /**
   * `UiInput` with label, hint and vee-validate error. `name` is the field name; extra attributes
   * go to the input.
   */
  export default {};
</script>

<script lang="ts" setup>
  const variants = {
    initial: { opacity: 0, y: -2 },
    animate: { opacity: 1, y: 0 },
  };

  const props = defineProps<{
    /** Label shown above the field. */
    label?: string;
    /** Extra text shown next to the label. */
    labelHint?: string;
    /** Icon name shown inside the field, on the left. */
    icon?: string;
    /** Icon name shown inside the field, on the right. */
    trailingIcon?: string;
    /** Help text shown under the field while there is no error. */
    hint?: string;
    /** Whether the field is disabled. */
    disabled?: boolean;
    /** The field value, bound with `v-model`. Also used as the initial value. */
    modelValue?: string;
    /** Field name. Registers the field with the surrounding `useForm()`. */
    name?: string;
    /** Id of the control. Generated when omitted. */
    id?: string;
    /** Vee-validate rules for this field. Not needed when the form has a validation schema. */
    rules?: any;
    /** Whether to validate as soon as the field mounts. */
    validateOnMount?: boolean;
    /** Input type. */
    type?: string;
    /** Placeholder text. */
    placeholder?: string;
    /** Marks the field as required and adds a `*` to the label. */
    required?: boolean;
  }>();

  defineOptions({ inheritAttrs: false });

  const inputId = props.id || useId();

  const hasIcon = computed(() => Boolean(props.icon) || Boolean(useSlots().icon));
  const hasTrailingIcon = computed(
    () => Boolean(props.trailingIcon) || Boolean(useSlots().trailingIcon)
  );

  const { errorMessage, value, handleBlur } = useField(() => props.name || inputId, props.rules, {
    initialValue: props.modelValue,
    label: props.label,
    validateOnMount: props.validateOnMount,
    syncVModel: true,
  });

  defineSlots<{
    /** Replaces the leading icon. */
    icon?: () => any;
    /** Replaces the trailing icon. */
    trailingIcon?: () => any;
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined; value: string }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: { errorMessage: string | undefined; value: string }) => any;
  }>();
</script>
