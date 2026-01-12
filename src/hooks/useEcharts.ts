import { tryOnUnmounted } from "@vueuse/core";
import echarts from "@/utils/echarts";
import { EChartsOption } from "echarts";
import { throttle } from "lodash-es";

/**
 * 生成一个 echarts 图表
 * @param elRef Ref<HTMLDivElement> 图表渲染节点
 */
export default function useECharts(elRef: any = null) {
  let chartInstance: any = null; // 图表实例
  let resizeObserver: any = null;
  let removeResizeFn = () => {}; // 移除 resize 事件
  const cacheOptions = ref<EChartsOption>({}); // 图表配置

  const getOptions = computed(() => {
    return {
      backgroundColor: "transparent",
      ...cacheOptions.value,
    };
  });
  /**
   * 初始化 Echarts
   */
  function initCharts() {
    const el = unref(elRef);
    if (!el || !unref(el)) {
      return;
    }
    chartInstance = echarts.init(el);
    const debouncedResize = throttle((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width !== chartInstance.getWidth() || height !== chartInstance.getHeight()) {
        chartInstance.resize();
      }
    }, 80); // 100ms 延迟，可调整

    resizeObserver = new ResizeObserver(debouncedResize);
    resizeObserver.observe(el);
  }
  onUnmounted(() => {
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    if (chartInstance) {
      chartInstance.dispose();
      chartInstance = null;
    }
  });
  /**
   * 设置 Options
   */
  function setOptions(options: any = {}, clear: boolean = true) {
    cacheOptions.value = options;

    nextTick(() => {
      if (!chartInstance) {
        initCharts();
        if (!chartInstance) return;
      }
      resize();
      if (clear && chartInstance) {
        chartInstance.clear();
      }
      chartInstance?.setOption(unref(getOptions));
    });
  }

  /**
   * 重新设置图表大小
   */
  function resize() {
    chartInstance?.resize();
  }

  /**
   * 卸载图表
   */
  tryOnUnmounted(() => {
    if (!chartInstance) return;
    removeResizeFn();
    chartInstance.dispose();
    chartInstance = null;
  });

  /**
   * 图表实例
   * @returns {Object}
   */
  function getInstance() {
    if (!chartInstance) {
      initCharts();
    }
    return chartInstance;
  }
  return {
    getOptions,
    setOptions,
    resize,
    getInstance,
    echarts,
  };
}
