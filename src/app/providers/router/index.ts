import type { App } from "vue";
import type { RouteRecordRaw } from "vue-router";
import {
  createRouter,
  createWebHistory
} from "vue-router";

type TRoutes = Record<string, RouteRecordRaw[]>;

// Получаем все маршруты из страниц
const pageRoutes = import.meta.glob<TRoutes>("~/pages/**/config/routes.ts", { eager: true });
const children = Object.values(pageRoutes).flatMap((route) => Object.values(route)[0]).filter((c): c is RouteRecordRaw => Boolean(c));

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: { name: "about" },
    children
  }
];

export const setupRouter = (app: App): void => {
  const router = createRouter({
    history: createWebHistory(),
    routes
  });

  app.use(router);
};
