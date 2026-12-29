// 登录权证 token 的本地存储工具
const TOKEN_KEY = 'token'

// 获取 token
export const getStorageToken = (): string => {
  return localStorage.getItem(TOKEN_KEY) || ''
}

// 保存 token
export const setStorageToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token)
}

// 移除 token
export const removeStorageToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}
