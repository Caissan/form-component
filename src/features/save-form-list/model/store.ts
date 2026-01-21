import { defineStore } from "pinia";
import type { FormData } from "~/shared";

export const useSaveFormListSore = defineStore("save-form-list", {
  state () {
    return { list: [] as FormData[] };
  },
  actions: {
    add (formData: FormData) {
      this.list.push(formData);
    },
    getList () {
      return this.list;
    },
    clearList () {
      this.list.splice(0, this.list.length);
    }
  }
});
