<template>
  <div class="flex flex-col w-full">
    <div
      v-for="item in menuItems"
      :key="item.name"
      class="flex items-center gap-2 cursor-pointer select-none text-gray-700 hover:bg-gray-100 px-4 py-1"
      :class="{ 'bg-blue-100': isActive(item.name) }"
      @click="handleClick(item.name)"
    >
      <span>{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const menuItems = [
  {
    label: "О тесте",
    name: "main"
  },
  {
    label: "Обычная форма",
    name: "example1"
  },
  {
    label: "Кастомная форма",
    name: "example2"
  },
  {
    label: "Сохранённые формы",
    name: "save"
  }
];

const isActive = (name: string): boolean => {
  return router.currentRoute.value.name === name;
};

const handleClick = (name: string): void => {
  router.push({ name });
};
</script>
