<template>
  <MenubarRoot
    v-slot="slotProps"
    data-slot="menubar"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </MenubarRoot>
</template>

<script lang="ts">
  import { MenubarRoot, useForwardPropsEmits } from "reka-ui";
  import type { MenubarRootEmits, MenubarRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Desktop application menu bar. Each `UiMenubarMenu` holds a `UiMenubarTrigger` and a
   * `UiMenubarContent`.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      MenubarRootProps & {
        /** Custom class(es) to add to the parent. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      loop: true,
    }
  );

  const emits = defineEmits<MenubarRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs",
  });

  defineSlots<{
    /** `UiMenubarMenu`s. */
    default?: (props: { modelValue: string }) => any;
  }>();
</script>
