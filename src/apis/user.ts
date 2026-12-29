import request from '@/utils/request'
import type { ServiceResponse } from './common'

// 请求参数：username 和 password
interface UserData {
  username: string
  password: string
}

// 登录接口返回结果
interface LoginResult {
  code: number
  message: string
  data: {
    token: string
    currentAuthority: string
    status: string
    type: string
  }
}

// 当前登录用户信息
export interface UserProfile {
  id: string
  username: string
  name: string | null
  avatar: string
  createdAt: string
  updatedAt: string
}

// 登录接口
export const loginAPI = (data: UserData) => {
  return request.post<unknown, LoginResult>('/h5/user/login', data)
}

// 注册接口
export const registerAPI = (data: UserData) => {
  return request.post('/h5/user/register', data)
}

// 获取用户信息
export const getUserProfileAPI = (): Promise<ServiceResponse<UserProfile>> => {
  return request.get('/h5/user/currentUser')
}

// 退出登录接口
export const logoutAPI = () => {
  return request.get('/h5/user/logout')
}
