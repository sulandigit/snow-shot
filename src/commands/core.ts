import { invoke } from "@tauri-apps/api/core";
import type { MonitorRect } from "@/pages/draw/extra";
import {
	type ElementRect,
	type WindowElement,
} from "@/types/commands/screenshot";
import type { ResizeWindowSide } from "@/utils/types";

export const getSelectedText = async () => {
	const result = await invoke<string>("get_selected_text");
	return result;
};

export const setEnableProxy = async (enable: boolean) => {
	const result = await invoke<string>("set_enable_proxy", {
		enable,
		host: "127.0.0.1,localhost,snowshot.top,120.79.232.67,snowshot.mgchao.top",
	});
	return result;
};

export const scrollThrough = async (length: number) => {
	const result = await invoke<void>("scroll_through", {
		length,
	});
	return result;
};

export const clickThrough = async () => {
	const result = await invoke<void>("click_through");
	return result;
};

export const autoScrollThrough = async (
	direction: "vertical" | "horizontal",
	length: number,
) => {
	const result = await invoke<void>("auto_scroll_through", {
		direction,
		length,
	});
	return result;
};

export const createFixedContentWindow = async (scrollScreenshot?: boolean) => {
	const result = await invoke<void>("create_fixed_content_window", {
		scrollScreenshot: scrollScreenshot ?? false,
	});
	return result;
};

export const readImageFromClipboard = async (): Promise<
	ArrayBuffer | undefined
> => {
	const result = await invoke<ArrayBuffer>("read_image_from_clipboard");

	if (result.byteLength === 0) {
		return undefined;
	}

	return result;
};

export const createFullScreenDrawWindow = async () => {
	const result = await invoke<void>("create_full_screen_draw_window");
	return result;
};

export const closeFullScreenDrawWindow = async () => {
	const result = await invoke<void>("close_full_screen_draw_window");
	return result;
};

export type MonitorInfo = {
	monitor_x: number;
	monitor_y: number;
	monitor_width: number;
	monitor_height: number;
	monitor_scale_factor: number;
	mouse_x: number;
	mouse_y: number;
};

export const getCurrentMonitorInfo = async () => {
	const result = await invoke<MonitorInfo>("get_current_monitor_info");
	return result;
};

export const enableFreeDrag = async () => {
	const result = await invoke<void>("enable_free_drag");
	return result;
};

export const startFreeDrag = async () => {
	const result = await invoke<void>("start_free_drag");
	return result;
};

export const startResizeWindow = async (
	side: ResizeWindowSide,
	spectRatio: number,
	minWidth: number,
	maxWidth: number,
) => {
	const result = await invoke<void>("start_resize_window", {
		side,
		spectRatio,
		minWidth,
		maxWidth,
	});
	return result;
};

export const sendNewVersionNotification = async (
	title: string,
	body: string,
) => {
	const result = await invoke<void>("send_new_version_notification", {
		title,
		body,
	});
	return result;
};

export const createVideoRecordWindow = async (
	selectRectMinX: number,
	selectRectMinY: number,
	selectRectMaxX: number,
	selectRectMaxY: number,
) => {
	const result = await invoke<void>("create_video_record_window", {
		selectRectMinX,
		selectRectMinY,
		selectRectMaxX,
		selectRectMaxY,
	});
	return result;
};

export const closeVideoRecordWindow = async () => {
	const result = await invoke<void>("close_video_record_window");
	return result;
};

export const hasVideoRecordWindow = async () => {
	const result = await invoke<boolean>("has_video_record_window");
	return result;
};

/**
 * 设置当前窗口置顶
 * @param allowInputMethodOverlay 是否允许输入法覆盖
 */
export const setCurrentWindowAlwaysOnTop = async (
	allowInputMethodOverlay: boolean,
) => {
	const result = await invoke<void>("set_current_window_always_on_top", {
		allowInputMethodOverlay,
	});
	return result;
};

