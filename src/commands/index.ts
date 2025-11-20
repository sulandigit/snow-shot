import { invoke } from "@tauri-apps/api/core";
import { Base64 } from "js-base64";
import {
	type ElementRect,
	type ImageBuffer,
	ImageBufferType,
	type ImageEncoder,
	type WindowElement,
} from "@/types/commands/screenshot";
import type { ImageFormat } from "@/types/utils/file";

/**
 * 捕获鼠标所在位置的屏幕图像
 * @param encoder - 图像编码器类型 (png/webp)
 * @returns 返回图像缓冲区对象,如果捕获失败则返回 undefined
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const captureCurrentMonitor = async (
	encoder: ImageEncoder,
): Promise<ImageBuffer | undefined> => {
	const result = await invoke<ArrayBuffer>("capture_current_monitor", {
		encoder,
	});

	if (result.byteLength === 0) {
		return undefined;
	}

	return {
		encoder,
		data: new Blob([result]),
		bufferType: ImageBufferType.Pixels,
		buffer: result,
	};
};

/**
 * 获取所有窗口元素信息
 * @returns 返回窗口元素数组
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const getWindowElements = async (): Promise<WindowElement[]> => {
	return invoke<WindowElement[]>("get_window_elements");
};

/**
 * 初始化 UI 元素缓存
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const initUiElementsCache = async (): Promise<void> => {
	return invoke<void>("init_ui_elements_cache");
};

/**
 * 初始化 UI 元素
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const initUiElements = async (): Promise<void> => {
	return invoke<void>("init_ui_elements");
};

/**
 * 根据鼠标位置获取元素信息
 * @param mouseX - 鼠标 X 坐标
 * @param mouseY - 鼠标 Y 坐标
 * @returns 返回元素矩形区域数组
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const getElementFromPosition = async (
	mouseX: number,
	mouseY: number,
): Promise<ElementRect[]> => {
	return invoke<ElementRect[]>("get_element_from_position", {
		mouseX,
		mouseY,
	});
};

/**
 * 退出应用程序
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const exitApp = async (): Promise<void> => {
	return invoke<void>("exit_app");
};

/**
 * 获取当前鼠标位置
 * @returns 返回 [x, y] 坐标元组
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const getMousePosition = async (): Promise<[number, number]> => {
	return invoke<[number, number]>("get_mouse_position");
};

/**
 * 保存文件到本地
 * @param filePath - 文件保存路径
 * @param data - 文件数据 (ArrayBuffer 或 Uint8Array)
 * @param fileType - 文件类型/MIME 类型
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const saveFile = async (
	filePath: string,
	data: ArrayBuffer | Uint8Array,
	fileType: ImageFormat,
): Promise<void> => {
	return invoke<void>("save_file", data, {
		headers: {
			"x-file-path": Base64.encode(filePath),
			"x-file-type": Base64.encode(fileType),
		},
	});
};

/**
 * 创建绘图窗口
 * @throws 当 Tauri invoke 调用失败时抛出错误
 */
export const createDrawWindow = async (): Promise<void> => {
	return invoke<void>("create_draw_window");
};
