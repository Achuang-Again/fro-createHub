# AI 编程规约 — CreateHub 前端项目

> **适用范围**：CreateHub（AI 文生图 / 文生视频）前端工程
> **技术栈**：Node.js v24+、npm 11+、React 18+（函数组件 + Hooks）、TypeScript、Vite、TanStack Query、Zustand
> **维护者**：AI 编码助手 & 前端工程团队
> **最后更新**：2026-05-31

---

## 核心原则（所有规则的上位约束）

| # | 原则 | 含义 |
|---|------|------|
| P1 | **可维护性 > 简洁性** | 不为少写几行代码而牺牲可读性 |
| P2 | **显式 > 隐式** | 数据流、依赖关系必须可看见 |
| P3 | **工具强制 > 口头约定** | 能用 ESLint / 类型系统固化的规则，不只写在文档里 |
| P4 | **为未来读者写代码** | 读者可能是六个月后的你自己 |

---

## 1. 项目目录结构

### 1.1 标准骨架（可直接复制）

```
src/
├── app/                          # 应用级配置
│   ├── providers/                # 全局 Provider 组合
│   │   ├── QueryProvider.tsx     # TanStack Query 配置
│   │   ├── ThemeProvider.tsx     # 主题 Provider
│   │   └── index.tsx             # 统一导出 ComposeProviders
│   ├── router/
│   │   ├── routes.tsx            # 路由集中定义
│   │   ├── guards.tsx            # 权限守卫
│   │   └── LazyLoad.tsx          # 懒加载包装
│   ├── App.tsx                   # 根组件
│   └── main.tsx                  # 入口文件
│
├── pages/                        # 页面级组件（对应路由）
│   ├── home/
│   │   ├── HomePage.tsx
│   │   ├── HomePage.module.css
│   │   └── index.ts              # barrel export
│   ├── canvas/
│   │   ├── CanvasPage.tsx
│   │   └── index.ts
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   └── index.ts
│   └── ...
│
├── features/                     # 业务功能模块
│   ├── image-generation/
│   │   ├── components/           # 该功能私有组件
│   │   ├── hooks/                # 该功能私有 hooks
│   │   ├── services/             # 该功能 API 调用
│   │   ├── types.ts              # 该功能类型定义
│   │   └── index.ts
│   ├── video-generation/
│   ├── user-auth/
│   ├── infinite-canvas/
│   └── ...
│
├── components/                   # 全局共享 UI 组件
│   ├── ui/                       # 原子组件（Button, Input, Modal...）
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   ├── Button.test.tsx
│   │   │   └── index.ts
│   │   └── ...
│   └── layout/                   # 布局组件（Header, Sidebar, Footer...）
│       ├── Header/
│       └── ...
│
├── shared/                       # 跨功能共享层
│   ├── hooks/                    # 通用 hooks（useDebounce, useClickOutside...）
│   ├── services/                 # 通用服务（HTTP 客户端、存储封装）
│   │   ├── http/
│   │   │   ├── client.ts         # axios 实例与拦截器
│   │   │   ├── types.ts          # ApiResponse<T>, ApiError
│   │   │   └── index.ts
│   │   └── storage/
│   │       ├── token.ts          # Token 安全存取
│   │       └── index.ts
│   ├── utils/                    # 纯函数工具（formatDate, clsx...）
│   ├── constants/                # 业务常量、配置开关
│   │   ├── endpoints.ts          # API 端点集中管理
│   │   ├── config.ts             # 功能开关、环境配置
│   │   └── messages.ts           # 用户可见文案（i18n 预留）
│   ├── types/                    # 全局共享类型
│   │   ├── api.ts
│   │   ├── user.ts
│   │   └── common.ts
│   └── styles/                   # 全局样式、CSS 变量、主题 token
│       ├── variables.css
│       ├── global.css
│       └── theme.ts
│
├── assets/                       # 静态资源（图片、字体、SVG）
│   └── ...
│
└── __tests__/                    # 跨模块集成测试（可选）
    └── ...
```

### 1.2 层级隔离原则

| 规则 | 说明 |
|------|------|
| **pages → features / components / shared** | 页面可导入功能模块、共享组件和 shared |
| **features → components / shared** | 功能模块可导入共享组件和 shared，**不可**导入其他 feature 或 page |
| **components → shared** | 共享 UI 组件只可导入 shared 层 |
| **shared → 无（仅第三方库）** | shared 层不可导入任何上层模块 |

