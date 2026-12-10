<template>
  <div class="mx-auto flex w-full max-w-sm flex-col items-center gap-4">
    <UiStepper v-model="step" :announce="announce" class="w-full">
      <UiStepperItem
        v-for="item in steps"
        :key="item"
        :step="item"
        :class="item !== steps.length ? 'flex-1' : ''"
      >
        <UiStepperTrigger :aria-label="`Étape ${item}`">
          <UiStepperIndicator>{{ item }}</UiStepperIndicator>
        </UiStepperTrigger>
        <UiStepperSeparator v-if="item < steps.length" />
      </UiStepperItem>
    </UiStepper>
    <p class="text-muted-foreground text-sm">Screen readers hear "{{ announce(step, 3) }}"</p>
  </div>
</template>

<script lang="ts" setup>
  const steps = [1, 2, 3];
  const step = ref(1);
  const announce = (current: number, total: number) => `Étape ${current} sur ${total}`;
</script>
