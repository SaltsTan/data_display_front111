declare global {
  /**
   * 响应数据
   */
  interface ResponseData<T = any> {
    code: string;
    result: T;
    message: string;
    success: boolean;
    timestamp: number;
  }

  /**
   * 分页响应对象
   */
  interface PageResult<T> {
    records: T; // 数据列表
    total: number; // 总数
    size: number; // 页容量
    current: number; // 当前页
    pages: number;
  }

  /**
   * 分页查询参数
   */
  interface PageQuery {
    pageNo: number; // 当前页
    pageSize: number; // 页容量
  }

  /**
   * 数据字典项
   */
  interface DictItem {
    value: string;
    label: string;
    text?: string | null;
    color?: string | null;
    jsonObject?: string | null;
    title?: string | null;
  }

  /**
   * 数据字典列表
   */
  interface DictList {
    [key: string]: DictItem[];
  }

  /**
   * Window 对象扩展
   */
  interface Window {
    DICT_LIST: DictList;
  }

  interface SearchItem {
    label: string;
    prop: string;
    component?: "MyInput" | "BaseDict" | "ElInput" | "ElSelect" | "ElRadioGroup";
    slot?: string; // 可选插槽配置
    componentProps?: {
      // 组件属性
      placeholder?: string;
      code?: string; // 字典编码
      options?: any;
      [key: string]: any; // 其他可能的动态属性
    };
  }

  /**
   * SearchConfig 搜索配置
   */
  type SearchItems = SearchItem[];

  /**
   * 页签对象
   */
  interface TagView {
    /** 页签名称 */
    name: string;
    /** 页签标题 */
    title: string;
    /** 页签路由路径 */
    path: string;
    /** 页签路由完整路径 */
    fullPath: string;
    /** 页签图标 */
    icon?: string;
    /** 是否固定页签 */
    affix?: boolean;
    /** 是否开启缓存 */
    keepAlive?: boolean;
    /** 路由查询参数 */
    query?: any;
  }

  /**
   * 系统设置
   */
  interface AppSettings {
    /** 系统标题 */
    title: string;
    /** 系统版本 */
    version: string;
    /** 是否显示设置 */
    showSettings: boolean;
    /** 是否显示多标签导航 */
    tagsView: boolean;
    /** 是否显示侧边栏Logo */
    sidebarLogo: boolean;
    /** 导航栏布局(left|top|mix) */
    layout: string;
    /** 主题颜色 */
    themeColor: string;
    /** 主题模式(dark|light) */
    theme: string;
    /** 布局大小(default |large |small) */
    size: string;
    /** 语言( zh-cn| en) */
    language: string;
    /** 是否开启水印 */
    watermarkEnabled: boolean;
    /** 水印内容 */
    watermarkContent: string;
  }

  /**
   * 下拉选项数据类型
   */
  interface OptionType {
    /** 值 */
    value?: string | number;
    /** 文本 */
    label?: string;
    /** 子列表  */
    children?: OptionType[];
  }

  /**
   * 导入结果
   */
  interface ExcelResult {
    /** 状态码 */
    code: string;
    /** 无效数据条数 */
    invalidCount: number;
    /** 有效数据条数 */
    validCount: number;
    /** 错误信息 */
    messageList: Array<string>;
  }
}
export {};
