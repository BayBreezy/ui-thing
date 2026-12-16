<template>
  <DrawerProvider>
    <slot />
  </DrawerProvider>
</template>

<script lang="ts" setup>
  import { DrawerProvider } from "reka-ui";

  defineSlots<{
    /** App content that contains indented drawers. */
    default?: () => any;
  }>();
</script>
