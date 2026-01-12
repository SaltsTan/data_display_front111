import type { NavigationGuardNext, RouteLocationNormalized, RouteLocationNormalizedGeneric, RouteRecordRaw } from "vue-router";
import NProgress from "@/utils/nprogress";
import router from "@/router";
import { usePermissionStore, useUserStoreHook } from "@/store";
import { connectWebSocket } from "@/hooks/useWebSocket";

export function setupPermission() {
  // 白名单路由
  const whiteList = ["/login",'/dashboard'];

  router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalizedGeneric, next: NavigationGuardNext) => {
    NProgress.start();
    const userStore = useUserStoreHook();

    if (userStore.loginStatus) {
      if (to.path === "/login") {
        // 已登录，访问登录页，跳转到首页
        next({ path: "/" });
      } else {
        const permissionStore = usePermissionStore();
        // 判断路由是否加载完成
        if (permissionStore.isRoutesLoaded) {
          if (to.matched.length === 0) {
            // 路由未匹配，跳转到404
            next("/404");
          } else {
            // 动态设置页面标题
            const title = (to.params.title as string) || (to.query.title as string);
            if (title) {
              to.meta.title = title;
            }
            next();
          }
        } else {
          try {
            // TODO 在这里连接 WebSocket、获取菜单、字典、权限、角色 等信息，如果接口请求错误，则清除token，回到登录页
            await userStore.getUserInfo();
            connectWebSocket();
            const { menu }: any = await permissionStore.generateRoutes();
            menu.forEach((route: RouteRecordRaw) => router.addRoute(route));

            next({ ...to, replace: true });
          } catch (error) {
            console.error(error);
            next({ path: "/" });
            // 路由加载失败，重置 token 并重定向到登录页
            // await userStore.logout();
            // redirectToLogin(to, next);
            // NProgress.done();
          }
        }
      }
    } else {
      // 未登录，判断是否在白名单中
      if (whiteList.includes(to.path)) {
        next();
      } else {
        // 不在白名单，重定向到登录页
        redirectToLogin(to, next);
        NProgress.done();
      }
    }
  });

  // 后置守卫，保证每次路由跳转结束时关闭进度条
  router.afterEach(() => {
    NProgress.done();
  });
}

/**
 * 重定向到登录页
 * @param to
 * @param next
 */
function redirectToLogin(to: RouteLocationNormalized, next: NavigationGuardNext) {
  const params = new URLSearchParams(to.query as Record<string, string>);
  const queryString = params.toString();
  const redirect = queryString ? `${to.path}?${queryString}` : to.path;
  next(`/login?redirect=${encodeURIComponent(redirect)}`);
}
