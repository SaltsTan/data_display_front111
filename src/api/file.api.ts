import request from "@/utils/request";

const FileAPI = {
  /**
   * 上传文件
   * @param formData
   */
  upload(formData: FormData) {
    return request({
      method: "post",
      url: "/sys/common/upload",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  /**
   * 上传文件
   */
  uploadFile(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    return request<any, FileInfo>({
      url: "/api/v1/files",
      method: "post",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  /**
   * 删除文件
   *
   * @param filePath 文件完整路径
   */
  delete(filePath?: string) {
    return request({
      url: "/api/v1/files",
      method: "delete",
      params: { filePath: filePath },
    });
  },

  /**
   * 下载文件
   * @param url
   * @param fileName
   */
  download(url: string, fileName?: string) {
    return request({
      url: url,
      method: "get",
      responseType: "blob",
    }).then((res: any) => {
      const a = document.createElement("a");
      const blobUrl = window.URL.createObjectURL(res);
      a.href = blobUrl;
      a.download = fileName || "下载文件";
      document.body.appendChild(a); // 兼容部分浏览器
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    });
  },
  /**
   * 下载文件流
   * @param filePath
   * @param fileName
   */
  downloadFileStream(filePath: string, fileName?: string) {
    request({
      url: "/sys/common/download",
      method: "post",
      responseType: "blob",
      data: { filePath },
    }).then((res: any) => {
      const a = document.createElement("a");
      const blobUrl = window.URL.createObjectURL(res);
      a.href = blobUrl;
      if (!fileName) {
        const url = new URL(filePath);
        const pathname = url.pathname;
        fileName = pathname.substring(pathname.lastIndexOf("/") + 1);
      }
      a.download = fileName || "下载文件";
      document.body.appendChild(a); // 兼容部分浏览器
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    });
  },
};

export default FileAPI;

/**
 * 文件API类型声明
 */
export interface FileInfo {
  /** 文件名 */
  name: string;
  /** 文件路径 */
  url: string;
}
