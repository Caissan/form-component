import { createPinia } from "pinia";
import type { App } from "vue";

export const setupPinia = (app: App): void => {
  const pinia = createPinia();
  app.use(pinia);
};
