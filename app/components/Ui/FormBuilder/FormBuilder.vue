<template>
  <div>
    <template v-for="(field, index) in fields" :key="index">
      <template v-if="field.variant === 'Checkbox'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeCheckbox v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'Switch'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeSwitch v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'Input'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeInput v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'Divider'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiDivider v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'CurrencyInput'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeCurrencyInput v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'DateField'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeDateField v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'Textarea'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeTextarea v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'FileInput'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeFileInput :name="field.name" v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'MultiSelect'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeMultiSelect v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'Select'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeSelect v-bind="removeFields(field)">
              <template v-for="(option, optIndex) in field.options" :key="optIndex">
                <option v-bind="option">{{ option.label }}</option>
              </template>
            </UiVeeSelect>
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'RadioGroup'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeRadioGroup :name="field.name" v-bind="removeFields(field)">
              <template v-for="(option, optIndex) in field.options" :key="optIndex">
                <div class="mb-2 flex items-center gap-3">
                  <UiRadioGroupItem :id="option.value" :value="option.value" />
                  <UiLabel :for="option.value">{{ option.label }}</UiLabel>
                </div>
              </template>
            </UiVeeRadioGroup>
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'PinInput'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeePinInput v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'TagsInput'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeTagsInput v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'VueformSlider'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeVueFormSlider v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
      <template v-if="field.variant === 'NativeCheckbox'">
        <slot
          v-if="field.renderIf ? field.renderIf() : true"
          :name="field.slot ? field.slot : field.name"
          v-bind="field"
        >
          <div :class="field.wrapperClass">
            <UiVeeNativeCheckbox v-bind="removeFields(field)" />
          </div>
        </slot>
      </template>
    </template>
  </div>
</template>

<script lang="ts">
  import type { HTMLAttributes } from "vue";

  export type FormBuilder = {
    /** Description text, for the variants that show one (`NativeCheckbox`, `Divider`). */
    description?: string;
    /** Help text below the field. */
    hint?: string;
    /** Disables the field. */
    disabled?: boolean;
    /** Label of the field. */
    label?: string;
    /** Field name in the form values. */
    name: string;
    /** Placeholder text. */
    placeholder?: string;
    /** Marks the field as required. Validation comes from `rules` or the form schema. */
    required?: boolean;
    /** Native input type, for `Input`. */
    type?: string;
    /** Value of a checkbox when checked. */
    value?: any;
    /** Validation rules of this field. */
    rules?: any;
    /** Classes passed to the field component. */
    class?: HTMLAttributes["class"];
    /** Name of the slot that replaces this field. Defaults to `name`. */
    slot?: string;
    /** Classes of the element around the field, such as grid spans. */
    wrapperClass?: HTMLAttributes["class"];
    /** Return `false` to hide the field. */
    renderIf?: () => boolean;
    /**
     * Options of `Select` and `RadioGroup` (`{ label, value }`) and of the other option based
     * variants.
     */
    options?: any[];
    /** Which field component to render. */
    variant:
      | "Checkbox"
      | "Switch"
      | "NativeCheckbox"
      | "Input"
      | "Divider"
      | "CurrencyInput"
      | "DateField"
      | "FileInput"
      | "Select"
      | "Textarea"
      | "MultiSelect"
      | "PinInput"
      | "TagsInput"
      | "RadioGroup"
      | "VueformSlider";
    /** Any other key is passed to the field component as a prop. */
    [key: string]: any;
  };
  export type FormBuilderProps = {
    /** Fields to render, in order. */
    fields: FormBuilder[];
  };

  /**
   * Renders `UiVee*` fields from a `fields` array inside your `useForm()` form. Each field needs
   * `variant` and `name`.
   */
  export default {};
</script>

<script lang="ts" setup>
  defineProps<FormBuilderProps>();

  const omit = (obj: FormBuilder, keys: Array<keyof FormBuilder>) =>
    Object.fromEntries(
      Object.entries(obj).filter(([key]) => !keys.includes(key as keyof FormBuilder))
    );

  const removeFields = (field: FormBuilder) => {
    return omit(field, ["wrapperClass", "renderIf", "variant", "slot"]);
  };

  defineSlots<{
    /**
     * Replaces the field whose `slot`, or `name` when it has no `slot`, matches. Receives the field
     * definition.
     */
    [name: string]: ((props: any) => any) | undefined;
  }>();
</script>