```diff
+ // ✅ 正确：feature 导入 shared
+ import { useDebounce } from '@/shared/hooks'
+ import { imageGenerationApi } from '../services'

- // ❌ 禁止：feature 导入另一个 feature
- import { useVideoPlayer } from '@/features/video-generation'
```

```diff
+ // ✅ 正确：page 组合多个 feature
+ import { ImageGenerator } from '@/features/image-generation'
+ import { CanvasBoard } from '@/features/infinite-canvas'

- // ❌ 禁止：shared 导入 feature 或 page
- import { ImageGenerator } from '@/features/image-generation'
```

**理由**：严格的依赖方向（自上而下单向依赖）确保新增业务模块时不需要修改共享层，实现水平扩展。

---

## 2. 核心代码规范

### 2.1 命名规范

| 类别 | 规范 | 示例 |
|------|------|------|
| **文件（组件）** | PascalCase，与默认导出组件同名 | `UserProfile.tsx` |
| **文件（非组件）** | camelCase | `useDebounce.ts`, `formatDate.ts` |
| **文件（常量）** | camelCase | `endpoints.ts`, `config.ts` |
| **组件** | PascalCase | `ImageGenerator`, `CanvasBoard` |
| **变量 / 函数** | camelCase | `userName`, `handleSubmit` |
| **布尔变量** | is/has/can/should 前缀 | `isLoading`, `hasError` |
| **常量** | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT`, `API_BASE_URL` |
| **类型 / 接口** | PascalCase，I 前缀仅用于需要区分的同名场景 | `UserProfile`, `ApiResponse` |
| **枚举** | PascalCase，成员 PascalCase | `enum GenerationStatus { Pending, Running, Done }` |
| **事件处理** | handle + 动作 | `handleClick`, `handleSubmit` |
| **传给子组件的回调** | on + 动作 | `onClick`, `onSubmit` |

```diff
+ // ✅ 推荐
+ const isLoading = true
+ const MAX_RETRY_COUNT = 3
+ const handleGenerateClick = () => { ... }
+ <Button onClick={handleGenerateClick} />

- // ❌ 禁止
- const loading = true        // 布尔值缺少前缀
- const max_retry = 3         // 常量未使用 UPPER_SNAKE_CASE
- const click = () => { ... } // 事件处理缺少 handle 前缀
```

### 2.2 React 组件与 Hooks 编写规范

#### 组件规则

```tsx
// ✅ 推荐：函数声明式 + 明确的 Props 类型
interface UserCardProps {
  name: string
  avatar: string
  className?: string
}

function UserCard({ name, avatar, className }: UserCardProps) {
  return (
    <div className={clsx(styles.card, className)}>
      <img src={avatar} alt={`${name}的头像`} />
      <span>{name}</span>
    </div>
  )
}

export { UserCard }
```

```tsx
// ❌ 禁止：组件内定义组件
function Parent() {
  // ❌ 每次渲染都会创建新组件，导致卸载/重新挂载
  function Child() {
    return <div>child</div>
  }
  return <Child />
}
```

```tsx
// ❌ 禁止：直接修改 props
function Card({ data }: CardProps) {
  data.title = 'modified'  // ❌ 直接修改 props 对象
  return <div>{data.title}</div>
}
```

#### Hooks 规则

```tsx
// ✅ 推荐：自定义 Hook 封装复杂逻辑
function useImageGeneration(prompt: string) {
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [result, setResult] = useState<string | null>(null)

  const generate = useCallback(async () => {
    setStatus('running')
    try {
      const response = await imageGenerationService.generate(prompt)
      setResult(response.imageUrl)
      setStatus('done')
    } catch (error) {
      setStatus('error')
    }
  }, [prompt])

  return { status, result, generate }
}
```

```tsx
// ❌ 禁止：在条件语句中调用 Hook
function Component({ enabled }: Props) {
  if (enabled) {
    const data = useSomeHook()  // ❌ 违反 Hook 调用规则
  }
}
```

### 2.3 JSX/TSX 书写规范

```tsx
// ✅ 推荐
function Form() {
  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="提示词"
        value={prompt}
        onChange={handlePromptChange}
      />
      <Button type="submit" disabled={isSubmitting}>
        生成
      </Button>
    </form>
  )
}

// ✅ 推荐：多属性换行
<Button
  type="submit"
  disabled={isSubmitting}
  onClick={handleSubmit}
>
  提交
</Button>

// ✅ 推荐：Fragment 优先于无意义 div
<>
  <Header />
  <Main />
