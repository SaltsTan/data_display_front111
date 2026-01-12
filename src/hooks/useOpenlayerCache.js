import { ref } from "vue";
import localforage from "localforage";

export function useTileCache() {
  const STORE_NAME = "openlayer_tiles";
  const error = ref(null);
  let store = null;
  // 初始化缓存
  function initStore() {
    return new Promise((resolve, reject) => {
      try {
        store = localforage.createInstance({
          name: "tileCache",
          storeName: STORE_NAME,
          driver: localforage.INDEXEDDB, // Prefer IndexedDB
          version: 1.0,
        });
        resolve();
      } catch (err) {
        error.value = "Failed to initialize localforage store";
        reject(err);
      }
    });
  }

  // Get tile from cache
  async function getTile(url) {
    try {
      if (!store) {
        throw new Error("Store not initialized");
      }
      const tile = await store.getItem(url);
      return tile ? { url, data: tile } : null; // Mimic previous format
    } catch (err) {
      error.value = "Failed to get tile";
      throw err;
    }
  }

  // Store tile in cache
  async function setTile(url, dataUri) {
    try {
      if (!store) {
        throw new Error("Store not initialized");
      }
      await store.setItem(url, dataUri);
    } catch (err) {
      error.value = "Failed to set tile";
      throw err;
    }
  }

  // Convert image to data URI
  function imageToDataUri(image) {
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);
    return canvas.toDataURL("image/png");
  }
  function tileLoadFunction(imageTile, src) {
    const img = imageTile.getImage();
    getTile(src)
      .then((cachedTile) => {
        if (cachedTile) {
          img.src = cachedTile.data; // 从缓存加载
        } else {
          img.onload = function () {
            const dataUri = imageToDataUri(img);
            setTile(src, dataUri); // 缓存响应
          };
          img.onerror = function () {
            console.error("Failed to load tile:", src);
          };
          img.src = src; // 发出原始请求
        }
      })
      .catch((err) => {
        console.error("Cache error:", err);
        img.src = src; // 回退到原始加载
      });
  }
  // 初始化indexDB
  initStore().catch((err) => {
    error.value = err.message;
    console.error("Store initialization failed:", err);
  });

  return {
    getTile,
    setTile,
    imageToDataUri,
    tileLoadFunction,
    error,
  };
}
