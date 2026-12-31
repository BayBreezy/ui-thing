<template>
  <div class="flex justify-center">
    <DefinedForm>
      <form class="">
        <fieldset class="grid items-start gap-4">
          <UiVeeInput name="email" label="Email" type="email" model-value="baybreezy@example.com" />
          <UiVeeInput name="username" label="Username" model-value="baybreezy" />
          <UiButton type="submit"> Save changes </UiButton>
        </fieldset>
      </form>
    </DefinedForm>

    <UiDialog v-if="isDesktop" v-model:open="isOpen">
      <UiDialogTrigger as-child>
        <UiButton variant="outline" text="Edit Profile" />
      </UiDialogTrigger>
      <UiDialogContent class="sm:max-w-[400px]">
        <UiDialogHeader>
          <UiDialogTitle>Edit profile</UiDialogTitle>
          <UiDialogDescription>
            Make changes to your profile here. Click save when you're done.
          </UiDialogDescription>
        </UiDialogHeader>
        <ReusableForm />
      </UiDialogContent>
    </UiDialog>

    <UiDrawer v-else v-model:open="isOpen">
      <UiDrawerTrigger as-child>
        <UiButton variant="outline" text="Edit Profile" />
      </UiDrawerTrigger>
      <UiDrawerVirtualKeyboardProvider>
        <UiDrawerContent viewport class="mx-2">
          <UiDrawerHeader class="text-left">
            <UiDrawerTitle>Edit profile</UiDrawerTitle>
            <UiDrawerDescription>
              Make changes to your profile here. Click save when you're done.
            </UiDrawerDescription>
          </UiDrawerHeader>
          <div class="px-4">
            <ReusableForm />
          </div>
          <UiDrawerFooter class="pt-2">
            <UiDrawerClose as-child>
              <UiButton variant="outline"> Cancel </UiButton>
            </UiDrawerClose>
          </UiDrawerFooter>
        </UiDrawerContent>
      </UiDrawerVirtualKeyboardProvider>
    </UiDrawer>
  </div>
</template>

<script lang="ts" setup>
  // Reuse `form` section
  const [DefinedForm, ReusableForm] = createReusableTemplate();
  // Match the server until mounted, then follow the screen width.
  const mounted = useMounted();
  const wide = useMediaQuery("(min-width: 768px)");
  const isDesktop = computed(() => mounted.value && wide.value);

  const isOpen = ref(false);
</script>
