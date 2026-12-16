<template>
  <div :class="styles({ class: normalizeClass(props.class) || undefined })" v-bind="$attrs">
    <slot name="label">
      <UiFormLabel v-if="label || hint" :label="label" :hint="hint" />
    </slot>
    <UiFormControl>
      <slot />
    </UiFormControl>
    <slot name="description">
      <UiFormDescription v-if="description" :description="description" />
    </slot>
    <slot name="errorMessage">
      <TransitionSlide tag="p">
        <UiFormMessage v-if="!hideMessage" />
      </TransitionSlide>
    </slot>
  </div>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes, InjectionKey } from "vue";

  export const FORM_ITEM_INJECTION_KEY = Symbol() as InjectionKey<string>;

  /** Low level field wrapper for use inside a vee-validate field. Prefer the `UiVee*` components. */
  export default {};
</script>

<script lang="ts" setup>
  defineOptions({ inheritAttrs: false });

  const id = useId();
  provide(FORM_ITEM_INJECTION_KEY, id);

  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
    /** Label text. */
    label?: string;
    /** Help text under the control. */
    description?: string;
    /** Extra text next to the label. */
    hint?: string;
    /** Whether to hide the validation message. */
    hideMessage?: boolean;
  }>();

  const styles = tv({ base: "space-y-1.5" });

  defineSlots<{
    /** The form control. */
    default?: () => any;
    /** Replaces the label. */
    label?: () => any;
    /** Replaces the description. */
    description?: () => any;
    /** Replaces the validation message. */
    errorMessage?: () => any;
  }>();
</script>
