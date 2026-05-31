/**
 * 用户可见文案集中管理（i18n 预留）
 * 禁止在组件中硬编码中文文案，统一从此处引用
 */
export const MESSAGES = {
  common: {
    loading: '加载中...',
    networkError: '网络错误，请稍后重试',
    unauthorized: '请先登录',
    confirm: '确认',
    cancel: '取消',
  },

  nav: {
    home: '首页',
    features: '功能',
    pricing: '价格',
    about: '关于',
    login: '登录',
    register: '注册',
    dashboard: '控制台',
    startCreating: '立即开始创作',
  },

  hero: {
    title: '用 AI 重塑视觉创作',
    subtitle: '从文字到图像，从图像到视频，无限画布释放想象',
    ctaPrimary: '立即开始创作',
    ctaSecondary: '了解功能',
  },

  features: {
    title: '核心功能',
    subtitle: '一站式 AI 创作工具，满足你所有的视觉创意需求',
    textToImage: 'AI 文生图',
    textToImageDesc: '输入文字描述，AI 即刻为你生成高质量图片。支持多种风格、分辨率和比例。',
    textToVideo: 'AI 文生视频',
    textToVideoDesc: '将静态图像和文字描述转化为动态视频，支持关键帧控制和镜头切换。',
    infiniteCanvas: '无限画布',
    infiniteCanvasDesc: '在无限延伸的画布上自由排列、组合你的创作成果，激发无限灵感。',
    aiAgent: 'AI 创作助手',
    aiAgentDesc: '智能 Agent 理解你的创意意图，自动优化提示词、推荐风格和参数配置。',
    assetManagement: '资产管理',
    assetManagementDesc: '集中管理你的模型、作品和资金，清晰掌握每一笔创作记录。',
    vipPrivilege: 'VIP 特权',
    vipPrivilegeDesc: '解锁更高分辨率、更快生成速度、更多模型选择和专属客服支持。',
  },

  vip: {
    title: '选择适合你的计划',
    subtitle: '解锁更多创作可能，提升你的创作效率',
    free: '免费版',
    pro: '专业版',
    max: '旗舰版',
    month: '/月',
    recommended: '推荐',
    getStarted: '立即开通',
    contactSales: '联系销售',
    features_label: {
      dailyGenerations: '每日生成次数',
      resolution: '最高分辨率',
      models: '可用模型数',
      speed: '生成速度',
      canvas: '画布存储',
      support: '客服支持',
    },
  },

  stats: {
    title: '已有 {count}+ 创作者加入',
    subtitle: '加入我们，开启你的 AI 创作之旅',
  },

  cta: {
    title: '准备好开始创作了吗？',
    subtitle: '免费注册，立即体验 AI 驱动的视觉创作',
    button: '免费注册',
  },

  footer: {
    copyright: '© 2026 CreateHub. All rights reserved.',
    product: '产品',
    company: '公司',
    legal: '法律',
    privacy: '隐私政策',
    terms: '服务条款',
  },
}
