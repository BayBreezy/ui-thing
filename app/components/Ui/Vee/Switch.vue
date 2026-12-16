<template>
  <div :class="styles({ class: normalizeClass(props.class) || undefined })">
    <UiSwitch
      :id="inputId"
      :aria-invalid="!!errorMessage"
      v-bind="$attrs"
      :name="name"
      :required="required"
      :disabled="disabled"
      :model-value="value"
      :true-value="trueValue"
      :false-value="falseValue"
      @update:model-value="handleChange"
    />
    <div class="grid gap-1 leading-[1.25]">
      <slot name="label" :error-message="errorMessage" :checked="checked">
        <UiLabel v-if="label" :for="inputId" :class="[errorMessage && 'text-destructive']">
          {{ label }}
        </UiLabel>
      </slot>
      <AnimatePresence as="div" multiple mode="wait">
        <slot name="hint" :error-message="errorMessage" :checked="checked">
          <motion.p
            v-if="hint && !errorMessage"
            :variants
            initial="initial"
            exit="initial"
            animate="animate"
            :transition="{ type: 'keyframes' }"
            class="text-muted-foreground text-sm"
          >
            {{ hint }}
          </motion.p>
        </slot>
        <slot name="errorMessage" :error-message="errorMessage" :checked="checked">
          <motion.p
            v-if="errorMessage"
            :variants
            initial="initial"
            exit="initial"
            animate="animate"
            :transition="{ type: 'keyframes' }"
            class="text-destructive text-sm"
          >
            {{ errorMessage }}
          </motion.p>
        </slot>
      </AnimatePresence>
    </div>
  </div>
</template>

<script lang="ts">
  import { AnimatePresence, motion } from "motion-v";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /** `UiSwitch` with label, hint and vee-validate error. */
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
    /** Help text shown under the field while there is no error. */
    hint?: string;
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
    /** Marks the field as required and adds a `*` to the label. */
    required?: boolean;
    /** Whether the field is disabled. */
    disabled?: boolean;
    /** Value when on (`true` when not set). */
    trueValue?: any;
    /** Value when off (`false` when not set). */
    falseValue?: any;
    /** Extra classes for the wrapper element. */
    class?: HTMLAttributes["class"];
  }>();

  defineOptions({ inheritAttrs: false });

  const inputId = props.id || useId();

  const styles = tv({
    base: "flex items-start gap-3",
  });

  const { errorMessage, checked, value, handleChange } = useField(
    () => props.name || inputId,
    props.rules,
    {
      initialValue: props.modelValue,
      label: props.label,
      validateOnMount: props.validateOnMount,
      type: "checkbox",
      checkedValue: props.trueValue ?? true,
      uncheckedValue: props.falseValue ?? false,
      syncVModel: true,
    }
  );

  defineSlots<{
    /** Replaces the label. */
    label?: (props: { errorMessage: string | undefined; checked: boolean | undefined }) => any;
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined; checked: boolean | undefined }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: {
      errorMessage: string | undefined;
      checked: boolean | undefined;
    }) => any;
  }>();
</script>
