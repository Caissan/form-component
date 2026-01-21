import { createApp } from "vue";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import App from "~/app/ui/App.vue";
import { setupRouter } from "~/app/providers/router";
import { setupElementPlus } from "~/app/providers/element-plus";
import { setupPinia } from "~/app/providers/pinia";
import "~/app/assets/styles/main.scss";

const app = createApp(App);
setupElementPlus(app);
setupPinia(app);
setupRouter(app);
app.mount("#app");
dayjs.locale("ru");
