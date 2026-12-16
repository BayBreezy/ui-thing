<template>
  <div class="w-full">
    <UiLabel v-if="label" :for="inputId" :class="[errorMessage && 'text-destructive', 'mb-2']">
      <span>{{ label }} <span v-if="required" class="text-destructive">*</span></span>
    </UiLabel>
    <div class="relative">
      <slot name="icon">
        <span v-if="hasIcon" class="absolute inset-y-0 left-3 flex items-center justify-center">
          <Icon v-if="icon" :name="icon" class="text-muted-foreground/70 size-4" />
        </span>
      </slot>
      <UiInput
        :id="inputId"
        type="file"
        :required="required"
        :name="name"
        :aria-invalid="!!errorMessage"
        v-bind="$attrs"
        :multiple="multiple"
        :class="[hasIcon && 'pl-9']"
        :accept="accept"
        @change="
          handleChange($event);
          emits('change', $event.target.files);
        "
        @blur="
          handleBlur($event);
          emits('blur', $event);
        "
      />
    </div>
    <AnimatePresence multiple as="div" mode="wait">
      <slot name="hint" :error-message="errorMessage">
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
      <slot name="errorMessage" :error-message="errorMessage">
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

  /** Vee-validate file input. Read the files from the form values or the `change` event. */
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
    /** Icon name shown inside the field, on the left. */
    icon?: string;
    /** Help text shown under the field while there is no error. */
    hint?: string;
    /** Field name. Registers the field with the surrounding `useForm()`. */
    name: string;
    /** Id of the control. Generated when omitted. */
    id?: string;
    /** Vee-validate rules for this field. Not needed when the form has a validation schema. */
    rules?: any;
    /** Whether to validate as soon as the field mounts. */
    validateOnMount?: boolean;
    /** Allows more than one file. */
    multiple?: boolean;
    /** Accepted file types, like the native attribute. */
    accept?: string;
    /** Marks the field as required and adds a `*` to the label. */
    required?: boolean;
  }>();

  const emits = defineEmits<{
    /** Fired with the selected files. */
    change: [files?: FileList | File | File[] | null];
    /** Fired when the input loses focus. */
    blur: [event?: FocusEvent];
  }>();

  const inputId = props.id || useId();

  const hasIcon = computed(() => Boolean(props.icon) || Boolean(useSlots().icon));

  const { errorMessage, handleChange, handleBlur } = useField(() => props.name, props.rules, {
    label: props.label,
    validateOnMount: props.validateOnMount,
  });

  defineSlots<{
    /** Replaces the leading icon. */
    icon?: () => any;
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: { errorMessage: string | undefined }) => any;
  }>();
</script>
