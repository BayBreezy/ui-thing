<template>
  <div class="w-full">
    <UiLabel
      v-if="label"
      :for="inputId"
      :class="[disabled && 'text-muted-foreground', errorMessage && 'text-destructive', 'mb-2']"
      ><span>{{ label }} <span v-if="required" class="text-destructive">*</span></span></UiLabel
    >
    <div class="relative">
      <slot name="icon">
        <span v-if="hasIcon" class="absolute inset-y-0 left-3 flex items-center justify-center">
          <Icon v-if="icon" :name="icon" class="text-muted-foreground/70 size-4" />
        </span>
      </slot>
      <UiDatepicker v-bind="datePickerProps" v-model="value">
        <template #header-title="{ title }">
          <div class="inline-flex items-center gap-1">
            {{ title }} <Icon name="lucide:chevron-down" class="size-4" />
          </div>
        </template>
        <template #default="{ inputValue, inputEvents }">
          <UiInput
            :id="inputId"
            :readonly="readonly"
            :required="required"
            :model-value="inputValue"
            :name="name"
            :disabled="disabled"
            :aria-invalid="!!errorMessage"
            v-bind="$attrs"
            :class="[hasIcon && 'pl-9']"
            :placeholder="placeholder"
            v-on="inputEvents"
          />
        </template>
      </UiDatepicker>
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
  import { AnimatePresence, motion } from "motion-v";

  /** Input that opens a v-calendar date picker, with vee-validate. */
  export default {};
</script>

<script lang="ts" setup>
  const variants = {
    initial: { opacity: 0, y: -2 },
    animate: { opacity: 1, y: 0 },
  };
  const props = withDefaults(
    defineProps<{
      /** Label shown above the field. */
      label?: string;
      /** Icon name shown inside the field, on the left. */
      icon?: string;
      /** Help text shown under the field while there is no error. */
      hint?: string;
      /** Whether the field is disabled. */
      disabled?: boolean;
      /** The field value, bound with `v-model`. Also used as the initial value. */
      modelValue?: any;
      /** Field name. Registers the field with the surrounding `useForm()`. */
      name?: string;
      /** Id of the control. Generated when omitted. */
      id?: string;
      /** Vee-validate rules for this field. Not needed when the form has a validation schema. */
      rules?: any;
      /** Whether to validate as soon as the field mounts. */
      validateOnMount?: boolean;
      /** Placeholder text. */
      placeholder?: string;
      /** Stops typing in the input. */
      readonly?: boolean;
      /** Props passed to `UiDatepicker`. */
      datePickerProps?: any;
      /** Marks the field as required and adds a `*` to the label. */
      required?: boolean;
    }>(),
    {
      icon: "lucide:calendar-days",
    }
  );

  const inputId = props.id || useId();

  const hasIcon = computed(() => Boolean(props.icon) || Boolean(useSlots().icon));

  const { errorMessage, value } = useField(() => props.name || inputId, props.rules, {
    initialValue: props.modelValue,
    label: props.label,
    validateOnMount: props.validateOnMount,
    syncVModel: true,
  });

  defineSlots<{
    /** Replaces the leading icon. */
    icon?: () => any;
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined; value: any }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: { errorMessage: string | undefined; value: any }) => any;
  }>();
</script>
