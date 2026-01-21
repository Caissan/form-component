<template>
  <el-form
    :model="model"
    @submit.prevent="onSubmit"
    label-position="right"
    label-width="20px"
  >
    <div
      v-for="field in formSchema"
      :key="field.name"
    >
      <slot
        :name="`field-${field.name}`"
        :field="field"
        :model="model"
      >
        <template v-if="field.type === 'input'">
          <el-form-item :label="field.label">
            <el-input v-model="model[field.name]" />
          </el-form-item>
        </template>

        <template v-else-if="field.type === 'select'">
          <el-form-item :label="field.label">
            <el-select v-model="model[field.name]">
              <el-option
                v-for="item in field.options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </template>

        <template v-else-if="field.type === 'checkbox'">
          <el-form-item :label="field.label">
            <el-checkbox v-model="model[field.name]" />
          </el-form-item>
        </template>

        <template v-else-if="field.type === 'textarea'">
          <el-form-item :label="field.label">
            <el-input
              v-model="model[field.name]"
              type="textarea"
            />
          </el-form-item>
        </template>
      </slot>
    </div>

    <div>
      <slot
        name="actions"
        :onSubmit="onSubmit"
        :onCancel="onCancel"
      >
        <el-form-item>
          <el-button
            type="primary"
            @click="onSubmit"
          >Сохранить</el-button>
          <el-button @click="onCancel">Отменить</el-button>
        </el-form-item>
      </slot>
    </div>
  </el-form>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type {
  FormProps,
  FormEmits
} from "~/shared";

const props = defineProps<FormProps>();
const emit = defineEmits<FormEmits>();

const model = computed({
  get: (): Record<string, unknown> => props.modelValue,
  set: (value: Record<string, unknown>): void => emit("update:modelValue", value)
});

function onSubmit() {
  emit("submit", { ...model });
}

function onCancel() {
  emit("cancel");
}
</script>