</>
```

```tsx
// ❌ 禁止：属性全部挤在一行
<Button type="submit" disabled={isSubmitting} onClick={handleSubmit} className="btn">提交</Button>

// ❌ 禁止：使用无意义的 div 包裹
<div>
  <Header />
  <Main />
</div>
```

### 2.4 TypeScript 强制要求

```tsx
// ✅ 推荐：精确类型声明
interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

function getUser(id: string): Promise<ApiResponse<User>> { ... }
```

```tsx
// ❌ 禁止：any 泛滥
function getUser(id: any): Promise<any> { ... }

// ❌ 禁止：用 as any 绕过类型检查
const data = response as any
data.someProperty  // 无类型保护
```

**类型声明文件组织方式**：
- 全局共享类型 → `src/shared/types/`
- 功能模块私有类型 → `features/<module>/types.ts`
- 第三方库类型扩展 → `src/shared/types/external.d.ts`

### 2.5 样式方案：CSS Modules + CSS 变量

**统一决策**：使用 **CSS Modules** 作为组件样式方案，**CSS 变量** 管理主题 token。禁止混用 styled-components / Emotion / 内联样式（动态值除外）。

```tsx
// ✅ 推荐：CSS Modules
import styles from './Button.module.css'

function Button({ className, ...props }: ButtonProps) {
  return (
    <button className={clsx(styles.button, className)} {...props} />
  )
}
```

```css
/* ✅ Button.module.css */
.button {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
}
```

```tsx
// ❌ 禁止：styled-components（与 CSS Modules 混用）
const StyledButton = styled.button`
  padding: 8px 16px;
`

// ❌ 禁止：内联样式对象（动态值除外）
<div style={{ padding: '8px', margin: '16px' }} />
```

### 2.6 导入顺序规范

```tsx
// ✅ 推荐：严格按以下顺序导入
// 1. React / 第三方库
import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import clsx from 'clsx'

// 2. 绝对路径（@/ 别名）
import { Button } from '@/components/ui/Button'
import { useDebounce } from '@/shared/hooks'
import { API_ENDPOINTS } from '@/shared/constants'

// 3. 相对路径
import { ImagePreview } from './ImagePreview'
import { useImageGeneration } from './hooks'

// 4. 样式文件（始终最后）
import styles from './ImageGenerator.module.css'
```

```tsx
// ❌ 禁止：混乱的导入顺序
import styles from './ImageGenerator.module.css'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'
import { ImagePreview } from './ImagePreview'
```

---

## 3. 危险代码与不可读代码 — 明确拒绝条款

### 3.1 useEffect 隐式依赖

```tsx
// ✅ 推荐：明确依赖 + 注释说明意图
useEffect(() => {
  // 当用户 ID 变化时重新加载用户数据
  fetchUserProfile(userId)
}, [userId])

// ✅ 推荐：空依赖需要注释说明为何只执行一次
useEffect(() => {
  // 仅在组件挂载时初始化 WebSocket 连接
  const ws = new WebSocket(wsUrl)
  return () => ws.close()
}, []) // eslint-disable-line react-hooks/exhaustive-deps -- 仅在挂载时建立连接
```

```tsx
// ❌ 禁止：隐式依赖不声明
useEffect(() => {
  fetchUserProfile(userId)  // ❌ userId 未出现在依赖数组中
}, [])
```

### 3.2 渲染阶段副作用

```tsx
// ✅ 推荐：副作用放在 useEffect 或事件处理中
useEffect(() => {
  document.title = `CreateHub - ${pageTitle}`
}, [pageTitle])
```

```tsx
// ❌ 禁止：在渲染阶段产生副作用
function Component() {
  setState('value')          // ❌ 渲染期间调用 setState
  window.addEventListener()  // ❌ 渲染期间订阅
  fetch('/api/data')         // ❌ 渲染期间发起网络请求
  return <div />
}
```

### 3.3 过时的第三方库模式

```tsx
// ✅ 推荐：使用 hooks 模式
import { useQuery } from '@tanstack/react-query'
const { data } = useQuery({ queryKey: ['user'], queryFn: fetchUser })

// ✅ 推荐：Zustand hooks
import { useAuthStore } from '@/features/user-auth'
const user = useAuthStore((state) => state.user)
```

```tsx
// ❌ 禁止：使用 Redux connect HOC
export default connect(mapStateToProps, mapDispatchToProps)(Component)

