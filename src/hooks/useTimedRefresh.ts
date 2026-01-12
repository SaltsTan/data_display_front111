/**
 * 定时调用 fn 方法
 * @param fn 执行回调
 * @param time 刷新时间
 * @param immediate 是否立即执行
 */
export function useTimedRefresh(fn: () => void | Promise<void>, time: number = 30, immediate: boolean = false) {
  const timer = ref();

  /**
   * 启动定时器
   */
  function startTimer() {
    handleClear();

    timer.value = setInterval(() => {
      fn();
    }, time * 1000);
  }

  /**
   * 手动刷新
   */
  function handleRefresh() {
    fn();
    startTimer();
  }

  /**
   * 清理定时器
   */
  function handleClear() {
    if (timer.value) {
      clearInterval(timer.value);
      timer.value = undefined;
    }
  }

  onMounted(() => {
    if (immediate) {
      handleRefresh(); // 立即执行并启动定时器
    }
  });

  onBeforeUnmount(handleClear);

  return {
    handleRefresh,
    handleClear,
  };
}
