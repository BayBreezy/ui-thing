<template>
  <div data-slot="table-container" class="relative w-full overflow-x-auto">
    <table
      data-slot="table"
      :class="styles({ class: normalizeClass(props.class) || undefined })"
      v-bind="$attrs"
    >
      <slot />
    </table>
  </div>
</template>

<script lang="ts">
  import { normalizeClass } from "vue";
  import type { HTMLAttributes } from "vue";

  /**
   * Plain HTML table. Compose `UiTableHeader`, `UiTableBody`, `UiTableRow`, `UiTableHead` and
   * `UiTableCell`. For sorting and paging use `UiTanStackTable`.
   */
  export default {};
</script>

<script lang="ts" setup>
  defineOptions({ inheritAttrs: false });
  const props = defineProps<{
    /** Extra classes for the root element, merged with the built-in styles. */
    class?: HTMLAttributes["class"];
  }>();

  const styles = tv({ base: "w-full caption-bottom text-sm" });

  defineSlots<{
    /** Caption, header, body and footer. */
    default?: () => any;
  }>();
</script>
