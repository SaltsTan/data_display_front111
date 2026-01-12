//当日人员通行统计(根据检查站)
export const currentPersonAccessData: any[] = [
  {
    name: "建设路",
    count: 20,
  },
  {
    name: "西城路",
    count: 10,
  },
  {
    name: "东城路",
    count: 5,
  },
  {
    name: "南城路",
    count: 15,
  },
  {
    name: "北城路",
    count: 25,
  },
];
// 当日人员流量统计
export const currentPersonFlowData: any[] = [
  {
    time: "09:00",
    count: 20,
  },
  {
    time: "11:00",
    count: 10,
  },
  {
    time: "12:00",
    count: 5,
  },
  {
    time: "13:00",
    count: 15,
  },
  {
    time: "15:00",
    count: 25,
  },
];
// 周人员流量统计
export const weekPersonTotalData: any[] = [
  {
    time: 1,
    count: 20,
  },
  {
    time: 2,
    count: 10,
  },
  {
    time: 4,
    count: 5,
  },
  {
    time: 5,
    count: 15,
  },
  {
    time: 6,
    count: 25,
  },
];
// 当日车辆流量统计
export const currentVehicleFlowData: any[] = [
  {
    time: "09:00",
    count: 20,
    outCount: 10,
  },
  {
    time: "11:00",
    count: 10,
    outCount: 5,
  },
  {
    time: "12:00",
    count: 5,
    outCount: 15,
  },
  {
    time: "13:00",
    count: 15,
    outCount: 25,
  },
  {
    time: "15:00",
    count: 25,
    outCount: 20,
  },
];
// 周车辆流量统计
export const weekVehicleTotalData: any[] = [
  {
    time: 1,
    count: 20,
    outCount: 10,
  },
  {
    time: 2,
    count: 10,
    outCount: 5,
  },
  {
    time: 4,
    count: 5,
    outCount: 15,
  },
  {
    time: 5,
    count: 15,
    outCount: 25,
  },
  {
    time: 6,
    count: 25,
    outCount: 20,
  },
];
// 停车统计
export const parkingTotalData: any = {
  parkAreas: ["A", "B", "C", "D"],
  list: [
    {
      name: "A",
      count: 20,
      total: 30,
    },
    {
      name: "B",
      count: 10,
      total: 30,
    },
    {
      name: "C",
      count: 5,
      total: 30,
    },
    {
      name: "D",
      count: 15,
      total: 30,
    },
  ],
};
// 告警分布 （按设备类型）
export const alarmDisperse: any[] = [
  {
    alarmType: 1,
    alarmTypeDictText: "人员布控告警",
    alarmTypeRate: 0.2,
    alarmCount: 20,
  },
  {
    alarmType: 2,
    alarmTypeDictText: "周界告警",
    alarmTypeRate: 0.1,
    alarmCount: 10,
  },
  {
    alarmType: 3,
    alarmTypeDictText: "车辆布控告警",
    alarmTypeRate: 0.1,
    alarmCount: 10,
  },
  {
    alarmType: 4,
    alarmTypeDictText: "设备离线告警",
    alarmTypeRate: 0.5,
    alarmCount: 50,
  },
  {
    alarmType: 5,
    alarmTypeDictText: "低空防御告警",
    alarmTypeRate: 0.1,
    alarmCount: 10,
  },
];
// 当天的车辆通行统计（按检查站）
export const currentVehicleAccessData: any[] = [
  {
    name: "建设路",
    count: 20,
    outCount: 10,
  },
  {
    name: "西城路",
    count: 10,
    outCount: 20,
  },
  {
    name: "东城路",
    count: 5,
    outCount: 15,
  },
  {
    name: "南城路",
    count: 15,
    outCount: 10,
  },
  {
    name: "北城路",
    count: 25,
    outCount: 5,
  },
];
// 月车辆通行统计（按天）
export const monthVehicleData: any[] = [
  {
    time: "2025-09-06",
    count: 20,
    outCount: 10,
  },
  {
    time: "2025-09-08",
    count: 10,
    outCount: 5,
  },
  {
    time: "2025-09-09",
    count: 5,
    outCount: 15,
  },
  {
    time: "2025-09-10",
    count: 15,
    outCount: 25,
  },
  {
    time: "2025-09-12",
    count: 25,
    outCount: 20,
  },
];
// 告警数量统计按月
export const monthAlarmData: any = {
  ["人员布控告警"]: {
    "2025-09-06": 20,
    "2025-09-08": 10,
    "2025-09-10": 15,
    "2025-09-12": 15,
    "2025-09-14": 25,
  },
  ["周界告警"]: {
    "2025-09-06": 10,
    "2025-09-08": 20,
    "2025-09-10": 15,
    "2025-09-12": 10,
    "2025-09-14": 5,
    "2025-09-16": 10,
  },
  ["车辆布控告警"]: {
    "2025-09-06": 10,
    "2025-09-08": 5,
    "2025-09-10": 15,
    "2025-09-12": 25,
    "2025-09-14": 20,
  },
  ["设备离线告警"]: {
    "2025-09-06": 50,
    "2025-09-08": 20,
    "2025-09-10": 15,
    "2025-09-12": 10,
    "2025-09-14": 5,
  },
  ["低空防御告警"]: {
    "2025-09-06": 10,
    "2025-09-08": 20,
    "2025-09-10": 15,
    "2025-09-12": 10,
    "2025-09-14": 5,
  },
};
// 设备故障统计数据
export const deviceFaultData: any = {
  xData: ["人脸门禁", "门控制器", "模拟感温"],
  seriesData: [
    [20, 10, 5],
    [10, 20, 15],
    [5, 15, 25],
  ],
};

// 设备设施统计
export const deviceFacilityData: any = {
  xData: ["人脸门禁", "车行道闸", "固定枪击", "液压升降柱"],
  seriesData: [20, 10, 5, 20],
};
// 设备维保统计
export const deviceMaintainData: any = {
  xData: ["例行检查", "配件更换", "故障处理", "外观保养", "其他维保类型"],
  seriesData: [
    [20, 10, 5, 6, 4],
    [10, 20, 15, 10, 5],
    [5, 15, 25, 10, 5],
    [20, 10, 5, 6, 4],
    [10, 20, 15, 10, 5],
  ],
};
// 设备趋势统计
export const deviceTrendData: any = {
  xData: ["2020", "2021", "2022", "2023", "2024", "2025"],
  seriesData: [20, 10, 5, 15, 25, 30],
};
