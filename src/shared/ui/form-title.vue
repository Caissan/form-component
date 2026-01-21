<template>
  <div class="flex flex-col gap-1">
    <h2 class="text-2xl">{{ title }}</h2>
    <p v-if="subtitle" class="text-gray-400">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
interface FormTitles {
  title: string;
  subtitle?: string;
}

defineProps<FormTitles>();
</script>
