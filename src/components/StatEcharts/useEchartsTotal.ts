import dayjs from "dayjs";
// 更新图表数据
export function updateEchartsTotalData(props: any, emits: any, getData: (val?: any) => void) {
  const dateFilterDialog = ref(false);
  const dateVal = ref("");
  // 修改图表标题
  function changeTitle(val?: string, type?: string) {
    const title = props.title;
    console.log("type", type);
    let basicTitle = title;
    const daysTitles = title.split("日");
    const weekTitles = title.split("周");
    const monthsTitles = title.split("月");
    const yearsTitles = title.split("年");
    if (daysTitles.length > 1) {
      basicTitle = daysTitles.pop();
    } else if (weekTitles.length > 1) {
      basicTitle = weekTitles.pop();
    } else if (monthsTitles.length > 1) {
      basicTitle = monthsTitles.pop();
    } else if (yearsTitles.length > 1) {
      basicTitle = yearsTitles.pop();
    }
    let currVal = "";
    if (type === "week") {
      currVal = val ? dayjs(val).format("YYYY年第w周") : dayjs().format("YYYY年第w周");
    } else if (val?.length === 10 || val?.length === 19) {
      //日
      currVal = val ? dayjs(val).format("YYYY年MM月DD日") : dayjs().format("YYYY年MM月DD日");
    } else if (val?.length === 7) {
      //月
      currVal = val ? dayjs(val).format("YYYY年MM月") : dayjs().format("YYYY年MM月");
    } else if (val?.length === 4) {
      //年
      currVal = val ? val + "年" : dayjs().format("YYYY年");
    }
    emits("update:title", currVal + basicTitle);
  }
  function handleConfirm(val: string) {
    dateVal.value = val;
    getData(val);
  }
  function getStartAndEndTime(val?: string) {
    if (val?.length === 10 || val?.length === 19) {
      return {
        startTime: val ? dayjs(val).format("YYYY-MM-DD 00:00:00") : dayjs().format("YYYY-MM-DD 00:00:00"),
        endTime: val ? dayjs(val).format("YYYY-MM-DD 23:59:59") : dayjs().format("YYYY-MM-DD 23:59:59"),
      };
    } else if (val?.length === 7) {
      //月
      return {
        startTime: val ? dayjs(val).startOf("month").format("YYYY-MM-DD 00:00:00") : dayjs().startOf("month").format("YYYY-MM-DD 00:00:00"),
        endTime: val ? dayjs(val).endOf("month").format("YYYY-MM-DD 23:59:59") : dayjs().endOf("month").format("YYYY-MM-DD 23:59:59"),
      };
    } else if (val?.length === 4) {
      //年
      return {
        startTime: val ? `${val}-01-01 00:00:00` : dayjs().startOf("year").format("YYYY-MM-DD 00:00:00"),
        endTime: val ? `${val}-12-31 23:59:59` : dayjs().endOf("year").format("YYYY-MM-DD 23:59:59"),
      };
    }
    return {
      startTime: dayjs().format("YYYY-MM-DD 00:00:00"),
      endTime: dayjs().format("YYYY-MM-DD 23:59:59"),
    };
  }
  return {
    handleConfirm,
    changeTitle,
    dateFilterDialog,
    dateVal,
    getStartAndEndTime,
  };
}
