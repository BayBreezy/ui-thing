<template>
  <UiCheckboxGroup
    v-model="selected"
    :all-values="fruits"
    orientation="vertical"
    class="mx-auto w-fit space-y-2"
  >
    <div class="flex items-center gap-2">
      <UiCheckbox :id="`${id}-all`" parent />
      <UiLabel :for="`${id}-all`">All fruits</UiLabel>
    </div>
    <div v-for="fruit in fruits" :key="fruit" class="flex items-center gap-2 pl-6">
      <UiCheckbox :id="`${id}-${fruit}`" :value="fruit" />
      <UiLabel :for="`${id}-${fruit}`">{{ fruit }}</UiLabel>
    </div>
  </UiCheckboxGroup>
</template>

<script setup lang="ts">
  const id = useId();
  const fruits = ["Apple", "Banana", "Orange"];
  const selected = ref<string[]>(["Banana"]);
</script>
