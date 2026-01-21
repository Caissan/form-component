import type { App } from "vue";
import ElementPlus from "element-plus";
import ru from "element-plus/es/locale/lang/ru";
import "element-plus/dist/index.css";

export const setupElementPlus = (app: App): void => {
  app.use(ElementPlus, {
    locale: ru
  });
};
