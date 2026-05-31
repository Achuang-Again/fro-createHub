/**
 * API 端点集中管理
 * 所有与后端的交互点在此注册，禁止在业务代码中硬编码 API 路径
 */
export const API_ENDPOINTS = {
  // 用户认证
  AUTH_LOGIN: '/api/v1/auth/login',
  AUTH_REGISTER: '/api/v1/auth/register',
  AUTH_LOGOUT: '/api/v1/auth/logout',

  // 用户信息
  USER_PROFILE: '/api/v1/user/profile',
  USER_UPDATE: '/api/v1/user/update',

  // 图片生成
  IMAGE_GENERATE: '/api/v1/images/generate',
  IMAGE_LIST: '/api/v1/images',
  IMAGE_DETAIL: (id) => `/api/v1/images/${id}`,

  // 视频生成
  VIDEO_GENERATE: '/api/v1/videos/generate',
  VIDEO_LIST: '/api/v1/videos',
  VIDEO_DETAIL: (id) => `/api/v1/videos/${id}`,

  // 资产管理
  ASSETS_LIST: '/api/v1/assets',
  ASSETS_UPLOAD: '/api/v1/assets/upload',

  // VIP
  VIP_PLANS: '/api/v1/vip/plans',
  VIP_SUBSCRIBE: '/api/v1/vip/subscribe',

  // 画布
  CANVAS_SAVE: '/api/v1/canvas/save',
  CANVAS_LOAD: (id) => `/api/v1/canvas/${id}`,
}
