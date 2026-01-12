import { orgTreeApi } from "@/api/organize";
import { OrgFormModel } from "@/api/organize/type";

/**
 * 组织树hook
 */
export function useOrgTreeList() {
  const inputLoading = ref(false);
  const orgTreeList = ref<OrgFormModel[]>([]);
  const defaultProps = ref({
    children: "children",
    label: "orgName",
  });

  /**
   * 获取组织树数据
   */
  function getOrgTree() {
    return new Promise((resolve, reject) => {
      if (orgTreeList.value.length) {
        return;
      }
      inputLoading.value = true;
      orgTreeApi()
        .then((res) => {
          inputLoading.value = false;
          orgTreeList.value = res;
          resolve(res);
        })
        .catch((err) => {
          reject(err);
        });
    });
  }
  /**
   * 递归获取组织名称
   */
  function findOrgNameInOrgTreeList(newVal: OrgFormModel[], orgNames: string[], orgCodes: string[]) {
    newVal.find((org: OrgFormModel) => {
      if (org.children?.length) {
        findOrgNameInOrgTreeList(org.children, orgNames, orgCodes);
      }
      if (orgCodes?.includes(org.id + "") && !orgNames.includes(org.orgName + "")) {
        orgNames.push(org.orgName + "");
      }
    });
  }

  /**
   * 处理组织名称
   */
  function handelOrgName(orgCodes: string[]) {
    const orgNames = [] as string[];
    findOrgNameInOrgTreeList(orgTreeList.value, orgNames, orgCodes);
    return orgNames.join(",");
  }
  return {
    inputLoading,
    orgTreeList,
    defaultProps,
    getOrgTree,
    handelOrgName,
  };
}
