<template>
  <ClientOnly>
    <QuillEditor
      v-if="modules"
      toolbar="full"
      :modules
      theme="snow"
      placeholder="Write something..."
    />
  </ClientOnly>
</template>

<script lang="ts" setup>
  import { QuillEditor } from "@vueup/vue-quill";

  type SingleModule = {
    name: string;
    module: any;
    options?: any;
  };
  type ModuleObject = SingleModule | SingleModule[];

  const modules = ref<ModuleObject | null>(null);

  onMounted(async () => {
    // The package is CommonJS, so the class can sit one `default` further down.
    const exports: any = (await import("quill-blot-formatter")).default;
    const BlotFormatter = exports.default ?? exports;
    modules.value = {
      name: "blotFormatter",
      module: BlotFormatter,
      options: {/* options */},
    };
  });
</script>
