import { getCurrentInstance } from "vue";
// 模拟 defineProps
export function useDefineProps<T extends Record<string, any>>(): T {
  const instance = getCurrentInstance();
  if (!instance) {
    throw new Error("useDefineProps must be called inside setup()");
  }
  return instance.props as T;
}

// 模拟 defineEmits
export function useDefineEmits<T extends (...args: any[]) => any>(): T {
  const instance = getCurrentInstance();
  if (!instance) {
    throw new Error("useDefineEmits must be called inside setup()");
  }
  return instance.emit as T;
}
