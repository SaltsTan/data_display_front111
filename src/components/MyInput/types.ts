/**
 * 模糊查询类型
 */
export enum QueryTypeEnum {
  QUERY_LIKE = "like", // 模糊: *xxx*
  QUERY_NE = "ne", // 非: !xxx
  QUERY_GE = "ge", // 大于等于: >=xxx
  QUERY_LE = "le", // 小于等于: <=xxx
  QUERY_EQ = "eq", // 等于
}
