import { invoke } from "@tauri-apps/api/core";
import type { HdrColorAlgorithm } from "@/types/appSettings";
import {
	type CaptureFullScreenResult,
	type ImageBuffer,
	ImageBufferType,
	type ImageEncoder,
} from "@/types/commands/screenshot";

export const switchAlwaysOnTop = async (windowId: number) => {
	const result = await invoke<string>("switch_always_on_top", {
		windowId,
	});
	return result;
};

export const setDrawWindowStyle = async () => {
	const result = await invoke("set_draw_window_style");
	return result;
};

/**
 * 捕获焦点窗口
 * @param filePath 文件路径
 * @param copyToClipboard 是否复制到剪贴板
 */
export const captureFocusedWindow = async (
	filePath: string,
	copyToClipboard: boolean,
	focusWindowAppNameVariableName: string,
	correctHdrColorAlgorithm: HdrColorAlgorithm,
) => {
	const result = await invoke("capture_focused_window", {
		filePath,
		copyToClipboard,
		focusWindowAppNameVariableName,
		correctHdrColorAlgorithm,
	});
	return result;
};

export const captureAllMonitors = async (
	enableMultipleMonitor: boolean,
	correctHdrColorAlgorithm: HdrColorAlgorithm,
	correctColorFilter: boolean,
): Promise<ImageBuffer | undefined> => {
	const result = await invoke<ArrayBuffer>("capture_all_monitors", {
		enableMultipleMonitor,
		correctHdrColorAlgorithm,
		correctColorFilter,
	});

	if (result.byteLength === 0) {
		return undefined;
	}

	let type = ImageBufferType.Pixels;
	if (result.byteLength === 1) {
		if (new Uint8Array(result)[0] === 1) {
			type = ImageBufferType.SharedBuffer;
		}
	}

	return {
		encoder: ImageEncoder.Png,
		data: new Blob([result]),
		buffer: result,
		bufferType: type,
	};
};

export const captureFullScreen = async (
	enableMultipleMonitor: boolean,
	filePath: string,
	copyToClipboard: boolean,
	captureHistoryFilePath: string,
	correctHdrColorAlgorithm: HdrColorAlgorithm,
	correctColorFilter: boolean,
): Promise<CaptureFullScreenResult> => {
	const result = await invoke<CaptureFullScreenResult>("capture_full_screen", {
		enableMultipleMonitor,
		filePath,
		copyToClipboard,
		captureHistoryFilePath,
		correctHdrColorAlgorithm,
		correctColorFilter,
	});
	return result;
};

/**
 * 捕获鼠标当前所在显示器的屏幕图像
 * 
 * 用于截图功能中获取用户当前显示器的完整屏幕内容。
 * 该函数会自动检测鼠标位置并捕获对应显示器的图像数据，
 * 返回编码后的图像缓冲区供后续处理使用。
 * 
 * @param encoder - 图像编码格式，支持 PNG 和 WebP 两种格式
 * @returns 返回图像缓冲区对象，包含编码后的图像数据和元信息；如果捕获失败（如无屏幕内容）则返回 undefined
 * 
 * @example
 * ```typescript
 * import { ImageEncoder } from "@/types/commands/screenshot";
 * 
 * const imageBuffer = await captureCurrentMonitor(ImageEncoder.Png);
 * if (imageBuffer) {
 *   console.log('捕获成功，图像大小:', imageBuffer.buffer.byteLength);
 *   console.log('编码格式:', imageBuffer.encoder);
 * } else {
 *   console.log('捕获失败');
 * }
 * ```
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