// ❌ 禁止：class 组件 + lifecycle 方法
class MyComponent extends React.Component { ... }
```

### 3.4 敏感数据安全

```tsx
// ✅ 推荐：Token 存储在 httpOnly cookie 或加密的 sessionStorage
import { tokenStorage } from '@/shared/services/storage'
tokenStorage.set(encryptedToken)  // 加密后存储
tokenStorage.get()                // 解密后使用

// ✅ 推荐：敏感数据不长期缓存
// 使用后立即清除，依赖 httpOnly cookie 自动管理生命周期
```

```tsx
// ❌ 禁止：明文存储 token 到 localStorage
localStorage.setItem('token', rawJwtToken)

// ❌ 禁止：在 Redux/Zustand 中持久化密码等敏感字段
persistMiddleware({ user: { password: '***' } })
```

### 3.5 非显式逻辑必须注释

```tsx
// ✅ 推荐：复杂正则附带伪代码
/**
 * 校验提示词格式：
 * 等价伪代码：
 *   1. 去除首尾空格
 *   2. 长度在 2-500 字符之间
 *   3. 不包含特殊控制字符（\x00-\x1F）
 */
const PROMPT_REGEX = /^[\u4e00-\u9fa5a-zA-Z0-9\s.,!?，。！？、\-\(\)\[\]]{2,500}$/

function isValidPrompt(prompt: string): boolean {
  return PROMPT_REGEX.test(prompt.trim())
}
```

```tsx
// ❌ 禁止：无任何解释的复杂正则
const r = /^[\u4e00-\u9fa5a-zA-Z0-9\s.,!?]{2,500}$/
if (r.test(s)) { ... }
```

---

## 4. 状态管理与数据流

### 4.1 Client State vs Server State

| 类型 | 工具 | 示例 |
|------|------|------|
| **Server State**（API 数据） | TanStack Query | 图片生成结果、用户信息、历史记录 |
| **Client State**（纯前端） | Zustand / useState | 主题、侧边栏展开、表单草稿、画布视口 |

```tsx
// ✅ 推荐：Server State 用 TanStack Query
const { data: images, isLoading } = useQuery({
  queryKey: ['images', userId, page],
  queryFn: () => imageService.getList(userId, page),
  staleTime: 5 * 60 * 1000,     // 5 分钟内不重复请求
  gcTime: 30 * 60 * 1000,       // 30 分钟后回收缓存
})

// ✅ 推荐：乐观更新
const { mutate: toggleLike } = useMutation({
  mutationFn: (imageId: string) => imageService.toggleLike(imageId),
  onMutate: async (imageId) => {
    await queryClient.cancelQueries({ queryKey: ['images'] })
    const previous = queryClient.getQueryData(['images'])
    queryClient.setQueryData(['images'], (old: Image[]) =>
      old.map((img) =>
        img.id === imageId ? { ...img, liked: !img.liked } : img
      )
    )
    return { previous }
  },
  onError: (_err, _id, context) => {
    queryClient.setQueryData(['images'], context?.previous)
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['images'] })
  },
})
```

```tsx
// ❌ 禁止：用 useState + useEffect 手动管理服务端状态
const [images, setImages] = useState([])
const [loading, setLoading] = useState(false)
useEffect(() => {
  setLoading(true)
  fetch('/api/images').then(r => r.json()).then(data => {
    setImages(data)
    setLoading(false)
  })
}, [])
```

### 4.2 全局状态使用限制

```tsx
// ✅ 推荐：仅用于真正跨层级共享的数据
// Zustand store — 认证状态
interface AuthState {
  user: User | null
  token: string | null
  login: (credentials: Credentials) => Promise<void>
  logout: () => void
}
const useAuthStore = create<AuthState>((set) => ({ ... }))

// Zustand store — 主题状态
interface ThemeState {
  mode: 'light' | 'dark'
  toggle: () => void
}
const useThemeStore = create<ThemeState>((set) => ({ ... }))
```

```tsx
// ❌ 禁止：将服务端数据放入全局状态
const useGlobalStore = create((set) => ({
  images: [],           // ❌ 应该用 TanStack Query
  userProfile: null,    // ❌ 应该用 TanStack Query
  notifications: [],    // ❌ 应该用 TanStack Query
}))
```

### 4.3 性能优化原则

```tsx
// ✅ 推荐：仅在 Profiler 确认瓶颈后使用
// 场景：CanvasItem 在大量列表中被频繁渲染，Profiler 确认不必要重渲染
const CanvasItem = React.memo(function CanvasItem({ item, onSelect }: CanvasItemProps) {
  return <div onClick={() => onSelect(item.id)}>{item.name}</div>
})