export type MonitorBoundingBox = {
	rect: ElementRect;
	monitor_rect_list: MonitorRect[];
};

export const getMonitorsBoundingBox = async (
	region: ElementRect | undefined,
	enableMultipleMonitor: boolean,
) => {
	const result = await invoke<MonitorBoundingBox>("get_monitors_bounding_box", {
		region,
		enableMultipleMonitor,
	});
	return result;
};

export const closeWindowAfterDelay = async (delay: number) => {
	const result = await invoke<void>("close_window_after_delay", {
		delay,
	});
	return result;
};

export const autoStartEnable = async () => {
	const result = await invoke<void>("auto_start_enable");
	return result;
};

export const autoStartDisable = async () => {
	const result = await invoke<void>("auto_start_disable");
	return result;
};

export const restartWithAdmin = async () => {
	const result = await invoke<void>("restart_with_admin");
	return result;
};

export const writeBitmapImageToClipboard = async (image: ArrayBuffer) => {
	const result = await invoke<void>("write_bitmap_image_to_clipboard", image);
	return result;
};

export const writeBitmapImageToClipboardWithSharedBuffer = async (
	channelId: string,
) => {
	const result = await invoke<void>(
		"write_bitmap_image_to_clipboard_with_shared_buffer",
		{ channelId },
	);
	return result;
};

export const retainDirFiles = async (dirPath: string, fileNames: string[]) => {
	const result = await invoke<void>("retain_dir_files", {
		dirPath,
		fileNames,
	});
	return result;
};

export const isAdmin = async () => {
	const result = await invoke<boolean>("is_admin");
	return result;
};

export const setRunLog = async (enable: boolean) => {
	const result = await invoke<void>("set_run_log", {
		enable,
	});
	return result;
};

export const writeImagePixelsToClipboardWithSharedBuffer = async (
	channelId: string,
) => {
	const result = await invoke<void>(
		"write_image_pixels_to_clipboard_with_shared_buffer",
		{ channelId },
	);
	return result;
};

/**
 * 是否有全屏窗口被聚焦
 * 
 * 检查当前是否有全屏窗口处于聚焦状态。
 * 该函数常用于判断是否应该执行截图操作，
 * 以避免在全屏模式下干扰用户体验。
 * 
 * @returns 如果有全屏窗口被聚焦则返回 true，否则返回 false
 * 
 * @example
 * ```typescript
 * const hasFullScreen = await hasFocusedFullScreenWindow();
 * if (hasFullScreen) {
 *   console.log('当前有全屏窗口，不执行截图');
 * } else {
 *   // 执行截图操作
 * }
 * ```
 */
export const hasFocusedFullScreenWindow = async (): Promise<boolean> => {
	const result = await invoke<boolean>("has_focused_full_screen_window");
	return result;
};

/**
 * 获取窗口元素列表
 * 
 * 获取当前屏幕上所有窗口的元素信息。
 * 该函数主要用于截图时的窗口检测功能，
 * 允许用户自动选择特定窗口进行截图。
 * 
 * @returns 返回窗口元素数组，每个元素包含窗口的位置和 ID 信息
 * 
 * @example
 * ```typescript
 * const windows = await getWindowElements();
 * windows.forEach(win => {
 *   console.log(`窗口 ID: ${win.window_id}`);
 *   console.log(`位置: (${win.element_rect.min_x}, ${win.element_rect.min_y}) - (${win.element_rect.max_x}, ${win.element_rect.max_y})`);
 * });
 * ```
 */
export const getWindowElements = async (): Promise<WindowElement[]> => {
	return await invoke<WindowElement[]>("get_window_elements");
};

/**
 * 初始化 UI 元素缓存
 * 
 * 初始化用于存储 UI 元素信息的缓存系统。
 * 该函数应在开始截图操作前调用，
 * 以提高 UI 元素检测的性能和响应速度。
 * 
 * @returns Promise<void> - 初始化完成后 resolve
 * 
 * @example
 * ```typescript
 * // 在开始截图前初始化缓存
 * await initUiElementsCache();
 * // 然后执行 UI 元素检测
 * await initUiElements();
 * ```
 */
