<template>
  <div class="w-full">
    <UiLabel v-if="label" :for="inputId" :class="[errorMessage && 'text-destructive', 'mb-2']">{{
      label
    }}</UiLabel>
    <div class="relative">
      <slot name="icon">
        <span v-if="hasIcon" class="absolute">
          <Icon v-if="icon" :name="icon" class="text-muted-foreground size-4" />
        </span>
      </slot>
      <UiSelect
        v-model="value"
        :disabled="disabled"
        :required="required"
        :name="name"
        v-bind="$attrs"
      >
        <slot>
          <slot name="trigger">
            <UiSelectTrigger :id="inputId" :placeholder="placeholder" />
          </slot>
          <slot name="content" />
        </slot>
      </UiSelect>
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

  /** `UiSelect` wired to vee-validate. Put `UiSelectContent` with its items in the `content` slot. */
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
    /** Icon name shown before the field. */
    icon?: string;
    /** Help text shown while there is no error. */
    hint?: string;
    /** The selected value, bound with `v-model`. */
    modelValue?: string;
    /** Field name in the form. */
    name?: string;
    /** Id of the trigger. Generated when omitted. */
    id?: string;
    /** Vee-validate rules for this field. */
    rules?: any;
    /** Whether to validate on mount. */
    validateOnMount?: boolean;
    /** Text shown when nothing is selected. */
    placeholder?: string;
    /** Whether the field is disabled. */
    disabled?: boolean;
    /** Marks the field as required. */
    required?: boolean;
  }>();

  defineOptions({ inheritAttrs: false });

  const inputId = computed(() => props.id || useId());

  const hasIcon = computed(() => Boolean(props.icon) || Boolean(useSlots().icon));

  const { errorMessage, value } = useField(() => props.name || inputId.value, props.rules, {
    initialValue: props.modelValue,
    label: props.label,
    validateOnMount: props.validateOnMount,
    syncVModel: true,
  });

  defineSlots<{
    /** Replaces the trigger and content. */
    default?: () => any;
    /** Replaces the icon. */
    icon?: () => any;
    /** Replaces the select trigger. */
    trigger?: () => any;
    /** `UiSelectContent` with the options. */
    content?: () => any;
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined; value: string }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: { errorMessage: string | undefined; value: string }) => any;
  }>();
</script>
