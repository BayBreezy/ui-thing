import { defineNuxtModule, extendViteConfig } from "@nuxt/kit";

export default defineNuxtModule({
  meta: {
    name: "ui-thing:optimize-deps",
  },
  setup() {
    extendViteConfig((config) => {
      config.optimizeDeps = config.optimizeDeps || {};
      config.optimizeDeps.include = [
        ...(config.optimizeDeps.include || []),
        "colord",
        "vuedraggable", // CJS
        "@internationalized/date",
        "embla-carousel-autoplay",
        "embla-carousel-vue",
        "qr-code-styling",
        "@vueform/slider",
        "dayjs",
        "yup",
        "@vueup/vue-quill",
        "quill-blot-formatter",
        "date-fns",
        "vee-validate",
        "@vee-validate/yup",
        "zod",
        "v-calendar",
        "lodash-es",
        "vaul-vue",
        "tailwind-merge",
        "tailwind-variants",
        "vue-tippy",
        "motion-v",
        "@tanstack/vue-table",
        "vue-sonner",
        "reka-ui",
        "@faker-js/faker",
        "mermaid",
        "@baybreezy/file-extension-icon",
        "@iconify/utils",
        "maska/vue",
        "@vueuse/integrations/useFuse",
        "vue-currency-input",
        "datatables.net",
        "datatables.net-buttons-dt",
        "datatables.net-colreorder-dt",
        "datatables.net-fixedcolumns-dt",
        "datatables.net-fixedheader-dt",
        "datatables.net-responsive-dt",
        "datatables.net-rowgroup-dt",
        "datatables.net-rowreorder-dt",
        "datatables.net-searchbuilder-dt",
        "datatables.net-select-dt",
        "datatables.net-vue3",
        "jszip", // CJS
        "pdfmake/build/pdfmake.min.js", // CJS, lazy loaded by the Datatable PDF button
        "pdfmake/build/vfs_fonts.js", // CJS
        "vue3-apexcharts",
      ];
    });
  },
});
