import { imgFullPath } from "@/utils";
import { getDictLabel } from "@/utils/dict";
import { alarmDetailApi } from "@/api/alarm";
import { AlarmModel } from "@/api/alarm/type";

export interface DefenceAlarmViewModel {
  mask: string;
  gender: string;
  age: number;
  glass: string;
  controlPic: string;
  facePic: string;
  similarity: string;
  groupName: string;
  name: string;
  cardId: string;
  alarmId: string;
}
export interface VehicleDefenceAlarmViewModel {
  carType: string;
  carNum: string;
  carTypeLabel: string;
  alarmId?: string;
}
/**
 * 告警详情hook
 */
export function useAlarmHook() {
  const defenseInfo = ref<DefenceAlarmViewModel>({} as DefenceAlarmViewModel);
  const vehicleDefenseInfo = ref<VehicleDefenceAlarmViewModel>({} as VehicleDefenceAlarmViewModel);
  const alarmInfo = ref<AlarmModel>({} as AlarmModel);

  /**
   * 获取告警详情
   * @param id
   */
  function getAlarmInfo(id: string) {
    return new Promise((resolve, reject) => {
      alarmDetailApi(id)
        .then((res: AlarmModel) => {
          alarmInfo.value = res;
          if (isControl.value) {
            const tmp = transferDefenseData(res.extend);
            defenseInfo.value = {
              ...tmp,
              alarmId: res.id,
            } as DefenceAlarmViewModel;
          } else if (res.extend) {
            const tmp = transferVehicleDefenseData(res.extend) as VehicleDefenceAlarmViewModel;
            vehicleDefenseInfo.value = {
              ...tmp,
              alarmId: res.id,
            };
          }
          alarmInfo.value.coordinate = (res.coordinate || res.device?.deviceCoordinate || "") as string | string[];
          resolve(res);
        })
        .catch(reject);
    });
  }

  /**
   * 转换大华人员布控数据
   * @param defenseData
   */
  function transferDefenseData(defenseData: any) {
    if (typeof defenseData !== "string" || !defenseData) {
      return;
    }
    const data: any = JSON.parse(defenseData);
    return {
      mask: getDictLabel("mask", data.mask),
      gender: getDictLabel("sex", data.gender),
      age: data.age,
      glass: getDictLabel("glasses", data.glass),
      controlPic: data.faceImageUrl?.[0] ? imgFullPath(data.faceImageUrl?.[0]) : "",
      facePic: data.candidateInfo?.[0]?.faceImageUrl?.[0] ? imgFullPath(data.candidateInfo?.[0]?.faceImageUrl?.[0]) : "",
      similarity: data.candidateInfo?.[0]?.similarity,
      groupName: data.candidateInfo?.[0]?.groupName,
      name: data.candidateInfo?.[0]?.name,
    };
  }

  /**
   * 转换大华人员车辆布控数据
   * @param defenseData
   */
  function transferVehicleDefenseData(defenseData: any) {
    if (typeof defenseData !== "string" || !defenseData) {
      return;
    }
    const data: any = JSON.parse(defenseData);
    return {
      carTypeLabel: getDictLabel("car_type", data.params?.carType),
      carType: data.params?.carType,
      carNum: data.params?.carNum,
    };
  }
  /**
   * 判断告警是否人员布控、车辆布控等；
   */
  //TODO 布控类告警需要根据告警类型判断
  const isControl = computed(() => {
    // return alarmInfo.value.alarmType?.startsWith("002001");
    return true;
  });
  return {
    transferDefenseData,
    getAlarmInfo,
    alarmInfo,
    defenseInfo,
    isControl,
  };
}