// ✅ 推荐：useCallback 用于传递给 memo 化子组件的回调
const handleSelect = useCallback((id: string) => {
  setSelectedIds((prev) => new Set(prev).add(id))
}, [])
```

```tsx
// ❌ 禁止：无理由全量包裹 memo/useMemo/useCallback
const App = React.memo(function App() {        // ❌ 根组件无需 memo
  const value = useMemo(() => 1 + 1, [])       // ❌ 简单计算无需 memo
  const handler = useCallback(() => {}, [])    // ❌ 未传给 memo 子组件
  return <div />
})
```

---

## 5. RESTful API 交互规范

### 5.1 HTTP 客户端封装

```tsx
// ✅ src/shared/services/http/client.ts
import axios from 'axios'
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import { tokenStorage } from '@/shared/services/storage'
import type { ApiResponse, ApiError } from './types'

const httpClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

// 请求拦截器：注入 Token
httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.get()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器：统一错误处理
httpClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse<unknown>>) => response,
  async (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clear()
      window.location.href = '/login'
    }
    // 可在此接入错误上报
    return Promise.reject(normalizeError(error))
  }
)

export { httpClient }
```

### 5.2 统一响应与错误类型

```tsx
// ✅ src/shared/services/http/types.ts
interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

interface ApiError {
  code: number
  message: string
  details?: Record<string, string[]>
}
```

### 5.3 Service 层架构

```tsx
// ✅ features/image-generation/services/imageService.ts
import { httpClient } from '@/shared/services/http'
import { API_ENDPOINTS } from '@/shared/constants/endpoints'
import type { ImageGenerationRequest, ImageGenerationResult } from '../types'

export const imageService = {
  generate(request: ImageGenerationRequest): Promise<ApiResponse<ImageGenerationResult>> {
    return httpClient
      .post(API_ENDPOINTS.IMAGE_GENERATE, request)
      .then((res) => res.data)
  },

  getById(id: string): Promise<ApiResponse<ImageGenerationResult>> {
    return httpClient
      .get(API_ENDPOINTS.IMAGE_DETAIL(id))
      .then((res) => res.data)
  },

  getList(params: PaginationParams): Promise<ApiResponse<PageData<ImageGenerationResult>>> {
    return httpClient
      .get(API_ENDPOINTS.IMAGE_LIST, { params })
      .then((res) => res.data)
  },
}
```

### 5.4 API 端点集中管理

```tsx
// ✅ src/shared/constants/endpoints.ts
export const API_ENDPOINTS = {
  // 图片生成
  IMAGE_GENERATE: '/api/v1/images/generate',
  IMAGE_LIST: '/api/v1/images',
  IMAGE_DETAIL: (id: string) => `/api/v1/images/${id}` as const,

  // 视频生成
  VIDEO_GENERATE: '/api/v1/videos/generate',
  VIDEO_LIST: '/api/v1/videos',

  // 用户
  AUTH_LOGIN: '/api/v1/auth/login',
  AUTH_REGISTER: '/api/v1/auth/register',
  USER_PROFILE: '/api/v1/user/profile',
} as const
```

```tsx
// ❌ 禁止：组件内直接调用 HTTP 客户端或硬编码路径
function ImageGenerator() {
  const generate = async () => {
    // ❌ 组件内直接使用 axios
    const res = await axios.post('https://api.example.com/v1/images/generate', data)
    // ❌ 硬编码 URL
    const res2 = await fetch('/api/v1/images/generate', { method: 'POST', body: ... })
  }
}
```

### 5.5 请求取消与竞态防护

```tsx
// ✅ 推荐：TanStack Query 自动处理竞态
const { data } = useQuery({
  queryKey: ['images', prompt],
  queryFn: ({ signal }) => imageService.search(prompt, { signal }),
})

