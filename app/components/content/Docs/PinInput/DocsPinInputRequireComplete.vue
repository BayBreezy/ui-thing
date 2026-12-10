<template>
  <form class="mx-auto flex w-fit flex-col items-center gap-4" @submit.prevent="submit">
    <UiLabel class="flex flex-col items-start gap-3">
      <span>Verification code</span>
      <UiPinInput name="code" :input-count="4" required require-complete />
    </UiLabel>
    <UiButton type="submit">Verify</UiButton>
  </form>
</template>

<script lang="ts" setup>
  const submit = () => useSonner.success("Code submitted");
</script>