export const initUiElementsCache = async (): Promise<void> => {
	return await invoke<void>("init_ui_elements_cache");
};

/**
 * 初始化 UI 元素
 * 
 * 初始化 UI 自动化检测系统，准备进行元素检测。
 * 该函数会扫描当前屏幕上的所有 UI 元素，
 * 为后续的元素位置查询做准备。
 * 
 * @returns Promise<void> - 初始化完成后 resolve
 * 
 * @example
 * ```typescript
 * // 初始化 UI 元素检测
 * await initUiElements();
 * // 现在可以根据鼠标位置获取元素
 * const elements = await getElementFromPosition(100, 200);
 * ```
 */
export const initUiElements = async (): Promise<void> => {
	return await invoke<void>("init_ui_elements");
};

/**
 * 根据鼠标位置获取 UI 元素
 * 
 * 根据给定的鼠标坐标获取该位置处的 UI 元素信息。
 * 该函数用于截图时的智能选择功能，
 * 能够自动识别鼠标指向的窗口、按钮等 UI 元素。
 * 
 * @param mouseX - 鼠标的 X 坐标（屏幕坐标系）
 * @param mouseY - 鼠标的 Y 坐标（屏幕坐标系）
 * @returns 返回该位置处的 UI 元素矩形区域数组，按层级顺序排列
 * 
 * @example
 * ```typescript
 * // 获取鼠标位置 (500, 300) 处的元素
 * const elements = await getElementFromPosition(500, 300);
 * if (elements.length > 0) {
 *   const topElement = elements[0];
 *   console.log(`元素区域: (${topElement.min_x}, ${topElement.min_y}) - (${topElement.max_x}, ${topElement.max_y})`);
 * }
 * ```
 */
export const getElementFromPosition = async (
	mouseX: number,
	mouseY: number,
): Promise<ElementRect[]> => {
	return await invoke<ElementRect[]>("get_element_from_position", {
		mouseX,
		mouseY,
	});
};

/**
 * 退出应用程序
 * 
 * 完全关闭应用程序并退出。
 * 该函数会执行必要的清理工作，
 * 确保所有资源被正确释放。
 * 
 * @returns Promise<void> - 退出请求发送后 resolve
 * 
 * @example
 * ```typescript
 * // 用户点击退出按钮时
 * await exitApp();
 * ```
 */
export const exitApp = async (): Promise<void> => {
	return await invoke<void>("exit_app");
};

/**
 * 获取鼠标当前位置
 * 
 * 获取鼠标在屏幕上的当前坐标位置。
 * 该函数常用于截图功能中确定鼠标所在显示器，
 * 或者在绘图工具中定位元素。
 * 
 * @returns 返回包含鼠标 X 和 Y 坐标的数组 [x, y]
 * 
 * @example
 * ```typescript
 * const [mouseX, mouseY] = await getMousePosition();
 * console.log(`鼠标位置: (${mouseX}, ${mouseY})`);
 * 
 * // 用于确定当前显示器
 * const position = await getMousePosition();
 * // 基于鼠标位置执行截图
 * ```
 */
export const getMousePosition = async (): Promise<[number, number]> => {
	return await invoke<[number, number]>("get_mouse_position");
};

/**
 * 创建绘图窗口
 * 
 * 创建一个新的绘图窗口实例。
 * 该函数用于在用户需要多个绘图画布时创建新窗口，
 * 每个窗口都是独立的绘图实例，互不影响。
 * 
 * @returns Promise<void> - 窗口创建请求发送后 resolve
 * 
 * @example
 * ```typescript
 * // 创建新的绘图窗口
 * await createDrawWindow();
 * // 窗口将在后台创建并显示
 * ```
 */
export const createDrawWindow = async (): Promise<void> => {
	return await invoke<void>("create_draw_window");
};
