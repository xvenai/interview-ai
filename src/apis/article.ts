import request from '@/utils/request'
import type { ServiceResponse } from './common'

// 获取面经列表参数
export interface ArticlesParams {
  current?: number
  keyWord?: string
  pageSize?: number
  sorter?: string
  stem?: string
}

// 文章列表项
export interface ArticleRowItem {
  id: string
  avatar: string
  collectFlag: number
  content: string
  createdAt: string
  creator: string
  likeCount: number | string
  likeFlag: number
  stem: string
  views: number | string
}

// 获取面经列表返回数据
export interface ArticlesResponse {
  current: number
  pageSize: number
  pageTotal: number
  rows: ArticleRowItem[] // 文章列表
  total: number
}

// 获取面经列表
export const getArticlesAPI = (
  params: ArticlesParams,
): Promise<ServiceResponse<ArticlesResponse>> => {
  return request.get('/h5/interview/query', {
    // 接口文档的 query 参数，在 axios 中通过 params 配置项传递
    params: {
      current: params.current || 1, // 当前页
      pageSize: params.pageSize || 10, // 每页条数
      sorter: params.sorter, // 排序字段：传 weight_desc 获取推荐，不传获取最新
    },
  })
}

// 获取单个面经详情
export const getArticleDetailAPI = (
  id: string,
): Promise<ServiceResponse<ArticleRowItem>> => {
  return request.get('/h5/interview/show', { params: { id } })
}

// 点赞（optType 1）
export const updateLikeAPI = (id: string) => {
  return request.post('/h5/interview/opt', { id, optType: 1 })
}

// 收藏（optType 2）
export const updateCollectAPI = (id: string) => {
  return request.post('/h5/interview/opt', { id, optType: 2 })
}
