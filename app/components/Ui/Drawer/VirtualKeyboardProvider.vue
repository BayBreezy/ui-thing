<template>
  <DrawerVirtualKeyboardProvider>
    <slot />
  </DrawerVirtualKeyboardProvider>
</template>

<script lang="ts" setup>
  import { DrawerVirtualKeyboardProvider } from "reka-ui";

  defineSlots<{
    /** Drawer content with inputs. */
    default?: () => any;
  }>();
</script>
