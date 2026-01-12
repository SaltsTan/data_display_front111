import request from "@/utils/request";
import { ClockinModel, LineFormModel, LineQueryParams, RecordPageParams } from "@/api/personpatrol/type";
// 修改巡更路线
export function updateLine(data: LineFormModel) {
  return request({
    url: "/gtLine",
    method: "put",
    data,
  });
}

export function delLine(data: any) {
  return request({
    url: "/gtLine",
    method: "delete",
    data,
  });
}

export function getLineList(data?: LineQueryParams): Promise<LineFormModel[]> {
  return request({
    url: "/gtLine/list",
    method: "post",
    data,
  });
}

export function syncLine() {
  return request({
    url: "/gtLine/syncLine",
    method: "get",
  });
}

export function syncPoint() {
  return request({
    url: "/gtLine/syncPoint",
    method: "get",
  });
}

export function getRecordPage(data: RecordPageParams): Promise<PageResult<ClockinModel[]>> {
  return request({
    url: "/gtRecord/page",
    method: "post",
    data,
  });
}

export function getCountNum() {
  return request({
    url: "/gtRecord/count",
    method: "get",
  });
}
