/**
 * API 端点集中管理
 * 所有与后端的交互点在此注册，禁止在业务代码中硬编码 API 路径
 *
 * TODO: 对照后端实际文档调整字段和路径
 */
export const API_ENDPOINTS = {
  // ========== 用户认证（AuthController）==========
  AUTH_REGISTER_USERNAME: '/api/v1/um/auth/register/username',
  AUTH_REGISTER_PHONE: '/api/v1/um/auth/register/phone',
  AUTH_SMS_SEND: '/api/v1/um/auth/sms/send',
  AUTH_LOGIN: '/api/v1/um/auth/login',
  AUTH_REFRESH: '/api/v1/um/auth/refresh',
  AUTH_LOGOUT: '/api/v1/um/auth/logout',
  AUTH_KICK_ALL: '/api/v1/um/auth/kick-all',
  AUTH_DEACTIVATE: '/api/v1/um/auth/deactivate',

  // ========== 用户信息（ProfileController）==========
  PROFILE_ME: '/api/v1/um/profile/me',

  // ========== VIP 会员（VipController）==========
  VIP_ME: '/api/v1/um/vip/me',
  VIP_SUBSCRIBE: '/api/v1/um/vip/subscribe',
  VIP_RENEW: '/api/v1/um/vip/renew',
  VIP_UPGRADE: '/api/v1/um/vip/upgrade',

  // 图片生成（待完整实现）
  IMAGE_GENERATE: '/api/v1/images/generate',
  IMAGE_LIST: '/api/v1/images',
  IMAGE_DETAIL: (id) => `/api/v1/images/${id}`,

  // 视频生成（待完整实现）
  VIDEO_GENERATE: '/api/v1/videos/generate',
  VIDEO_LIST: '/api/v1/videos',
  VIDEO_DETAIL: (id) => `/api/v1/videos/${id}`,

  // 资产管理（待完整实现）
  ASSETS_LIST: '/api/v1/assets',
  ASSETS_UPLOAD: '/api/v1/assets/upload',

  // 画布（待完整实现）
  CANVAS_SAVE: '/api/v1/canvas/save',
  CANVAS_LOAD: (id) => `/api/v1/canvas/${id}`,
}
