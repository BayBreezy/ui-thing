<template>
  <div class="relative flex">
    <select
      :id="id"
      ref="select"
      v-model="localModel"
      data-slot="native-select"
      :multiple="multiple"
      :name="name"
      :size="size"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      v-bind="$attrs"
      :class="styles({ class: normalizeClass(props.class) || undefined })"
    >
      <slot />
    </select>
    <span
      v-if="!multiple"
      class="text-muted-foreground/80 peer-aria-invalid:text-destructive/80 pointer-events-none absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center peer-disabled:opacity-50"
    >
      <slot name="trailingIcon">
        <Icon :name="trailingIcon || 'lucide:chevron-down'" class="size-4" aria-hidden="true" />
      </slot>
    </span>
  </div>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /** Styled native `<select>`. Put `<option>` elements in the default slot and bind with `v-model`. */
  export default {};
</script>

<script lang="ts" setup generic="T extends any">
  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
    /** Id of the select. */
    id?: string;
    /** Name used in forms. */
    name?: string;
    /** Placeholder attribute. */
    placeholder?: string;
    /** Whether the select is disabled. */
    disabled?: boolean;
    /** Whether a value is required. */
    required?: boolean;
    /** Selected value, bound with `v-model`. */
    modelValue?: any;
    /** Whether several options can be selected. */
    multiple?: boolean;
    /** Number of visible rows. */
    size?: number;
    /** Focuses the select on mount. */
    autofocus?: boolean;
    /** Icon name instead of the chevron. */
    trailingIcon?: string;
  }>();
  const styles = tv({
    base: "peer [&_option]:bg-popover [&_option]:text-popover-foreground border-input text-foreground focus-visible:border-ring focus-visible:ring-ring/50 has-[option[disabled]:checked]:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40 inline-flex w-full cursor-pointer appearance-none items-center rounded-md border bg-transparent text-sm scheme-light shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:scheme-dark",
    variants: {
      multiple: {
        true: "[&_option:checked]:bg-accent py-1 *:px-3 *:py-1",
        false: "h-9 ps-3 pe-8",
      },
    },
  });

  defineOptions({ inheritAttrs: false });
  const select = ref<HTMLSelectElement | null>(null);
  defineEmits<{
    /** Fired when the selection changes. */
    "update:modelValue": [value: T];
  }>();
  const localModel = defineModel<T>(); // eslint-disable-line vue/no-dupe-keys

  onMounted(() => {
    if (props.autofocus) {
      select.value?.focus();
    }
  });

  defineSlots<{
    /** `<option>` and `<optgroup>` elements. */
    default?: () => any;
    /** Replaces the chevron. */
    trailingIcon?: () => any;
  }>();
</script>
