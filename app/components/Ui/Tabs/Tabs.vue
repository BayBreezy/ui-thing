<template>
  <TabsRoot
    v-slot="slotProps"
    data-slot="tabs"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </TabsRoot>
</template>

<script lang="ts">
  import { TabsRoot, useForwardPropsEmits } from "reka-ui";
  import type { TabsRootEmits, TabsRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Tabbed panels. `UiTabsList` holds `UiTabsTrigger`s; each `value` matches a `UiTabsContent`. Set
   * `default-value` or `v-model`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      TabsRootProps & {
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      orientation: "horizontal",
      activationMode: "automatic",
    }
  );
  const emits = defineEmits<TabsRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({ base: "flex flex-col gap-2" });

  defineSlots<{
    /** List and contents. */
    default?: (props: { modelValue: TabsRootProps["modelValue"] }) => any;
  }>();
</script>