// ✅ 推荐：手动请求时使用 AbortController
function useSearch() {
  const [results, setResults] = useState<SearchResult[]>([])

  const search = useCallback(async (query: string) => {
    const controller = new AbortController()
    try {
      const data = await imageService.search(query, { signal: controller.signal })
      setResults(data)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      throw error
    }
    return () => controller.abort()
  }, [])

  return { results, search }
}
```

### 5.6 加载 / 空 / 错误三态 UI

```tsx
// ✅ 推荐：统一三态处理
function ImageList() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['images'],
    queryFn: imageService.getList,
  })

  if (isLoading) return <LoadingSkeleton count={6} />
  if (isError) return <ErrorDisplay error={error} onRetry={refetch} />
  if (!data?.items.length) return <EmptyState message="暂无生成记录" />

  return (
    <ul>
      {data.items.map((item) => (
        <ImageCard key={item.id} item={item} />
      ))}
    </ul>
  )
}
```

```tsx
// ❌ 禁止：忽略错误和空状态
function ImageList() {
  const [images] = useState([])
  return (
    <ul>
      {images.map((item) => <ImageCard key={item.id} item={item} />)}
    </ul>
  )
  // ❌ 无 loading、无 error、无 empty 状态
}
```

---

## 6. 可扩展性与架构弹性

### 6.1 配置驱动设计

```tsx
// ✅ src/shared/constants/config.ts
export const APP_CONFIG = {
  maxPromptLength: 500,
  maxImageResolution: 4096,
  supportedImageRatios: ['1:1', '16:9', '9:16', '4:3'] as const,
  features: {
    videoGeneration: import.meta.env.VITE_FEATURE_VIDEO === 'true',
    canvasMode: import.meta.env.VITE_FEATURE_CANVAS === 'true',
  },
} as const

// ✅ src/shared/constants/messages.ts（i18n 预留）
export const MESSAGES = {
  common: {
    loading: '加载中...',
    networkError: '网络错误，请稍后重试',
    unauthorized: '请先登录',
  },
  generation: {
    promptRequired: '请输入提示词',
    generating: '正在生成中，请稍候...',
    success: '生成成功！',
  },
} as const
```

```tsx
// ❌ 禁止：硬编码文案和配置
if (prompt.length > 500) {      // ❌ 魔法数字
  alert('提示词太长了')          // ❌ 硬编码中文，无法 i18n
}
```

### 6.2 通用组件接口规范

```tsx
// ✅ 推荐：透传 className / style / ref，使用 forwardRef
import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styles from './Button.module.css'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary' | 'danger'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = 'primary', loading, className, children, disabled, ...rest }, ref) {
    return (
      <button
        ref={ref}
        className={clsx(styles.button, styles[variant], className)}
        disabled={disabled || loading}
        {...rest}
      >
        {loading ? <Spinner size="sm" /> : children}
      </button>
    )
  }
)

export { Button, type ButtonProps }
```

```tsx
// ❌ 禁止：不透传标准属性
function Button({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick}>{children}</button>
  // ❌ 无法传 className、style、ref、disabled 等
}
```

### 6.3 路由设计

```tsx
// ✅ src/app/router/routes.tsx
import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'

const HomePage = lazy(() => import('@/pages/home'))
const CanvasPage = lazy(() => import('@/pages/canvas'))
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AuthGuard><MainLayout /></AuthGuard>,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'canvas', element: <CanvasPage /> },
    ],
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]
```

### 6.4 错误边界与全局异常捕获

```tsx
// ✅ 页面级 ErrorBoundary
import { Component, type ReactNode, type ErrorInfo } from 'react'

interface Props { children: ReactNode; fallback?: ReactNode }
interface State { hasError: boolean; error: Error | null }

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // 上报错误监控（Sentry 等）
    errorReporter.captureException(error, { contexts: { react: info } })
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <ErrorFallback error={this.state.error} />
    }
    return this.props.children
  }
}

// ✅ 全局 unhandledrejection 兜底（main.tsx）
window.addEventListener('unhandledrejection', (event) => {
  errorReporter.captureException(event.reason)
})
```

### 6.5 主题与样式扩展

```css
/* ✅ src/shared/styles/variables.css */
:root {
  --color-primary: #6366f1;
  --color-primary-hover: #4f46e5;
  --color-bg: #ffffff;
  --color-text: #1f2937;
  --color-text-secondary: #6b7280;
  --color-border: #e5e7eb;
  --color-error: #ef4444;

  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.25rem;

  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px rgb(0 0 0 / 0.1);
}

/* 暗色主题 */
[data-theme="dark"] {
  --color-bg: #111827;
  --color-text: #f9fafb;
  --color-text-secondary: #9ca3af;
  --color-border: #374151;
}
```

### 6.6 微前端 / 模块联邦预留

```
# 目录隔离建议（为未来模块联邦预留）
# 每个 feature 保持独立入口文件 index.ts，可独立构建
# 避免 feature 之间的直接依赖
# 共享依赖通过 shared 层统一管理

features/
  image-generation/
    index.ts          # 公开 API，可作远程模块入口
    remote-entry.ts   # （预留）Webpack Module Federation 入口
