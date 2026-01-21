<template>
  <div class="flex flex-col gap-6 w-1/3">
    <FormTitles
      title="Обычная форма"
      subtitle="Все поля переданы через схему"
    />
    <FormGenerator
      :formSchema="schema"
      v-model="formData"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { FormGenerator } from "~/features/form-generator";
import type { FormField, FormData } from "~/shared";
import { FormTitles } from "~/shared";
import { useSaveFormListSore } from "~/features/save-form-list";

const saveFormListSore = useSaveFormListSore();

const schema = [
  {
    name: "name",
    label: "Имя",
    type: "input",
    placeholder: "Введите имя"
  },
  {
    name: "gender",
    label: "Пол",
    type: "select",
    options: [
      { label: "Мужской", value: "male" },
      { label: "Женский", value: "female" }
    ]
  },
  {
    name: "agree",
    label: "Согласие",
    type: "checkbox"
  },
  {
    name: "desc",
    label: "Описание",
    type: "textarea",
    rows: 4
  }
] as FormField[];

const formData = reactive<FormData>({
  name: "",
  gender: "",
  agree: false,
  desc: ""
});

function handleSubmit(): void {
  console.log("Сохранено:", formData);
  saveFormListSore.add(formData);
}

function handleCancel(): void {
  console.log("Отменено");
}
</script>
