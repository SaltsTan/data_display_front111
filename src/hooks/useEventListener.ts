import { useThrottleFn, useDebounceFn } from "@vueuse/core";

/**
 * 给 el 注册一个事件监听器
 * @param el 事件绑定对象
 * @param name  事件类型
 * @param listener  事件函数
 * @param options  {capture: Boolean,once: Boolean,passive: Boolean,signal: AbortSignal}
 * @param autoRemove  是否自动移除监听
 * @param isDebounce  是否添加防抖
 * @param wait {Number} 间隔时间
 * @returns {{removeEvent: (function())}}
 */
export default function useEventListener({ el = window, name = "", listener = () => {}, options = {}, autoRemove = true, isDebounce = true, wait = 80 }) {
  let remove = () => {};
  const isAddRef = ref(false);

  if (el) {
    const element = ref(el);

    const handler = isDebounce ? useDebounceFn(listener, wait) : useThrottleFn(listener, wait);

    const realHandler = wait ? handler : listener;
    const removeEventListener = (e: any) => {
      isAddRef.value = true;
      e.removeEventListener(name, realHandler, options);
    };
    const addEventListener = (e: any) => e.addEventListener(name, realHandler, options);

    const removeWatch = watch(
      element,
      (v, _ov, cleanUp) => {
        if (v) {
          if (!unref(isAddRef)) {
            addEventListener(v);
          }
          cleanUp(() => {
            if (autoRemove) {
              removeEventListener(v);
            }
          });
        }
      },
      { immediate: true }
    );

    remove = () => {
      removeEventListener(element.value);
      removeWatch();
    };
  }
  return { removeEvent: remove };
}
