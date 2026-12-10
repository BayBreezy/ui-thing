<template>
  <div class="flex flex-col items-center gap-4">
    <UiScrollArea class="h-72 w-full max-w-xs rounded-md border">
      <UiScrollAreaVirtualizer
        ref="list"
        v-slot="{ option, virtualItem }"
        :options="items"
        :estimate-size="36"
        role="list"
      >
        <div
          role="listitem"
          :aria-setsize="items.length"
          :aria-posinset="virtualItem.index + 1"
          class="flex h-9 items-center border-b px-4 text-sm"
        >
          {{ option }}
        </div>
      </UiScrollAreaVirtualizer>
    </UiScrollArea>
    <UiButton variant="outline" size="sm" @click="jump">Scroll to row 5,000</UiButton>
  </div>
</template>

<script lang="ts" setup>
  const items = Array.from({ length: 10000 }, (_, i) => `Row ${i + 1}`);
  const list = useTemplateRef("list");

  const jump = () => list.value?.virtualizer?.scrollToIndex(4999, { align: "start" });
</script>
