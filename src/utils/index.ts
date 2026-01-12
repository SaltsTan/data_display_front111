import dayjs from "dayjs";
import SM2 from "sm-crypto";
import { getDictLabel } from "@/utils/dict";
import { AlarmModel } from "@/api/alarm/type";
import { ElNotification } from "element-plus";
import { DeviceFormModel } from "@/api/device/type";
import { useEnv } from "@/hooks/useEnv";
const { VITE_DH_SSO_URL } = useEnv();

/**
 * Check if an element has a class
 * @param {HTMLElement} ele
 * @param {string} cls
 * @returns {boolean}
 */
export function hasClass(ele: HTMLElement, cls: string) {
  return !!ele.className.match(new RegExp("(\\s|^)" + cls + "(\\s|$)"));
}

/**
 * Add class to element
 * @param {HTMLElement} ele
 * @param {string} cls
 */
export function addClass(ele: HTMLElement, cls: string) {
  if (!hasClass(ele, cls)) ele.className += " " + cls;
}

/**
 * Remove class from element
 * @param {HTMLElement} ele
 * @param {string} cls
 */
export function removeClass(ele: HTMLElement, cls: string) {
  if (hasClass(ele, cls)) {
    const reg = new RegExp("(\\s|^)" + cls + "(\\s|$)");
    ele.className = ele.className.replace(reg, " ");
  }
}

/**
 * 判断是否是外部链接
 *
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path: string) {
  return /^(https?:|http?:|mailto:|tel:)/.test(path);
}

/**
 *
 * @param obj
 * @param key
 */
export function hasOwn(obj: any, key: string) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

/**
 * 深度克隆
 * @param obj
 * @returns {RegExp|null|Date|*}
 */
export function deepClone(obj: any): any {
  if (obj === null) return null;
  if (typeof obj !== "object") return obj;
  if (obj.constructor === Date) return new Date(obj);
  if (obj.constructor === RegExp) return new RegExp(obj);
  const newObj = new obj.constructor(); // 保持继承链
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      // 不遍历其原型链上的属性
      const val = obj[key];
      newObj[key] = typeof val === "object" ? deepClone(val) : val; // 使用arguments.callee解除与函数名的耦合
    }
  }
  return newObj;
}

export const alarmStatusTxt = (status: number) => {
  if (status == 1) {
    return "未处理";
  } else if (status == 2) {
    return "处理中";
  } else {
    return "已处理";
  }
};

export function getAlarmCover(alarmLevel: string, is_origin: boolean = false) {
  if (!alarmLevel) {
    alarmLevel = "2";
  }
  if (is_origin) {
    return new URL(`../assets/images/alarm_prompt_icon/${alarmLevel}_origin.png`, import.meta.url).href;
  }
  return new URL(`../assets/images/alarm_prompt_icon/${alarmLevel}.png`, import.meta.url).href;
}

export function getAlarmIcon(alarmType: string, level2: boolean = false) {
  switch (alarmType) {
    case "001001":
      return level2 ? "alarm_she_bei_2" : "alarm_she_bei"; // 设备故障告警
    case "001002":
      return level2 ? "alarm_device_canshu_2" : "alarm_device_canshu"; // 设备参数异常告警
    case "001003":
      return level2 ? "alarm_device_online_2" : "alarm_device_online"; // 设备离线告警
    case "002001":
      return level2 ? "alarm_person_2" : "alarm_person"; // 人员布控告警
    case "002002":
      return level2 ? "alarm_che_liang_2" : "alarm_che_liang"; // 车辆布控告警
    case "002003":
    case "002004":
      return level2 ? "alarm_zhou_jie_2" : "alarm_zhou_jie"; // 周界布控和电子围栏告警共用
    case "002005":
    case "002006":
      return level2 ? "alarm_shui_yu_2" : "alarm_shui_yu"; // 水域布控告警和护坡告警共用
    case "002009":
      return level2 ? "alarm_kong_yu_2" : "alarm_kong_yu"; // 低空防御告警
    case "005001":
      return level2 ? "vehicle_alarm_three_2" : "vehicle_alarm_three"; // 车辆违停告警
    case "005002":
      return level2 ? "vehicle_alarm_one_2" : "vehicle_alarm_one"; // 停车超时告警
    case "005003":
      return level2 ? "vehicle_alarm_two_2" : "vehicle_alarm_two"; // 车辆超速告警
    case "003":
      return level2 ? "alarm_xun_luo_2" : "alarm_xun_luo"; // 巡逻告警
    case "003002":
      return level2 ? "alarm_yujing_2" : "alarm_yujing"; // 预警告警
    case "003001":
      return level2 ? "alarm_fire_2" : "alarm_fire"; // 火警告警
    case "003003":
      return level2 ? "alarm_more_2" : "alarm_more"; // 消防故障设备告警
    case "099":
      return level2 ? "alarm_more_2" : "alarm_more"; // 其他告警
  }
}
export function getDeviceIcon(item: DeviceFormModel) {
  const isOnline = item.online + "" === "1";
  let code = item.deviceCategoryCode;
  if (item.facilityOrDevice === "1" || item.facilityOrDevice === "2") {
    if (!code) {
      code = "common";
    }
    if (isOnline) {
      return new URL(`../assets/images/device_icon/online/${code}.png`, import.meta.url).href;
    }
    return new URL(`../assets/images/device_icon/offline/${code}.png`, import.meta.url).href;
  }
}

