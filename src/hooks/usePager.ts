import { Ref } from "vue";

/**
 * 自动分页使用方式
 * const taskDeviceList = ref<TaskDeviceFormModel[]>([]);
 * const { records } = usePager<TaskDeviceFormModel>(taskDeviceList, 9);
 * @param list 响应式的数据源
 * @param size 页容量
 */
export function usePager<T>(list: Ref<Array<T>>, size: number = 10) {
  const pageSize = ref<number>(size); // 页容量
  const pageNo = ref<number>(1); // 当前页码
  const total = computed(() => list.value.length); // 数据源总长度

  const records = computed(() => {
    const start = (pageNo.value - 1) * pageSize.value;
    const end = start + pageSize.value;
    return list.value.slice(start, end);
  });

  const totalPages = computed<number>(() => Math.ceil(total.value / pageSize.value)); // 总页数
  const hasPrevPage = computed<boolean>(() => pageNo.value > 1); // 是否有上一页
  const hasNextPage = computed<boolean>(() => pageNo.value < totalPages.value); // 是否有下一页

  /**
   * 上一页
   */
  function prevPage() {
    if (hasPrevPage.value) {
      pageNo.value--;
    }
  }

  /**
   * 下一页
   */

  function nextPage() {
    if (hasNextPage.value) {
      pageNo.value++;
    }
  }

  /**
   * 跳转到指定页码
   * @param page
   */
  function goToPage(page: number) {
    if (page >= 1 && page < totalPages.value) {
      pageNo.value = page;
    }
  }

  return {
    pageSize,
    pageNo,
    total,
    records,
    totalPages,
    hasNextPage,
    hasPrevPage,
    nextPage,
    prevPage,
    goToPage,
  };
}
