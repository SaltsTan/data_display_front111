import { customRef, getCurrentInstance, onMounted } from "vue";
export function useChildTemplateRef<T = any>(refName: string) {
  let innerValue: T | null = null;
  let triggerFn: () => void = () => {};
  const instance = getCurrentInstance();
  async function refreshRef() {
    await nextTick();
    innerValue = instance?.proxy?.$refs?.[refName] as T | null;
    triggerFn();
  }
  const childRef = customRef<T | null>((track, trigger) => {
    triggerFn = trigger;
    onMounted(() => {
      if (instance?.proxy) {
        innerValue = instance.proxy.$refs[refName] as T;
        trigger();
      }
    });
    return {
      get() {
        track();
        return innerValue;
      },
      set(val: T | null) {
        innerValue = val;
        trigger();
      },
    };
  });
  return {
    childRef,
    refreshRef,
  };
}
