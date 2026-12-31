<template>
  <PaginationRoot
    v-slot="slotProps"
    role="navigation"
    aria-label="pagination"
    data-slot="pagination"
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
  >
    <slot v-bind="slotProps">
      <UiPaginationList v-slot="{ items }">
        <slot name="first"><UiPaginationFirst as-child :icon="firstIcon" /> </slot>
        <slot name="prev"><UiPaginationPrev as-child :icon="prevIcon" /> </slot>

        <template v-for="(page, index) in items" :key="index">
          <UiPaginationItem v-if="page.type === 'page'" as-child v-bind="page" />
          <UiPaginationEllipsis
            v-else-if="page.type === 'ellipsis'"
            as-child
            v-bind="page"
            :icon="ellipsisIcon"
          />
        </template>
        <slot name="next"><UiPaginationNext as-child :icon="nextIcon" /> </slot>
        <slot name="last"><UiPaginationLast as-child :icon="lastIcon" /></slot>
      </UiPaginationList>
    </slot>
  </PaginationRoot>
</template>

<script lang="ts">
  import { reactiveOmit } from "@vueuse/core";
  import { PaginationRoot, useForwardPropsEmits } from "reka-ui";
  import type { PaginationRootEmits, PaginationRootProps } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Page controls built in: `<UiPagination v-model:page="page" :total="100" :items-per-page="10"
   * />`. `total` is the number of items, not of pages.
   */
  export default {};
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<
      PaginationRootProps & {
        /** Icon of skipped pages. */
        ellipsisIcon?: string;
        /** Icon of the first page button. */
        firstIcon?: string;
        /** Icon of the last page button. */
        lastIcon?: string;
        /** Icon of the next button. */
        nextIcon?: string;
        /** Icon of the previous button. */
        prevIcon?: string;
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      defaultPage: 1,
      total: 10,
      itemsPerPage: 10,
      siblingCount: 3,
      showEdges: true,
      ellipsisIcon: "lucide:ellipsis",
      firstIcon: "lucide:chevrons-left",
      lastIcon: "lucide:chevrons-right",
      nextIcon: "lucide:chevron-right",
      prevIcon: "lucide:chevron-left",
    }
  );

  const emits = defineEmits<PaginationRootEmits>();
  const forwarded = useForwardPropsEmits(
    reactiveOmit(props, "ellipsisIcon", "firstIcon", "lastIcon", "nextIcon", "prevIcon"),
    emits
  );

  const styles = tv({ base: "mx-auto flex w-full justify-center" });

  defineSlots<{
    /** Replaces all controls. */
    default?: (props: { page: number; pageCount: number }) => any;
    /** Replaces the first page button. */
    first?: () => any;
    /** Replaces the previous button. */
    prev?: () => any;
    /** Replaces the next button. */
    next?: () => any;
    /** Replaces the last page button. */
    last?: () => any;
  }>();
</script>