```

---

## 7. 质量与工程保障

### 7.1 工具链配置要求

| 工具 | 用途 | 强制级别 |
|------|------|----------|
| ESLint | 代码质量 + 规则检查 | 必须，CI 阻断 |
| Prettier | 代码格式化 | 必须，保存时自动格式化 |
| Husky | Git hooks | 必须，pre-commit 触发 |
| lint-staged | 增量检查 | 必须，仅检查暂存文件 |
| TypeScript | 类型检查 | 必须，`strict: true` |

```json
// ✅ package.json 中 lint-staged 配置
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{css,json,md}": ["prettier --write"]
  }
}
```

### 7.2 测试策略

```tsx
// ✅ 推荐：关键路径单元测试
import { render, screen, fireEvent } from '@testing-library/react'
import { ImageGenerator } from '../ImageGenerator'

describe('ImageGenerator', () => {
  it('应在提示词为空时禁用生成按钮', () => {
    render(<ImageGenerator />)
    const button = screen.getByRole('button', { name: /生成/ })
    expect(button).toBeDisabled()
  })

  it('应在点击生成后显示加载状态', async () => {
    render(<ImageGenerator />)
    fireEvent.change(screen.getByLabelText(/提示词/), {
      target: { value: '一只猫' },
    })
    fireEvent.click(screen.getByRole('button', { name: /生成/ }))
    expect(await screen.findByText(/正在生成中/)).toBeInTheDocument()
  })
})
```

**覆盖率要求**：
- 核心业务逻辑（生成、认证、画布操作）：≥ 80%
- 共享组件（Button, Modal, Input 等）：≥ 90%
- 工具函数（utils）：100%

### 7.3 日志与监控

```tsx
// ✅ 推荐：日志级别封装
// src/shared/utils/logger.ts
type LogLevel = 'debug' | 'info' | 'warn' | 'error'

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0, info: 1, warn: 2, error: 3,
}

const currentLevel: LogLevel = (import.meta.env.VITE_LOG_LEVEL as LogLevel) ?? 'error'

export const logger = {
  debug: (...args: unknown[]) => {
    if (LOG_LEVELS[currentLevel] <= LOG_LEVELS.debug) console.debug(...args)
  },
  info: (...args: unknown[]) => {
    if (LOG_LEVELS[currentLevel] <= LOG_LEVELS.info) console.info(...args)
  },
  warn: (...args: unknown[]) => {
    if (LOG_LEVELS[currentLevel] <= LOG_LEVELS.warn) console.warn(...args)
  },
  error: (...args: unknown[]) => {
    if (LOG_LEVELS[currentLevel] <= LOG_LEVELS.error) console.error(...args)
  },
}
```

```tsx
// ❌ 禁止：生产环境 console.log
console.log('debug info')  // ❌ 直接用 console.log
```

**Sentry 预留接口**：

```tsx
// src/shared/services/monitor.ts
export const errorReporter = {
  init(dsn: string) { /* Sentry.init({ dsn }) */ },
  captureException(error: unknown, context?: Record<string, unknown>) {
    /* Sentry.captureException(error, { contexts: context }) */
  },
  captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info') {
    /* Sentry.captureMessage(message, level) */
  },
}
```

### 7.4 性能预算

| 指标 | 阈值 | 说明 |
|------|------|------|
| 首屏 FCP | ≤ 1.5s | First Contentful Paint |
| LCP | ≤ 2.5s | Largest Contentful Paint |
| CLS | ≤ 0.1 | Cumulative Layout Shift |
| 主包大小 | ≤ 200KB gzip | 不含懒加载路由 |
| 单个依赖 | ≤ 50KB gzip | 引入新依赖需评估体积 |

```tsx
// ✅ 推荐：路由级懒加载
const CanvasPage = lazy(() => import('@/pages/canvas'))

// ✅ 推荐：大型库动态导入
const handleExport = async () => {
  const { exportToPDF } = await import('@/shared/utils/pdfExport')
  await exportToPDF(canvasRef.current)
}
```

```tsx
// ❌ 禁止：在入口文件导入所有大型库
import * as _ from 'lodash'         // ❌ 整体导入 ~70KB
import { fabric } from 'fabric'     // ❌ 首屏不需要
import * as THREE from 'three'      // ❌ 应按需导入
```

### 7.5 提交规范

```
# Conventional Commits 格式
<type>(<scope>): <subject>

