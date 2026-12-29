/* 封装 axios 用于发送请求 */
import axios from 'axios'
import { showFailToast } from 'vant'
import { getStorageToken } from '@/utils/storage'

// 创建一个新的 axios 实例
const request = axios.create({
  baseURL: 'https://interview-api-t.itheima.net/',
  timeout: 20000,
})

// 添加请求拦截器
request.interceptors.request.use(
  function (config) {
    // 携带登录权证 token
    const token = getStorageToken()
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
    // 如果有错误响应，统一轻提示后端错误原因
    if (error.response) {
      showFailToast((error.response.data as { message: string }).message)
    }
    // 对响应错误做点什么
    return Promise.reject(error)
  },
)

export default request
