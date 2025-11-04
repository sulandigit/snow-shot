/**
 * Commands 模块统一导出入口
 * 
 * 该文件作为 commands 模块的主入口，重新导出所有子模块的功能。
 * 各个子模块按照职责分类：
 * - core.ts: 核心功能（UI 元素检测、窗口管理、应用控制等）
 * - screenshot.ts: 截图相关功能
 * - file.ts: 文件操作功能
 * - global_state.ts: 全局状态管理
 * - hotLoadPage.ts: 热加载页面管理
 * - httpServices.ts: HTTP 服务
 * - listenKey.ts: 键盘监听
 * - ocr.ts: OCR 文字识别
 * - plugin.ts: 插件系统
 * - scrollScreenshot.ts: 滚动截图
 * - videoRecord.ts: 视频录制
 * - webview.ts: WebView 相关功能
 * 
 * @module commands
 */

// 导出核心功能模块
export * from "./core";

// 导出截图功能模块
export * from "./screenshot";

// 导出文件操作模块
export * from "./file";

// 导出全局状态管理模块
export * from "./global_state";

// 导出热加载页面管理模块
export * from "./hotLoadPage";

// 导出 HTTP 服务模块
export * from "./httpServices";

// 导出键盘监听模块
export * from "./listenKey";

// 导出 OCR 文字识别模块
export * from "./ocr";

// 导出插件系统模块
export * from "./plugin";

// 导出滚动截图模块
export * from "./scrollScreenshot";

// 导出视频录制模块
export * from "./videoRecord";

// 导出 WebView 相关功能模块
export * from "./webview";
