import { useWebSocket } from "@vueuse/core";
import { useUserStoreHook } from "@/store";
import { useEnv } from "@/hooks/useEnv";
import md5 from "crypto-js/md5";

const { VITE_PROXY_URL } = useEnv();

const listeners = ref(new Map());

const wsClient = ref();

/**
 * WebSocket 响应体
 */
export interface WsResult {
  msgId: string;
  cmd: string;
  msgTxt: string;
}

export function useMyWebSocket() {
  /**
   * 添加 WebSocket 消息监听
   * @param callback
   */
  function onWebSocket(callback: (data: WsResult) => any) {
    if (!listeners.value.has(callback)) {
      if (typeof callback === "function") {
        listeners.value.set(callback, null);
      } else {
        console.debug("[WebSocket] 添加 WebSocket 消息监听失败：传入的参数不是一个方法");
      }
    }
  }

  /**
   * 解除 WebSocket 消息监听
   * @param callback
   */
  function offWebSocket(callback: (data: WsResult) => any) {
    listeners.value.delete(callback);
  }

  return {
    onWebSocket,
    offWebSocket,
  };
}

/**
 * 开启 WebSocket 链接，全局只需执行一次
 */
export function connectWebSocket() {
  return new Promise((resolve, reject) => {
    const { token, userInfo } = useUserStoreHook();
    const encryptToken = md5(token);
    const domain = VITE_PROXY_URL.replace("https://", "wss://").replace("http://", "ws://");
    const userId = userInfo.id + "_" + encryptToken;
    const url = `${domain}/websocket/${userId}`;
    const client = useWebSocket(url, {
      autoReconnect: {
        retries: 10,
        delay: 5000,
      },
      heartbeat: {
        message: "ping",
        interval: 3000,
        pongTimeout: 3000,
      },
      autoClose: false,
      protocols: [token],
      onConnected() {
        const { status, ws } = client;
        wsClient.value = client;
        console.group("WebSocket 连接成功");
        console.log("连接实例：", client);
        console.log("连接状态：", status.value);
        console.log("连接信息：", ws.value);
        console.groupEnd();
        resolve(client);
      },
      onDisconnected() {
        reject(client);
      },
      onError() {
        reject(client);
      },
      onMessage(ws: WebSocket, event: MessageEvent) {
        // console.log("WebSocket 收到消息", event.data);
        if (event.data === "pong") return; // 心跳消息直接返回
        const data: WsResult = JSON.parse(event.data);
        if (typeof data === "object") {
          for (const callback of listeners.value.keys()) {
            try {
              callback(data);
            } catch (err) {
              console.error(err);
            }
          }
        }
      },
    });
  });
}
