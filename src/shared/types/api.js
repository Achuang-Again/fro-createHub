/**
 * 全局共享 API 类型定义
 *
 * 统一响应体、Token、用户资料、VIP 状态等类型。
 * 用于 JSDoc 类型注解，便于 IDE 智能提示和团队协作。
 */

/**
 * 统一 API 响应体
 * @template T - 业务数据类型
 * @typedef {Object} ApiResponse
 * @property {number} code - 业务状态码，0 表示成功
 * @property {string} message - 提示信息
 * @property {T | null} data - 业务数据
 * @property {string} traceId - 链路追踪 ID
 * @property {string} timestamp - ISO-8601 时间戳
 */

/**
 * Token 响应数据
 * @typedef {Object} TokenResponse
 * @property {number} userId - 用户 ID
 * @property {string} accessToken - 访问令牌
 * @property {string} refreshToken - 刷新令牌
 * @property {number} expiresIn - accessToken 有效时长（秒）
 * @property {string} tokenType - 令牌类型，固定 "Bearer"
 */

/**
 * 用户资料响应数据
 * @typedef {Object} ProfileResponse
 * @property {number} userId - 用户 ID
 * @property {string} nickname - 昵称
 * @property {string} avatarUrl - 头像 URL
 * @property {number} gender - 性别：0=未知, 1=男, 2=女
 * @property {string} birthday - 生日，格式 yyyy-MM-dd
 * @property {string} extData - 扩展数据（JSON 字符串）
 */

/**
 * VIP 状态响应数据
 * @typedef {Object} VipStatusResponse
 * @property {boolean} active - 是否处于 VIP 有效期内
 * @property {number} levelId - VIP 等级 ID
 * @property {string} levelCode - VIP 等级编码（如 "vip_gold"）
 * @property {string} levelName - VIP 等级显示名称（如 "黄金会员"）
 * @property {number} weight - 等级权重，数值越大等级越高
 * @property {string | null} expireTime - VIP 过期时间，格式 yyyy-MM-ddTHH:mm:ss
 */

export {}
