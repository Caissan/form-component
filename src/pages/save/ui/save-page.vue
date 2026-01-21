<template>
  <div class="flex flex-col gap-6 w-1/3">
    <h2 class="text-2xl"></h2>
    <FormTitles
      title="Сохранённые формы"
      subtitle="Здесь будет список данных сохранённых форм"
    />
    <SaveFormList />
  </div>
</template>

<script setup lang="ts">
import { SaveFormList } from "~/features/save-form-list";
import { FormTitles } from "~/shared";
</script>
