<template>
  <div v-if="type == 0" class="regoin-list-box w-full">
    <div v-if="isDispatch" class="btn-box">
      <el-button type="text" size="small" icon="el-icon-refresh" title="刷新" class="mr-1 refresh-btn" @click="getAuthRegion">刷新</el-button>
    </div>
    <el-table :data="regionInfo.regionList" class="w-100" border>
      <el-table-column align="left" label="区域名称" prop="regionName" show-overflow-tooltip />
      <el-table-column align="center" label="放行方式" prop="accessType" show-overflow-tooltip>
        <template v-slot="{ row }">
          {{ row.accessType == 1 ? "自动放行" : "手动放行" }}
        </template>
      </el-table-column>
      <el-table-column v-if="isDispatch" align="center" label="是否下发" prop="sendStatus" width="120" show-overflow-tooltip>
        <template v-slot="{ row }">
          {{ row.accessType != 1 ? "--" : getSelectLabel(isSendList, row.isSend) }}
        </template>
      </el-table-column>
      <el-table-column v-if="isDispatch" align="center" label="状态" prop="sendStatus" width="120" show-overflow-tooltip>
        <template v-slot="{ row }">
          <span :class="row.accessType != 1 ? '' : currStatus(row.sendStatus)">
            {{ row.accessType != 1 ? "--" : getSelectLabel(sendStatusList, row.sendStatus + "") }}
          </span>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <el-select
    v-else
    v-model="regionCodeList"
    placeholder="请选择"
    class="w-100"
    :popper-class="'region-list'"
    multiple
    collapse-tags
    clearable
    @remove-tag="removeTag"
    @clear="clearTag"
  >
    <el-option v-for="item in parklotList" :key="item.id" :label="item.parkingLot" :value="item.id" disabled>
      <el-checkbox v-model="item.checked" @change="selectRegion($event, item)">{{ item.parkingLot }}</el-checkbox>
      <div style="float: right; font-size: 13px; color: #8492a6">
        <el-radio-group v-model="item.accessType" @change="changeAccessType($event, item)">
          <el-radio label="1">自动放行</el-radio>
          <el-radio label="2">手动放行</el-radio>
        </el-radio-group>
      </div>
    </el-option>
  </el-select>
