/**
 * 将图片 URL 转换为 Base64 格式
 * @param url 图片URL地址
 * @returns Promise<string> Base64格式的图片数据
 */
export function imageUrlToBase64(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    // 处理跨域问题
    img.crossOrigin = "anonymous";

    // 添加超时控制
    const timeoutId = setTimeout(() => {
      img.onload = null;
      img.onerror = null;
      reject(new Error("图片加载超时"));
    }, 10000); // 10秒超时

    img.onload = () => {
      clearTimeout(timeoutId);
      let canvas: HTMLCanvasElement | null = null;
      try {
        canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          reject(new Error("无法获取canvas上下文"));
          return;
        }

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // 转换为Base64
        const dataURL = canvas.toDataURL("image/png");
        resolve(dataURL);
      } catch (error) {
        reject(error);
      } finally {
        // 清理资源
        if (canvas) {
          canvas.remove();
        }
      }
    };

    img.onerror = () => {
      clearTimeout(timeoutId);
      reject(new Error("图片加载失败"));
    };

    try {
      img.src = url;
    } catch (error) {
      clearTimeout(timeoutId);
      reject(error);
    }
  });
}

/**
 * 将 Base64 字符串转为 file 文件
 * @param base64String
 * @param filename
 */
export async function base64ToFile(base64String: string, filename: string): Promise<File> {
  const response = await fetch(base64String);
  const blob = await response.blob();
  return new File([blob], filename, { type: blob.type });
}

/**
 * 将 file 文件转换为 Base64 字符串
 * @param file
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      resolve(event?.target?.result as string);
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(file);
  });
}
