<template>
  <div v-if="!list.length">Сохранённых форм нет</div>
  <div v-else>
    <div
      v-for="(formValue, formKey) in list"
      :key="`form-${formKey}`"
      class="flex gap-2"
    >
      <span
        v-for="(itemValue, itemKey) in formValue"
        :key="`item-${itemKey}`"
      >
        <b>{{ itemKey }}</b>: {{ itemValue }}
      </span>
    </div>
  </div>
  <div>
    <el-button
      v-if="list.length"
      type="danger"
      @click="saveFormListSore.clearList"
    >Удалить</el-button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useSaveFormListSore } from "../model/store";

const saveFormListSore = useSaveFormListSore();

const { list } = storeToRefs(saveFormListSore);
</script>
