<template>
  <div class="flex min-h-screen">
    <div class="border-r-1 border-gray-300 w-[200px]">
      <SidebarComponent />
    </div>
    <div class="flex justify-center items-center flex-1 min-h-screen">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
import { SidebarComponent } from "~/widgets/sidebar";
</script>