</template>
<script setup lang="ts">
import { passAreaApi } from "@/api/borrowpass";
import { parkingLotApi } from "@/api/vehicle";
const props = defineProps({
  type: {
    type: Number,
    default: 0,
  },
  regionInfo: {
    type: Object,
    default: () => ({
      regionList: [],
    }),
  },
  // 用于指定是否证件类型
  isGatePass: {
    type: Boolean,
    default: false,
  },
  parklotListData: {
    type: Array,
    default: () => [],
  },
  isDispatch: {
    type: Boolean,
    default: false,
  },
});
const sendStatusList = [
  {
    label: "正在下发",
    value: "0",
  },
  {
    label: "下发成功",
    value: "1",
  },
  {
    label: "下发失败",
    value: "2",
  },
  {
    label: "超时",
    value: "3",
  },
  {
    label: "服务离线",
    value: "4",
  },
  {
    label: "设备离线",
    value: "5",
  },
];
const isSendList = [
  {
    label: "未下发",
    value: "0",
  },
  {
    label: "已下发",
    value: "1",
  },
];
const parklotList = ref<any[]>([]);
const regionCodeList = ref<any[]>([]);
const defaultAccessType = "1";
const { regionInfo } = toRefs(props);
const currStatus = computed(() => {
  return (status: string) => {
    let type = "tag-primary";
    status = status + "";
    if (status === "1") {
      type = "tag-success";
    } else if (status === "3") {
      type = "tag-info";
    } else if (status === "2") {
      type = "tag-danger";
    } else if (status === "5") {
      type = "tag-warning";
    }
    return type;
  };
});
watch(
  ["value.regionList"],
  (_) => {
    changeParklotList();
  },
  {
    deep: true,
    immediate: true,
  }
);
onMounted(() => {
  parklotList.value = props.parklotListData || [];
});
function getSelectLabel(arr, key) {
  return arr?.find((ele) => ele.value + "" === key + "")?.label || "";
}
function selectRegion(...args) {
  // 选中
  if (args[0]) {
    let item = null;
    if (regionInfo.value?.regionList?.length) {
      console.log("args[1]", args[1]);
      regionInfo.value.regionList.forEach((ele) => {
        if (ele.parentDeviceId === args[1].id) {
          ele.accessType = args[1].accessType;
          ele.regionCode = args[1].parkingLotCode;
          ele.regionName = args[1].parkingLot;
          item = ele;
        }
      });
      if (!item) {
        regionInfo.value.regionList.push({
          accessType: args[1].accessType,
          parentDeviceId: args[1].id,
          regionCode: args[1].parkingLotCode,
          regionName: args[1].parkingLot,
        });
      }
    } else {
      regionInfo.value.regionList = [
        {
          accessType: args[1].accessType,
          parentDeviceId: args[1].id,
          regionCode: args[1].parkingLotCode,
          regionName: args[1].parkingLot,
        },
      ];
    }
  } else {
    regionInfo.value.regionList = regionInfo.value.regionList.filter((ele) => ele.parentDeviceId !== args[1].id);
    parklotList.value.forEach((ele) => {
      if (ele.id === args[1].id) {
        ele.accessType = defaultAccessType;
        ele.checked = false;
      }
    });
  }
  setRegionText();
}
function changeAccessType(...args) {
  if (regionInfo.value?.regionList?.length) {
    regionInfo.value.regionList.forEach((ele) => {
      if (ele.parentDeviceId === args[1].id) {
        console.log("args[1]", args[1].accessType);
        ele.accessType = args[0];
      }
    });
  }
}
function changeParklotList() {
  if (parklotList.value?.length) {
    parklotList.value.forEach((ele) => {
      const data = regionInfo.value?.regionList?.find((tmp) => tmp.parentDeviceId === ele.id) || null;
      if (data) {
        ele.accessType = data.accessType + "";
        ele.checked = true;
      } else {
        ele.accessType = defaultAccessType;
        ele.checked = false;
      }
    });
    setRegionText();
  }
}
function setRegionText() {
  regionCodeList.value = regionInfo.value.regionList?.map((ele) => ele.parentDeviceId);
}
function setDataByParkinglotList(res) {
  parklotList.value = res.map((ele) => {
    ele.accessType = defaultAccessType;
    ele.checked = false;
    return ele;
  });
  if (!props.isGatePass && props.type === 0) {
    getAuthRegion();
  } else {
    changeParklotList();
  }
}
function getParkinglotList() {
  parkingLotApi().then((res: any) => {
    setDataByParkinglotList(
      res.map((ele) => ({
        id: ele.id,
        parkingLotCode: ele.code,
        parkingLot: ele.name,
      }))
    );
  });
}
function clearTag() {
  regionCodeList.value = [];
  regionInfo.value.regionList = [];
  parklotList.value.forEach((ele) => {
    ele.checked = false;
    ele.accessType = defaultAccessType;
  });
}
function removeTag(...args) {
  if (args[0]) {
    regionInfo.value.regionList = regionInfo.value.regionList.filter((ele) => {
      return ele.parentDeviceId !== args[0];
    });
    parklotList.value.forEach((ele) => {
      if (ele.id === args[0]) {
        ele.checked = false;
        ele.accessType = defaultAccessType;
      }
    });
    setRegionText();
  }
}
function getAuthRegion() {
  if (regionInfo.value.id) {
    passAreaApi(regionInfo.value.id).then((res: any) => {
      regionInfo.value.regionList = [];
      regionInfo.value.regionList = res?.map((ele) => {
        return {
          accessType: ele.accessType,
          parentDeviceId: ele.parentDeviceId,
          regionName: ele.regionName,
          regionCode: ele.regionCode,
          isSend: ele.isSend,
          sendStatus: ele.sendStatus,
        };
      });
      regionCodeList.value = res.map((ele) => ele.parentDeviceId);
      if (parklotList.value?.length && res?.length) {
        parklotList.value.forEach((ele) => {
          const item = res.find((tmp) => tmp.parentDeviceId === ele.id);
          if (item) {
            ele.accessType = item.accessType + "";
            ele.checked = true;
          } else {
            ele.accessType = defaultAccessType;
            ele.checked = false;
          }
        });
      }
    });
  } else {
    clearTag();
  }
}
defineExpose({
  getParkinglotList,
  changeParklotList,
});
</script>
<style scoped lang="scss">
.el-select-dropdown.region-list .el-select-dropdown__item.selected {
  background-color: #0f1b28 !important;
}
.el-select-dropdown.region-list .el-select-dropdown__item.hover {
  background-color: #0f1b28 !important;
}
.region-list {
  .el-checkbox {
    color: var(--el-color-white);
  }
  .el-radio {
    color: var(--el-color-white);
  }
}
.regoin-list-box {
  overflow: auto;
  .region-list-item {
    display: flex;
    justify-content: space-between;
    width: 80%;
    color: var(--el-color-white);
  }
}
.btn-box {
  position: absolute;
  top: -35px;
  right: 55px;
  .refresh-btn {
    position: fixed;
    font-size: 14px;
  }
}
</style>
