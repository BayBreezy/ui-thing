<template>
  <ListboxItemIndicator data-slot="listbox-indicator" v-bind="forwarded">
    <slot>
      <Icon
        :class="styles({ class: normalizeClass(props.class) || undefined })"
        :name="icon || 'lucide:check'"
      />
    </slot>
  </ListboxItemIndicator>
</template>

<script lang="ts" setup>
  import { ListboxItemIndicator, useForwardPropsEmits } from "reka-ui";
  import type { ListboxItemIndicatorProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ListboxItemIndicatorProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
      /** Icon that marks the selected option. */
      icon?: string;
    }
  >();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"));

  const styles = tv({
    base: "text-primary size-4 shrink-0",
  });

  defineSlots<{
    /** Replaces the indicator icon. */
    default?: () => any;
  }>();
</script>