# 常用 type
feat:     新功能
fix:      修复 bug
refactor: 重构（不影响功能）
docs:     文档变更
style:    代码格式（不影响逻辑）
test:     添加/修改测试
chore:    构建/工具变更
perf:     性能优化

# 示例
feat(canvas): 添加无限画布缩放功能
fix(auth): 修复 token 过期后未跳转登录页
refactor(http): 重构拦截器错误处理逻辑
```

**分支命名**：
- `feat/<feature-name>` — 新功能
- `fix/<issue-id>-<description>` — 修复
- `refactor/<description>` — 重构
- `release/<version>` — 发布

---

## 8. 安全与无障碍（a11y）

### 8.1 防止 XSS

```tsx
// ✅ 推荐：所有用户输入在输出时由 React 自动转义
<p>{userInput}</p>  // ✅ React 自动转义

// ✅ 推荐：必须使用 dangerouslySetInnerHTML 时，先消毒
import DOMPurify from 'dompurify'

function RichContent({ html }: { html: string }) {
  const sanitized = DOMPurify.sanitize(html)
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />
}
```

```tsx
// ❌ 禁止：未消毒的 dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{ __html: userInput }} />  // ❌ XSS 风险
```

### 8.2 语义化 HTML

```tsx
// ✅ 推荐：语义化标签
<nav aria-label="主导航">
  <ul>
    <li><a href="/">首页</a></li>
    <li><a href="/canvas">画布</a></li>
  </ul>
</nav>

<main>
  <h1>AI 图片生成</h1>
  <form onSubmit={handleSubmit}>
    <label htmlFor="prompt">提示词</label>
    <input id="prompt" type="text" value={prompt} onChange={handleChange} />
    <button type="submit">生成</button>
  </form>
</main>
```

```tsx
// ❌ 禁止：div 模拟一切交互
<div onClick={handleNavigate}>首页</div>           // ❌ 应该用 <a> 或 <button>
<div onClick={handleSubmit}>提交</div>             // ❌ 应该用 <button>
<div role="button" tabIndex={0}>点击</div>         // ❌ 应该用原生 <button>
```

### 8.3 键盘可访问性与焦点管理

```tsx
// ✅ 推荐：路由切换后重置焦点
function ScrollToTopAndFocus() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    mainRef.current?.focus()
    window.scrollTo(0, 0)
  }, [pathname])

  return <main ref={mainRef} tabIndex={-1} />
}

// ✅ 推荐：模态框焦点捕获
function Modal({ isOpen, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal()
    } else {
      dialogRef.current?.close()
    }
  }, [isOpen])

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {children}
    </dialog>
  )
}
```

### 8.4 ARIA 属性

```tsx
// ✅ 推荐：当语义标签无法表达时补充 ARIA
<div
  role="progressbar"
  aria-valuenow={progress}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-label="图片生成进度"
>
  {progress}%
</div>

// ✅ 推荐：图标按钮必须有可访问名称
<button aria-label="删除图片">
  <TrashIcon aria-hidden="true" />
</button>
```

```tsx
// ❌ 禁止：无语义且无 ARIA 的交互元素
<div onClick={handleDelete}>
  <TrashIcon />
</div>
```

---

## 附录 A：ESLint 推荐规则

```json
{
  "rules": {
    "no-console": ["error", { "allow": ["warn", "error"] }],
    "no-debugger": "error",
    "no-alert": "error",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "@typescript-eslint/explicit-function-return-type": ["warn", { "allowExpressions": true }],
    "no-restricted-imports": ["error", {
      "patterns": ["@/features/*/*"]
    }]
  }
}
```

---

## 附录 B：快速检查清单

在提交代码前，AI 和人工审核者应检查：

- [ ] 文件放置是否符合目录结构规范？
- [ ] 导入顺序是否正确（第三方 > @/ > 相对 > 样式）？
- [ ] 是否有 `any` 类型？是否有合理理由？
- [ ] 新增 API 调用是否通过 Service 层？端点是否注册到 `endpoints.ts`？
- [ ] 是否有 `console.log` 残留？
- [ ] 新增组件是否透传 `className` / `ref`？
- [ ] 是否有 `dangerouslySetInnerHTML` 未经消毒？
- [ ] 是否考虑了 loading / error / empty 三态？
- [ ] 新增依赖体积是否合理（< 50KB gzip）？
- [ ] Commit message 是否符合 Conventional Commits？
- [ ] useEffect 依赖是否完整声明？
- [ ] 是否有硬编码文案/路径/魔法数字？
