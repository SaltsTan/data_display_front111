import { useUserStoreHook } from "@/store";

/**
 * * 通过字典 code 获取字典类型 getDictDataList("alarm_level")
 * @param dictCode  字典类型
 */
export function getDictDataList(dictCode: string): DictItem[] {
  const userStore = useUserStoreHook();
  return toRaw(userStore.dictList[dictCode] || []);
}

/**
 * * 获取字典名称 getDictLabel('alarm_level','1')
 * @param dictCode  字典类型
 * @param dictKey  字典值
 * @param isAll 是否查询全部
 */
export function getDictLabel(dictCode: string, dictKey: string | number, isAll?: boolean = false): any {
  if (isAll) {
    const dict = getAllDictList(dictCode).find((item: DictItem) => `${item.value}` === `${dictKey}`);
    return dict ? dict.label : dictKey;
  }
  const dict = getDictDataList(dictCode).find((item: DictItem) => `${item.value}` === `${dictKey}`);
  return dict ? dict.label : dictKey;
}
/**
 * 获取所有字典列表
 */
export function getAllDictList(dictCode: string) {
  const dictList = getDictDataList(dictCode);
  const arr = [];
  dictList.forEach((item) => {
    arr.push(item);
    if (item.children?.length) {
      item.children.forEach((child) => {
        arr.push(child);
      });
    }
  });
  return arr;
}

export const getComplexLabel = computed(() => {
  return (text: string | string[] | undefined, code: string) => {
    if (!text) return "";
    if (Array.isArray(text)) {
      return text.map((t) => getDictLabel(code, t || "")).join(",");
    } else if (text?.includes(",")) {
      const arr = text.split(",");
      return arr.map((t) => getDictLabel(code, t || "")).join(",");
    }
    return getDictLabel(code, text || "");
  };
});

/**
 * 本地的字典数据
 */
export const localDictList: DictList = {
  maskList: [
    { label: "未知", value: "0" },
    { label: "未戴口罩", value: "16" },
    { label: "普通口罩", value: "15" },
  ],
  glassesList: [
    { label: "未知", value: "0" },
    { label: "没戴眼镜", value: "10" },
    { label: "普通眼镜", value: "1" },
    { label: "太阳镜", value: "14" },
  ],
  dataFrom: [
    { label: "用户授权", value: "1" },
    { label: "人员办证", value: "2" },
    { label: "线上访客授权", value: "3" },
    { label: "访客机授权", value: "4" },
  ],
  expiredList: [
    { label: "全部", value: "0" },
    { label: "过期", value: "1" },
    { label: "有效", value: "2" },
  ],
};
