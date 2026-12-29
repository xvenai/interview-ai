/* 封装 axios 用于发送请求 */
import axios from 'axios'
import { showFailToast } from 'vant'
import { getStorageToken, removeStorageToken } from '@/utils/storage'
import router from '@/router'

// 创建一个新的 axios 实例
const request = axios.create({
  baseURL: 'https://interview-api-t.itheima.net/',
  timeout: 20000,
})

// 添加请求拦截器
request.interceptors.request.use(
  function (config) {
    // 从本地存储中获取 token
    const token = getStorageToken()
    // 如果 token 存在，统一添加到请求头（Bearer 后面的空格不能删除）
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error)
  },
)

// 添加响应拦截器
request.interceptors.response.use(
  function (response) {
    // 对响应数据做点什么
    return response.data
  },
  function (error) {
    // 如果有错误响应
    if (error.response) {
      // 401 状态码，说明 token 失效
      if (error.response.status === 401) {
        removeStorageToken()
        router.push('/login')
        showFailToast('登录过期，请重新登录')
      } else {
        showFailToast((error.response.data as { message: string }).message)
      }
    }
    // 对响应错误做点什么
    return Promise.reject(error)
  },
)

export default request
