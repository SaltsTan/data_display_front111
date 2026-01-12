import request from "@/utils/request";
import { SmsRecordModel, SmsRecordParams, SmsTemplateModel, SmsTemplatePageParams } from "@/api/message/type";
// 短信模板新增或编辑
export function smsAddOrUpdateApi(data: SmsTemplateModel) {
  return request({
    url: "/sms/template/addOrUpdate",
    method: "post",
    data,
  });
}
// 短信模板分页
export function smsTemplatePageApi(params: SmsTemplatePageParams): Promise<PageResult<SmsTemplateModel[]>> {
  return request({
    url: "/sms/template/page",
    method: "get",
    params,
  });
}
// 删除短信模板
export function smsTemplateDelApi(id: string) {
  return request({
    url: `/sms/template/remove/${id}`,
    method: "get",
  });
}

export function smsRecordPageApi(params: SmsRecordParams): Promise<PageResult<SmsRecordModel[]>> {
  return request({
    url: "/sms/sendRecord/page",
    method: "get",
    params,
  });
}
