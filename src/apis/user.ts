import request from '@/utils/request'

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

// 登录接口
export const loginAPI = (data: UserData) => {
  return request.post<unknown, LoginResult>('/h5/user/login', data)
}

// 注册接口
export const registerAPI = (data: UserData) => {
  return request.post('/h5/user/register', data)
}
