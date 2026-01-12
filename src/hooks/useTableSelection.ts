/**
 * 表格多选，返回一个多选方法，以及选择列表
 */
export default function useTableSelection(rowKey: string = "id") {
  const selectionList = ref<any>([]); // 选中的列表
  const selectIds = ref<any>([]);

  /**
   * 表格多选
   * @param val
   */
  function handleSelectionChange(val: any[]) {
    selectionList.value = val;
    selectIds.value = val.map((ele) => ele[rowKey]);
  }

  return {
    selectionList,
    selectIds,
    handleSelectionChange,
  };
}
