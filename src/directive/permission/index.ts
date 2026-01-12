import type { Directive, DirectiveBinding } from "vue";

import { useUserStore, usePermissionStoreHook } from "@/store";

/**
 * 按钮权限
 */
export const hasPerm: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    // 「超级管理员」拥有所有的按钮权限
    const { authList } = usePermissionStoreHook();
    const { value } = binding;
    let result = false;
    if (authList.length && value) {
      if (Array.isArray(value)) {
        result = value.every((ele) => authList.includes(ele));
      } else {
        result = authList.includes(value);
      }
    }
    if (!result) {
      el.parentNode?.removeChild(el);
    }
    return result;
  },
};

/**
 * 角色权限指令
 */
export const hasRole: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const requiredRoles = binding.value;

    // 校验传入的角色值是否合法
    if (!requiredRoles || (typeof requiredRoles !== "string" && !Array.isArray(requiredRoles))) {
      throw new Error("需要提供角色标识！例如：v-has-role=\"'ADMIN'\" 或 v-has-role=\"['ADMIN', 'TEST']\"");
    }

    const { roles } = useUserStore().userInfo;

    // 检查是否有对应角色权限
    const hasAuth = Array.isArray(requiredRoles) ? requiredRoles.some((role) => roles.includes(role)) : roles.includes(requiredRoles);

    // 如果没有权限，移除元素
    if (!hasAuth && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  },
};
export const ifHasPerm = (value: any) => {
  const { authList } = usePermissionStoreHook();
  let result = false;
  if (authList.length && value) {
    if (Array.isArray(value)) {
      result = value.every((ele) => authList.includes(ele));
    } else {
      result = authList.includes(value);
    }
  }
  return result;
};
