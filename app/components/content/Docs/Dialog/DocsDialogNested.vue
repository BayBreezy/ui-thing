<template>
  <div class="flex justify-center">
    <UiDialog>
      <UiDialogTrigger as-child>
        <UiButton variant="outline">Open project settings</UiButton>
      </UiDialogTrigger>
      <UiDialogContent title="Project settings" description="Rename or delete this project.">
        <template #footer>
          <UiDialogFooter>
            <UiDialog>
              <UiDialogTrigger as-child>
                <UiButton variant="destructive">Delete project</UiButton>
              </UiDialogTrigger>
              <UiDialogContent
                class="sm:max-w-sm"
                title="Delete this project?"
                description="The dialog behind scales back while this one is open."
              >
                <template #footer>
                  <UiDialogFooter>
                    <UiDialogClose as-child>
                      <UiButton variant="outline">Cancel</UiButton>
                    </UiDialogClose>
                    <UiDialogClose as-child>
                      <UiButton variant="destructive">Delete</UiButton>
                    </UiDialogClose>
                  </UiDialogFooter>
                </template>
              </UiDialogContent>
            </UiDialog>
          </UiDialogFooter>
        </template>
      </UiDialogContent>
    </UiDialog>
  </div>
</template>
