import { invoke } from "@tauri-apps/api/core";
import { Base64 } from "js-base64";
import type { ImageFormat } from "@/types/utils/file";

export const writeFile = async (
	filePath: string,
	data: ArrayBuffer | Uint8Array,
) => {
	const result = await invoke<void>("write_file", data, {
		headers: {
			"x-file-path": Base64.encode(filePath),
		},
	});
	return result;
};

export const copyFile = async (from: string, to: string) => {
	const result = await invoke<void>("copy_file", { from, to });
	return result;
};

export const removeFile = async (filePath: string) => {
	const result = await invoke<void>("remove_file", { filePath });
	return result;
};

export const createDir = async (dirPath: string) => {
	const result = await invoke<void>("create_dir", {
		dirPath,
	});
	return result;
};

export const createLocalConfigDir = async (path: string) => {
	const result = await invoke<void>("create_local_config_dir", { path });
	return result;
};

export const removeDir = async (dirPath: string) => {
	const result = await invoke<void>("remove_dir", { dirPath });
	return result;
};

export const textFileRead = async (filePath: string) => {
	const result = await invoke<string>("text_file_read", { filePath });
	return result;
};

export const textFileWrite = async (filePath: string, content: string) => {
	const result = await invoke<void>("text_file_write", { filePath, content });
	return result;
};

export const textFileClear = async () => {
	const result = await invoke<void>("text_file_clear");
	return result;
};

export const getAppConfigDir = async () => {
	const result = await invoke<string>("get_app_config_dir");
	return result;
};

export const getAppConfigBaseDir = async () => {
	const result = await invoke<string>("get_app_config_base_dir");
	return result;
};

/**
 * 保存文件到指定路径
 * 
 * 将图像数据保存为指定格式的文件。
 * 该函数主要用于截图功能中将当前截图保存到用户指定的目录。
 * 文件路径和类型信息通过 Base64 编码在 HTTP 请求头中传递，以支持特殊字符。
 * 
 * @param filePath - 目标文件的完整路径（绝对路径或相对路径）
 * @param data - 要保存的文件数据，支持 ArrayBuffer 或 Uint8Array 格式
 * @param fileType - 图像文件类型（MIME 类型），如 "image/png"、"image/jpeg" 等
 * @returns Promise<void> - 文件保存成功后 resolve，失败则 reject
 * 
 * @throws 当文件路径无效或没有写入权限时抛出错误
 * 
 * @example
 * ```typescript
 * import { ImageFormat } from "@/types/utils/file";
 * 
 * // 保存 PNG 格式图像
 * const imageData = new Uint8Array(buffer);
 * await saveFile("/path/to/screenshot.png", imageData, ImageFormat.PNG);
 * 
 * // 保存 JPEG 格式图像
 * await saveFile("/path/to/photo.jpg", imageData, ImageFormat.JPEG);
 * ```
 */
export const saveFile = async (
	filePath: string,
	data: ArrayBuffer | Uint8Array,
	fileType: ImageFormat,
): Promise<void> => {
	return await invoke<void>("save_file", data, {
		headers: {
			"x-file-path": Base64.encode(filePath),
			"x-file-type": Base64.encode(fileType),
		},
	});
};
