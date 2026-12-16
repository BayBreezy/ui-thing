<template>
  <AutocompleteContent
    data-slot="autocomplete-content"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <UiAutocompleteViewport>
      <slot />
    </UiAutocompleteViewport>
  </AutocompleteContent>
</template>

<script lang="ts" setup>
  import { AutocompleteContent, useForwardPropsEmits } from "reka-ui";
  import type { ComboboxContentEmits, ComboboxContentProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  defineOptions({ inheritAttrs: false });
  const props = withDefaults(
    defineProps<
      ComboboxContentProps & {
        /** Custom class(es) to add to the content. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      position: "popper",
      bodyLock: true,
      side: "bottom",
      sideOffset: 8,
      class: undefined,
    }
  );

  const emits = defineEmits<ComboboxContentEmits>();
  const forwarded = useForwardPropsEmits(props, emits);

  const styles = tv({
    base: "bg-popover text-accent-foreground data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 z-50 max-h-[300px] w-(--reka-combobox-trigger-width) min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-md",
  });

  defineSlots<{
    /** Empty state, groups and items. */
    default?: () => any;
  }>();
</script>
