// https://cn.vitejs.dev/guide/env-and-mode

// TypeScript 类型提示都为 string： https://github.com/vitejs/vite/issues/6930
interface ImportMetaEnv {
  /** 开发环境端口号 */
  VITE_DEV_PORT: number;
  /** 开发环境端口号 */
  VITE_PREVIEW_PORT: number;
  /** 打包路径 */
  VITE_BASE_URL: string;
  /** 代理前缀 */
  VITE_PROXY_PREFIX: string;
  /** 代理地址 */
  VITE_PROXY_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * 平台的名称、版本、运行所需的node版本、依赖、构建时间的类型提示
 */
declare const __APP_INFO__: {
  pkg: {
    name: string;
    version: string;
    engines: {
      node: string;
    };
    dependencies: Record<string, string>;
    devDependencies: Record<string, string>;
  };
  buildTimestamp: number;
};
