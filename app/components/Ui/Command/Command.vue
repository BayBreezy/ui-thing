<template>
  <ListboxRoot
    ref="root"
    v-slot="slotProps"
    cmdk-root
    v-bind="forwarded"
    :class="styles({ class: normalizeClass(props.class) || undefined })"
    data-slot="command"
  >
    <slot v-bind="slotProps" />
  </ListboxRoot>
</template>
<script lang="ts">
  import { reactiveOmit } from "@vueuse/core";
  import { createContext, ListboxRoot, useFilter, useForwardPropsEmits } from "reka-ui";
  import type {
    ListboxRootEmits,
    ListboxRootProps,
    AcceptableValue,
    ListboxHighlightItemOptions,
  } from "reka-ui";
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  export const [useCommand, provideCommandContext] = createContext<{
    allItems: Ref<Map<string, string>>;
    allGroups: Ref<Map<string, Set<string>>>;
    filterState: {
      search: string;
      filtered: { count: number; items: Map<string, number>; groups: Set<string> };
    };
  }>("Command");

  export const [useCommandGroup, provideCommandGroupContext] = createContext<{
    id?: string;
  }>("CommandGroup");

  /**
   * Searchable list of commands. Compose `UiCommandInput`, `UiCommandList`, `UiCommandEmpty`,
   * `UiCommandGroup` and `UiCommandItem`.
   */
  export default {};
</script>

<script setup lang="ts">
  const props = withDefaults(
    defineProps<
      ListboxRootProps & {
        /** Extra classes for the root element, merged with the built-in styles. */
        class?: HTMLAttributes["class"];
      }
    >(),
    {
      modelValue: "",
    }
  );

  const emits = defineEmits<ListboxRootEmits>();
  const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

  const styles = tv({
    base: "bg-popover text-popover-foreground flex size-full flex-col overflow-hidden rounded-xl! p-1 has-data-[slot=command-footer]:p-0",
  });

  const allItems = ref<Map<string, string>>(new Map());
  const allGroups = ref<Map<string, Set<string>>>(new Map());

  const { contains } = useFilter({ sensitivity: "base" });
  const filterState = reactive({
    search: "",
    filtered: {
      /** The count of all visible items. */
      count: 0,
      /** Map from visible item id to its search score. */
      items: new Map() as Map<string, number>,
      /** Set of groups with at least one visible item. */
      groups: new Set() as Set<string>,
    },
  });

  function filterItems() {
    if (!filterState.search) {
      filterState.filtered.count = allItems.value.size;
      // Do nothing, each item will know to show itself because search is empty
      return;
    }

    // Reset the groups
    filterState.filtered.groups = new Set();
    let itemCount = 0;

    // Check which items should be included
    for (const [id, value] of allItems.value) {
      const score = contains(value, filterState.search);
      filterState.filtered.items.set(id, score ? 1 : 0);
      if (score) itemCount++;
    }

    // Check which groups have at least 1 item shown
    for (const [groupId, group] of allGroups.value) {
      for (const itemId of group) {
        if (filterState.filtered.items.get(itemId)! > 0) {
          filterState.filtered.groups.add(groupId);
          break;
        }
      }
    }

    filterState.filtered.count = itemCount;
  }

  watch(
    () => filterState.search,
    () => {
      filterItems();
    }
  );
  provideCommandContext({ allItems, allGroups, filterState });

  const root = useTemplateRef<{
    highlightedElement: HTMLElement | null;
    highlightItem: (value: AcceptableValue, options?: ListboxHighlightItemOptions) => void;
    highlightFirstItem: () => void;
    highlightSelected: (event?: Event, scroll?: boolean) => Promise<void>;
    getItems: (
      includeDisabledItem?: boolean
    ) => Array<{ ref: HTMLElement; value: AcceptableValue }>;
  }>("root");

  defineExpose({
    /** The highlighted option element. */
    highlightedElement: computed(() => root.value?.highlightedElement),
    /** Highlights the option with this value. */
    highlightItem: (value: AcceptableValue, options?: ListboxHighlightItemOptions) =>
      root.value?.highlightItem?.(value, options),
    /** Highlights the first option. */
    highlightFirstItem: () => root.value?.highlightFirstItem?.(),
    /** Highlights the selected option. */
    highlightSelected: (event?: Event, scroll?: boolean) =>
      root.value?.highlightSelected?.(event, scroll),
    /** The rendered options with their values, in DOM order. */
    getItems: (includeDisabledItem?: boolean) => root.value?.getItems(includeDisabledItem) ?? [],
  });

  defineSlots<{
    /** Input and list. */
    default?: (props: { modelValue: ListboxRootProps["modelValue"] }) => any;
  }>();
</script>
