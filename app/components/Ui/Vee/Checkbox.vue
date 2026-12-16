<template>
  <div :class="styles({ class: normalizeClass(props.class) || undefined })">
    <UiCheckbox
      :id="inputId"
      :aria-invalid="!!errorMessage"
      v-bind="$attrs"
      :icon="icon"
      :value="value"
      :name="name"
      :required="required"
      :disabled="disabled"
      :model-value="checked"
      @update:model-value="handleChange"
    />
    <div class="flex flex-col gap-1.5 leading-[1.25]">
      <slot name="label" :error-message="errorMessage" :checked="checked">
        <UiLabel v-if="label" :for="inputId" :class="[errorMessage && 'text-destructive']">{{
          label
        }}</UiLabel>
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
            class="text-muted-foreground text-sm leading-none"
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
            class="text-destructive text-sm leading-none"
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

  /**
   * `UiCheckbox` with label, hint and vee-validate error. Use inside a form; `name` is the field
   * name.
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
    /** Icon name shown inside the field, on the left. */
    icon?: string;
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
    /** Input type. */
    type?: string;
    /** Placeholder text. */
    placeholder?: string;
    /** Value stored when checked (`true` when not set). */
    value?: any;
    /** Marks the field as required and adds a `*` to the label. */
    required?: boolean;
    /** Whether the field is disabled. */
    disabled?: boolean;
    /** Extra classes for the wrapper element. */
    class?: HTMLAttributes["class"];
  }>();
  const styles = tv({
    base: "flex gap-3",
  });

  const inputId = props.id || useId();

  const { errorMessage, checked, handleChange } = useField(
    () => props.name || inputId,
    props.rules,
    {
      initialValue: props.modelValue,
      label: props.label,
      validateOnMount: props.validateOnMount,
      type: "checkbox",
      checkedValue: props.value || true,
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
