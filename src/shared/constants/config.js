/**
 * 应用配置 — 功能开关、环境相关配置
 * 集中管理可配置项，避免魔法数字散布各处
 */
export const APP_CONFIG = {
  /** 提示词最大长度 */
  maxPromptLength: 500,

  /** 最大图片分辨率 */
  maxImageResolution: 4096,

  /** 支持的图片比例 */
  supportedImageRatios: ['1:1', '16:9', '9:16', '4:3', '3:4'],

  /** 功能开关（预留环境变量控制） */
  features: {
    videoGeneration: true,
    canvasMode: true,
    aiAgent: true,
  },

  /** 分页默认值 */
  pagination: {
    defaultPageSize: 12,
    maxPageSize: 50,
  },

  /** 静态模拟：创作者数量 */
  mockCreatorCount: 12800,
}
