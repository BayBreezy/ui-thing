<template>
  <p
    :id="formDescriptionId"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    v-bind="$attrs"
  >
    <slot>
      <ClientOnly>
        <p v-html="description" />
      </ClientOnly>
    </slot>
  </p>
</template>
<script lang="ts" setup>
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  defineOptions({ inheritAttrs: false });

  const { formDescriptionId } = useFormField();
  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
    /** Help text, rendered as HTML. Never pass user input. */
    description?: string;
  }>();
  const styles = tv({ base: "text-muted-foreground text-sm" });

  defineSlots<{
    /** Replaces the `description`. */
    default?: () => any;
  }>();
</script>
