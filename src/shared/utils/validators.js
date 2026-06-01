/**
 * 表单校验工具函数
 *
 * 所有校验函数返回 { valid: boolean, message: string } 结构，
 * 便于在表单组件中统一处理校验结果和错误提示。
 */

/** 用户名正则：3~64 位，支持字母/数字/下划线/中文 */
const USERNAME_REGEX = /^[a-zA-Z0-9_\u4e00-\u9fa5]{3,64}$/

/** 手机号正则：1 开头 11 位数字 */
const PHONE_REGEX = /^1\d{10}$/

/** 邮箱正则 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** 密码最小长度 */
const PASSWORD_MIN_LENGTH = 8
/** 密码最大长度 */
const PASSWORD_MAX_LENGTH = 64

/**
 * 校验用户名
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
export function validateUsername(value) {
  if (!value || !value.trim()) {
    return { valid: false, message: '请输入用户名' }
  }
  if (value.trim().length < 3) {
    return { valid: false, message: '用户名长度不能少于 3 个字符' }
  }
  if (value.trim().length > 64) {
    return { valid: false, message: '用户名长度不能超过 64 个字符' }
  }
  if (!USERNAME_REGEX.test(value.trim())) {
    return { valid: false, message: '用户名只能包含字母、数字、下划线和中文' }
  }
  return { valid: true, message: '' }
}

/**
 * 校验手机号
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
export function validatePhone(value) {
  if (!value || !value.trim()) {
    return { valid: false, message: '请输入手机号' }
  }
  if (!PHONE_REGEX.test(value.trim())) {
    return { valid: false, message: '手机号格式不正确（11 位数字，1 开头）' }
  }
  return { valid: true, message: '' }
}

/**
 * 校验邮箱
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
export function validateEmail(value) {
  if (!value || !value.trim()) {
    return { valid: false, message: '请输入邮箱地址' }
  }
  if (!EMAIL_REGEX.test(value.trim())) {
    return { valid: false, message: '邮箱格式不正确' }
  }
  return { valid: true, message: '' }
}

/**
 * 校验密码
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
export function validatePassword(value) {
  if (!value) {
    return { valid: false, message: '请输入密码' }
  }
  if (value.length < PASSWORD_MIN_LENGTH) {
    return { valid: false, message: `密码长度不能少于 ${PASSWORD_MIN_LENGTH} 位` }
  }
  if (value.length > PASSWORD_MAX_LENGTH) {
    return { valid: false, message: `密码长度不能超过 ${PASSWORD_MAX_LENGTH} 位` }
  }
  return { valid: true, message: '' }
}

/**
 * 校验确认密码
 * @param {string} value - 确认密码值
 * @param {string} password - 原始密码值
 * @returns {{ valid: boolean, message: string }}
 */
export function validateConfirmPassword(value, password) {
  if (!value) {
    return { valid: false, message: '请再次输入密码' }
  }
  if (value !== password) {
    return { valid: false, message: '两次输入的密码不一致' }
  }
  return { valid: true, message: '' }
}

/**
 * 校验短信验证码
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
export function validateSmsCode(value) {
  if (!value || !value.trim()) {
    return { valid: false, message: '请输入短信验证码' }
  }
  if (value.trim().length < 4 || value.trim().length > 8) {
    return { valid: false, message: '验证码长度为 4~8 位' }
  }
  return { valid: true, message: '' }
}

/**
 * 密码强度评估
 * @param {string} value
 * @returns {{ level: number, label: string, color: string }}
 *    level: 0=空, 1=弱, 2=中, 3=强
 */
export function getPasswordStrength(value) {
  if (!value) return { level: 0, label: '', color: '' }

  let score = 0
  if (value.length >= PASSWORD_MIN_LENGTH) score++
  if (value.length >= 12) score++
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++
  if (/\d/.test(value)) score++
  if (/[^a-zA-Z0-9]/.test(value)) score++

  if (score <= 2) return { level: 1, label: '弱', color: 'var(--color-error)' }
  if (score <= 4) return { level: 2, label: '中', color: 'var(--color-warning)' }
  return { level: 3, label: '强', color: 'var(--color-success)' }
}
