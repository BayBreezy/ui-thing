<template>
  <div class="mx-auto max-w-xs space-y-2">
    <UiCombobox v-model="value" multiple :max="2" @invalid="blocked = true">
      <UiComboboxAnchor>
        <UiComboboxInput
          placeholder="Pick up to two..."
          :display-value="(items: string[]) => items.join(', ')"
        />
        <UiComboboxTrigger>
          <Icon name="lucide:chevrons-up-down" class="text-muted-foreground size-4" />
        </UiComboboxTrigger>
      </UiComboboxAnchor>
      <UiComboboxContent>
        <UiComboboxEmpty class="p-4 text-center text-sm">No toppings found.</UiComboboxEmpty>
        <UiComboboxGroup>
          <UiComboboxItem v-for="topping in toppings" :key="topping" :value="topping">
            {{ topping }}
          </UiComboboxItem>
        </UiComboboxGroup>
      </UiComboboxContent>
    </UiCombobox>
    <p role="status" class="text-muted-foreground text-sm">
      {{ blocked ? "Remove a topping before adding another." : `${value.length} of 2 selected` }}
    </p>
  </div>
</template>

<script lang="ts" setup>
  const toppings = ["Basil", "Mushrooms", "Olives", "Peppers"];
  const value = ref<string[]>([]);
  const blocked = ref(false);

  watch(value, () => (blocked.value = false));
</script>
