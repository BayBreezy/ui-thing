<template>
  <TagsInputItemText
    data-slot="tags-input-item-text"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot />
  </TagsInputItemText>
</template>

<script lang="ts" setup>
  import { TagsInputItemText } from "reka-ui";
  import type { TagsInputItemTextProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = defineProps<
    TagsInputItemTextProps & {
      /** Extra classes for the root element, merged with the built-in styles. */
      class?: HTMLAttributes["class"];
    }
  >();
  const forwarded = reactiveOmit(props, "class");
  const styles = tv({
    base: "",
  });

  defineSlots<{
    /** Replaces the tag value. */
    default?: () => any;
  }>();
</script>
