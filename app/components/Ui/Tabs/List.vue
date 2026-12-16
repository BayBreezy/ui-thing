<template>
  <TabsList
    data-slot="tabs-list"
    :class="styles({ pill, class: normalizeClass(props.class) || undefined })"
    v-bind="forwarded"
  >
    <slot />
  </TabsList>
</template>

<script lang="ts" setup>
  import { TabsList, useForwardProps } from "reka-ui";
  import type { TabsListProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  const props = withDefaults(
    defineProps<
      TabsListProps & {
        /** Custom class(es) to add to parent element. */
        class?: HTMLAttributes["class"];
        /** Pill style. Set `false` for the underline style; set it on the triggers too. */
        pill?: boolean;
      }
    >(),
    { pill: true }
  );
  const forwarded = useForwardProps(reactiveOmit(props, "class"));
  const styles = tv({
    base: "text-muted-foreground/70 inline-flex w-fit items-center justify-center rounded-md p-0.5",
    variants: {
      pill: {
        true: "bg-muted",
        false: "",
      },
    },
  });

  defineSlots<{
    /** `UiTabsTrigger`s. */
    default?: () => any;
  }>();
</script>
