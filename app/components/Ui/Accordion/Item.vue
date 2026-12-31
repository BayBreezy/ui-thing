<template>
  <AccordionItem
    ref="root"
    v-slot="slotProps"
    data-slot="accordion-item"
    v-bind="forwarded"
    :class="accordionItemStyle({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </AccordionItem>
</template>

<script lang="ts">
  import { AccordionItem, useForwardProps } from "reka-ui";
  import type { AccordionItemProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export const accordionItemStyle = tv({ base: "border-b last:border-b-0" });

  /** One section of `UiAccordion`. Needs a unique `value`. */
  export default {};
</script>

<script setup lang="ts">
  const props = defineProps<
    AccordionItemProps & {
      /** Custom class to apply to the component. */
      class?: HTMLAttributes["class"];
    }
  >();

  const forwarded = useForwardProps(reactiveOmit(props, "class"));

  const root = useTemplateRef<InstanceType<typeof AccordionItem>>("root");

  defineExpose({
    /** Whether the section is open. */
    open: computed(() => root.value?.open),
  });

  defineSlots<{
    /** The trigger (inside `UiAccordionHeader`) and the content of the section. */
    default?: (props: { open: boolean }) => any;
  }>();
</script>
