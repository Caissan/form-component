<template>
  <div class="flex flex-col gap-6 w-1/3">
    <FormTitles
      title="Кастомная форма"
      subtitle="Первые два поля реализованы через слоты и имеют иконку"
    />
    <FormGenerator
      :formSchema="schema"
      v-model="formData"
      @submit="handleSubmit"
      @cancel="handleCancel"
    >
      <template #field-login="{field}" >
        <el-form-item :label="field.label">
          <el-input
            v-model="formData[field.name]"
            :prefix-icon="field.icon"
          />
        </el-form-item>
      </template>
      <template #field-password="{field}" >
        <el-form-item :label="field.label">
          <el-input
            v-model="formData[field.name]"
            :prefix-icon="field.icon"
          />
        </el-form-item>
      </template>
    </FormGenerator>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { FormGenerator } from "~/features/form-generator";
import type { FormField, FormData } from "~/shared";
import { FormTitles } from "~/shared";
import { User, Key } from "@element-plus/icons-vue";
import { useSaveFormListSore } from "~/features/save-form-list";

const saveFormListSore = useSaveFormListSore();

const schema = [
  {
    name: "login",
    label: "Логин",
    icon: User
  },
  {
    name: "password",
    label: "Пароль",
    icon: Key
  },
  {
    name: "name",
    label: "Имя",
    type: "input"
  },
  {
    name: "gender",
    label: "Пол",
    type: "select",
    options: [
      { label: "Мужской", value: "male" },
      { label: "Женский", value: "female" }
    ]
  }
] as FormField[];

const formData = reactive<FormData>({
  login: "",
  password: "",
  name: "",
  gender: ""
});

function handleSubmit(_data: Record<string, unknown>): void {
  console.log("Сохранено:", formData);
  saveFormListSore.add(formData);
}

function handleCancel(): void {
  console.log("Отменено");
}
</script>