export function getRandomColorByRGB(a: number) {
  const r = Math.floor(Math.random() * 256); // 0-255之间的随机数
  const g = Math.floor(Math.random() * 256); // 0-255之间的随机数
  const b = Math.floor(Math.random() * 256); // 0-255之间的随机数
  return "rgb(" + r + "," + g + "," + b + "," + (a || 1) + ")";
}

export function getCurrSysColor(a: number) {
  const colorsGroup = [`rgb(255, 225, 27, ${a})`, `rgb(22,254,5, ${a})`, `rgb(5,254,246,${a})`, `rgb(255,165,0,${a})`, `rgb(84, 112, 198,${a})`];
  const len = colorsGroup.length;
  const random = Math.floor((Math.random() * 999966) % len);
  return colorsGroup[random];
}

// #ffffff格式转rgba格式的
export function hexToRgba(hex: string, alpha: number = 1) {
  hex = hex.replace("#", "");
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function colorRGB2Hex(color: string) {
  let rgb = color.split(",");
  let r = parseInt(rgb[0].split("(")[1]);
  let g = parseInt(rgb[1]);
  let b = parseInt(rgb[2].split(")")[0]);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

export function isDubbleArr(arr: any[]) {
  return arr?.every((item: any) => Array.isArray(item));
}

/**
 * 返回告警级别提示音 1提示、2普通、3重要、4严重
 * @param alarmLevel {String} 告警类型
 */
export function getAlarmPlay(alarmLevel: string) {
  return new URL(`../assets/mp3/${alarmLevel}.mp3`, import.meta.url).href;
}

export function audioPlay(data: any) {
  const audioPath = getAlarmPlay(data.alarmLevel + "");
  if (audioPath) {
    const audio = new Audio(audioPath);
    audio.play();
  }
}

export function getNotificationAlarmHtml(alarm: any) {
  return `<div class=“alarm-item”>
    <div class="alarm-info-detail">
      <span style="color:var(--el-color-white)">【${alarm.alarmType_dictText}】${alarm.alarmContent}</span>
    </div>
    <div class="alarm-info-detail alarm-gray my-1">
      <span>时间：${dayjs(alarm.alarmTime).format("YYYY-MM-DD HH:mm:ss")}</span
      ></span>
    </div>
    <div class="alarm-info-detail alarm-gray">
      位置：${alarm.device && alarm.device.location}
      ${alarm.alarmTypePrefix === "001" && alarm.device ? alarm.device.name : ""}
    </div>
  </div>`;
}

export function shoeNotification(data: any, alarmListData: AlarmModel[], cb: (alarm: AlarmModel) => {}) {
  audioPlay(data);
  ElNotification({
    title: getDictLabel("alarm_level", data.alarmLevel) + "告警",
    showClose: true,
    dangerouslyUseHTMLString: true,
    message: getNotificationAlarmHtml(data),
    onClick: () => {
      const alarm = alarmListData?.find((ele: any) => ele.id === data?.id);
      if (alarm) {
        cb(alarm);
      }
    },
    type: "",
    duration: 5000,
  });
}

/**
 *身份证格式验证
 */
export function validCerNo(idNo: string) {
  const regExp = new RegExp(/^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/);
  return regExp.test(idNo);
}

/**
 * 身份证有效性验证
 */
export function validCardNoUseful(idCard: string) {
  if (idCard.length !== 18) {
    return false;
  }

  // 身份证加权因子
  const idCardWi = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
  // 校验码对应值
  const idCardY = ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"];

  // 计算前17位加权和
  let idCardWiSum = 0;
  for (let i = 0; i < 17; i++) {
    const digit = Number(idCard.charAt(i));
    // 检查是否为有效数字
    if (isNaN(digit)) {
      return false;
    }
    idCardWiSum += digit * idCardWi[i];
  }

  // 计算校验码
  const idCardMod = idCardWiSum % 11;
  const idCardLast = idCard.charAt(17).toUpperCase(); // 转换为大写以便比较

  // 验证最后一位校验码是否正确
  return idCardLast === idCardY[idCardMod];
}

/**
 * 手机号验证
 */
export function validPhone(phone) {
  const regExp = new RegExp(/^1[3-9]\d{9}$/);
  return regExp.test(phone);
}

/**
 * 车牌校验(含新能源)
 */
export function validCarNum(carNum: string) {
  const regExp = new RegExp(
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[a-zA-Z0-9]{1}[A-Z0-9]{4}[ABCDEFGHJKLNMxPQRSTUVWXYZ 0-9挂学警港澳]{1}$/
  );
  const regExp1 = new RegExp(/^([京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}[0-9A-Z]{5,6})$/);
  return regExp.test(carNum) || regExp1.test(carNum);
}
export function encryptToken(data: string) {
  const { VITE_PUB_KEY } = import.meta.env;
  return SM2.sm2.doEncrypt(data, VITE_PUB_KEY, 1);
}

export function decryptToken(data: string) {
  const { VITE_PREV_KEY } = import.meta.env;
  SM2.sm2.doDecrypt(data, VITE_PREV_KEY, 1);
}

/**
 * 返回大华完整图片地址
 * @param path
 */
export function imgFullPath(path: string): string {
  return VITE_DH_SSO_URL + path;
}
export function getSystemColor(index: number) {
  const colors = ["#f10000", "#ff9000", "#fff000", "#a577d8", "#2cad05", "#464ba7"];
  const len = colors.length;
  const mod = Math.floor(index % len);
  return colors[mod];
}
