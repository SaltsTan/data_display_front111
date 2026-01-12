import { store, usePermissionStore, useTagsViewStore } from "@/store";
import { getUserInfoApi, loginApi, LoginData, logoutApi, UserInfo } from "@/api/system/user.api";
import { localDictList } from "@/utils/dict";
export const useUserStore = defineStore("user", () => {
  const userInfo = useStorage<UserInfo>("userInfo", {} as UserInfo); // 用户信息
  const token = useStorage<string>("token", ""); // Token
  const dictList = useStorage<DictList>("dictList", {}); // 字典数据
  const loginStatus = computed(() => {
    return !!token.value;
  }); // 登录状态

  /**
   * 登录: 获取 token、字典、用户信息、部门
   * @param loginData
   */
  function login(loginData: LoginData) {
    return new Promise((resolve, reject) => {
      loginApi(loginData)
        .then((data) => {
          token.value = data.token;
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  /**
   * 获取用户信息和字典数据
   */
  function getUserInfo() {
    return new Promise((resolve, reject) => {
      getUserInfoApi()
        .then((data) => {
          userInfo.value = data.userInfo;
          const dict = {
            ...localDictList,
            ...data.sysAllDictItems,
          };
          dictList.value = dict;
          window.DICT_LIST = dict;
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  /**
   * 退出登录
   */
  function logout() {
    return new Promise<void>((resolve, reject) => {
      logoutApi()
        .then(async () => {
          await resetStore();
          location.reload();
          resolve();
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  /**
   * 清空缓存
   */
  async function resetStore() {
    const tagsViewStore = useTagsViewStore();
    const permissionStore = usePermissionStore();
    userInfo.value = {} as UserInfo;
    token.value = "";
    dictList.value = {};
    permissionStore.setRoutes([]);
    await tagsViewStore.delAllViews();
  }

  return {
    userInfo,
    token,
    dictList,
    loginStatus,
    getUserInfo,
    login,
    logout,
    resetStore,
  };
});

/**
 * 用于在组件外部（如在Pinia Store 中）使用 Pinia 提供的 store 实例。
 * 官方文档解释了如何在组件外部使用 Pinia Store：
 * https://pinia.vuejs.org/core-concepts/outside-component-usage.html#using-a-store-outside-of-a-component
 */
export function useUserStoreHook() {
  return useUserStore(store);
}
