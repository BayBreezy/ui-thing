<template>
  <div :class="styles({ class: normalizeClass(props.class) || undefined })">
    <slot name="label" :error-message="errorMessage" :value="value">
      <UiLabel v-if="label" class="mb-5 leading-none" :class="[errorMessage && 'text-destructive']"
        ><span>{{ label }} <span v-if="required" class="text-destructive">*</span></span></UiLabel
      >
    </slot>
    <UiRadioGroup
      v-bind="{ ...forwarded, ...$attrs }"
      v-model="value"
      :aria-invalid="!!errorMessage"
    >
      <slot />
    </UiRadioGroup>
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
  import { useForwardProps } from "reka-ui";
  import type { AcceptableValue, RadioGroupRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /** `UiRadioGroup` with label, hint and vee-validate error. `name` is required. */
  export default {};
</script>

<script lang="ts" setup>
  const variants = {
    initial: { opacity: 0, y: -2 },
    animate: { opacity: 1, y: 0 },
  };

  const props = defineProps<
    RadioGroupRootProps & {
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
      /** Extra classes for the wrapper element. */
      class?: HTMLAttributes["class"];
      /** Field name in the form. */
      name: string;
    }
  >();

  const forwarded = useForwardProps(props);
  const styles = tv({
    base: "flex flex-col",
  });

  defineOptions({ inheritAttrs: false });

  const { errorMessage, value } = useField(() => props.name, props.rules, {
    initialValue: props.modelValue,
    label: props.label,
    validateOnMount: props.validateOnMount,
    type: "radio",
    syncVModel: true,
  });

  defineSlots<{
    /** Replaces the label. */
    label?: (props: { errorMessage: string | undefined; value: AcceptableValue }) => any;
    /** `UiRadioGroupItem`s and their labels. */
    default?: () => any;
    /** Replaces the hint. */
    hint?: (props: { errorMessage: string | undefined; value: AcceptableValue }) => any;
    /** Replaces the error message. */
    errorMessage?: (props: { errorMessage: string | undefined; value: AcceptableValue }) => any;
  }>();
</script>
