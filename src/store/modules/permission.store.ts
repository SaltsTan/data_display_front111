import { type RouteRecordRaw } from "vue-router";
import { store } from "@/store";
import { getMenuList } from "@/api/system/user.api";

const modules = import.meta.glob("../../views/**/**.vue");
const Layout = () => import("@/layout/index.vue");

/**
 * 递归过滤有权限的异步(动态)路由
 * @param routes 接口返回的异步(动态)路由
 * @param type 是否为一级菜单
 * @returns 返回用户有权限的异步(动态)路由
 */
const filterAsyncRoutes = (routes: RouteRecordRaw[], type?: boolean) => {
  const asyncRoutes: RouteRecordRaw[] = [];

  routes.forEach((route) => {
    const tmpRoute = { ...route }; // ES6扩展运算符复制新对象
    if (!route.name) {
      tmpRoute.name = route.path;
    }
    if (!type) {
      tmpRoute.path = tmpRoute.path.startsWith("/") ? tmpRoute.path.slice(1) : tmpRoute.path;
    }
    if (tmpRoute.component?.toString().toLowerCase() === "layout/index") {
      tmpRoute.component = Layout;
    } else {
      const component = modules[`../../views/${tmpRoute.component}.vue`];
      if (component) {
        tmpRoute.component = component;
      } else {
        tmpRoute.component = modules["../../views/errorPage-page/404.vue"];
      }
    }

    if (tmpRoute.children) {
      tmpRoute.children = filterAsyncRoutes(tmpRoute.children, false);
    }
    asyncRoutes.push(tmpRoute);
  });

  return asyncRoutes;
};
// setup
export const usePermissionStore = defineStore("permission", () => {
  const routes = ref<RouteRecordRaw[]>([]); // 路由列表
  const authList = ref<string[]>([]);
  const isRoutesLoaded = computed(() => {
    return !!routes.value.length;
  });

  /**
   * 获取路由数据
   */
  function generateRoutes() {
    return new Promise((resolve, reject) => {
      getMenuList()
        .then(({ menu, auth }: any) => {
          menu = filterAsyncRoutes(menu, true);
          setRoutes(menu);
          setAuthList(auth.map((ele: any) => ele.action));
          resolve({ menu, auth });
        })
        .catch((err) => {
          reject(err);
        });
    });
  }
  /**
   * 设置路由对象
   * @param newRoutes
   */
  function setRoutes(newRoutes: RouteRecordRaw[]) {
    routes.value = newRoutes;
  }

  function setAuthList(list: string[]) {
    authList.value = list;
  }
  /**
   * 获取与激活的顶部菜单项相关的混合模式左侧菜单集合
   */
  const mixLeftMenus = ref<RouteRecordRaw[]>([]);
  function setMixedLayoutLeftRoutes(topMenuPath: string) {
    const matchedItem = routes.value.find((item) => item.path === topMenuPath);
    if (matchedItem && matchedItem.children) {
      mixLeftMenus.value = matchedItem.children;
    }
  }
  return {
    routes,
    isRoutesLoaded,
    mixLeftMenus,
    authList,
    setRoutes,
    setMixedLayoutLeftRoutes,
    generateRoutes,
  };
});

/**
 * 在组件外使用 Pinia store 实例 @see https://pinia.vuejs.org/core-concepts/outside-component-usage.html
 */
export function usePermissionStoreHook() {
  return usePermissionStore(store);
}
