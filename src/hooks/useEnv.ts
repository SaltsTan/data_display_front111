interface Env {
  MODE: string;
  DEV: boolean;
  BASE_URL: string;
  VITE_PROXY_URL: string;
  VITE_PROXY_PREFIX: string;
  VITE_VIDEO_WS_URL: string;
  VITE_VIDEO_MAX_NUM: number;
  VITE_DH_SSO_URL: string;
  VITE_GD_MAP_URL: string;
  VITE_MAP_URL: string;
  VITE_MAP_LAYER: string;
  VITE_MAP_IP_HTTPS: string;
  VITE_MAP_PORT_HTTPS: string;
  VITE_MAP_IP: string;
  VITE_MAP_PORT: string;
  VITE_USE_GD_MAP: string;
}

/**
 * 系统的环境变量
 */
export function useEnv(): Env {
  const {
    MODE,
    DEV,
    BASE_URL,
    VITE_PROXY_URL,
    VITE_PROXY_PREFIX,
    VITE_VIDEO_WS_URL,
    VITE_VIDEO_MAX_NUM,
    VITE_DH_SSO_URL,
    VITE_GD_MAP_URL,
    VITE_MAP_URL,
    VITE_MAP_LAYER,
    VITE_MAP_IP_HTTPS,
    VITE_MAP_PORT_HTTPS,
    VITE_MAP_IP,
    VITE_MAP_PORT,
    VITE_USE_GD_MAP,
  } = import.meta.env;

  return {
    MODE,
    DEV,
    BASE_URL,
    VITE_PROXY_URL,
    VITE_PROXY_PREFIX,
    VITE_VIDEO_WS_URL,
    VITE_VIDEO_MAX_NUM,
    VITE_DH_SSO_URL,
    VITE_GD_MAP_URL,
    VITE_MAP_URL,
    VITE_MAP_LAYER,
    VITE_MAP_IP_HTTPS,
    VITE_MAP_PORT_HTTPS,
    VITE_MAP_IP,
    VITE_MAP_PORT,
    VITE_USE_GD_MAP,
  };
}
