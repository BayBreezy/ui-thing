<template>
  <AutocompleteTrigger
    data-slot="autocomplete-trigger"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </AutocompleteTrigger>
</template>

<script lang="ts" setup>
  import { AutocompleteTrigger } from "reka-ui";
  import type { ComboboxTriggerProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    ComboboxTriggerProps & {
      /** Custom class(es) to add to the trigger. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");
  const styles = tv({ base: "inline-flex shrink-0 cursor-pointer items-center justify-center" });

  defineSlots<{
    /** Content of the open button. */
    default?: () => any;
  }>();
</script>
