import type { App } from "vue";
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

export const Layout = () => import("@/layout/index.vue");

// 静态路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: "/redirect",
    component: Layout,
    meta: { hidden: true },
    children: [
      {
        path: "/redirect/:path(.*)",
        component: () => import("@/views/errorPage/redirect.vue"),
      },
    ],
  },

  {
    path: "/login",
    component: () => import("@/views/login/components/LoginLayout.vue"),
    children: [
      {
        path: "",
        name: "login",
        component: () => import("@/views/login/index.vue"),
        meta: { title: "登录", hidden: true },
      },
    ],
  },

  {
    path: "/",
    name: "/",
    component: Layout,
    // redirect: "/login",
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        component: () => import("@/views/dashboard/index.vue"),
        name: "Dashboard",
        meta: {
          title: "首页",
          icon: "homepage",
          affix: true,
          keepAlive: true,
        },
      },
      {
        path: "account",
        name: "Account",
        component: () => import("@/views/account/index.vue"),
        meta: { title: "个人中心", icon: "user", hidden: true },
      },
      {
        path: "401",
        component: () => import("@/views/errorPage/401.vue"),
        meta: { hidden: true },
      },
      {
        path: "404",
        component: () => import("@/views/errorPage/404.vue"),
        meta: { hidden: true },
      },
    ],
  },
];

/**
 * 创建路由
 */
const router = createRouter({
  history: createWebHistory(),
  // history: createWebHashHistory(),
  routes: constantRoutes,
  // 刷新时，滚动条位置还原
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

// 全局注册 router
export function setupRouter(app: App<Element>) {
  app.use(router);
}

export default router;
