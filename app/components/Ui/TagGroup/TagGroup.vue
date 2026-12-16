<template>
  <TagGroupRoot
    v-slot="slotProps"
    data-slot="tag-group"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps" />
  </TagGroupRoot>
</template>

<script lang="ts">
  import type { AcceptableValue, TagGroupRootEmits, TagGroupRootProps } from "reka-ui";
  import { TagGroupRoot, useForwardPropsEmits } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { ComputedRef, HTMLAttributes, InjectionKey } from "vue";

  import type { BadgeColor } from "~/utils/badge-colors";

  export type TagGroupColor = BadgeColor;
  export type TagGroupVariant = "soft" | "solid" | "outline" | "modern";
  export type TagGroupSize = "sm" | "md" | "lg";
  export type TagGroupShape = "pill" | "rounded";

  export type TagGroupContext = {
    color: ComputedRef<TagGroupColor | undefined>;
    variant: ComputedRef<TagGroupVariant | undefined>;
    size: ComputedRef<TagGroupSize | undefined>;
    shape: ComputedRef<TagGroupShape | undefined>;
  };

  /** Used by the items to read the defaults set on the group. */
  export const tagGroupInjectionKey: InjectionKey<TagGroupContext> = Symbol("tag-group");

  /** Selectable and removable tags. Add `UiTagGroupItem`s with a `value`; bind with `v-model`. */
  export default {};
</script>

<script lang="ts" setup>
  const props = defineProps<
    TagGroupRootProps & {
      /** Custom class(es) to add to the group. */
      class?: HTMLAttributes["class"];
      /** Default color of the tags. Every tag can override it. */
      color?: TagGroupColor;
      /** Default variant of the tags. Every tag can override it. */
      variant?: TagGroupVariant;
      /** Default size of the tags. Every tag can override it. */
      size?: TagGroupSize;
      /** Default shape of the tags. Every tag can override it. */
      shape?: TagGroupShape;
    }
  >();

  const emits = defineEmits<TagGroupRootEmits>();
  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, "class", "color", "variant", "size", "shape"),
    emits
  );

  const styles = tv({ base: "flex flex-wrap items-center gap-2" });

  // Refs are provided so that changing a prop on the group updates every tag
  provide(tagGroupInjectionKey, {
    color: computed(() => props.color),
    variant: computed(() => props.variant),
    size: computed(() => props.size),
    shape: computed(() => props.shape),
  });

  defineSlots<{
    /** The tags. */
    default?: (props: {
      modelValue: AcceptableValue | AcceptableValue[] | null | undefined;
    }) => any;
  }>();
</script>
