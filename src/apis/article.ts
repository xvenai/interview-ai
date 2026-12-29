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
  collectFlag?: number
  content: string
  createdAt: string
  creator: string
  likeCount: number | string
  likeFlag?: number
  stem: string
  views: number | string
}

// 收藏/点赞列表参数
export interface OptListParams {
  page?: number
  pageSize?: number
  optType?: number
}

// 收藏/点赞列表返回数据
export interface OptListResponse {
  rows: ArticleRowItem[]
  pageTotal: number
  total: number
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
export const getArticleDetailAPI = (id: string): Promise<ServiceResponse<ArticleRowItem>> => {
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

// 上报浏览记录（optType 3）
// 注意：该接口与点赞/收藏一样是「开关」语义，重复上报同一条会把记录删除，
// 所以调用前需先确认这条帖子还没在历史里，见 ArticleView 的 recordHistory
export const updateHistoryAPI = (id: string) => {
  return request.post('/h5/interview/opt', { id, optType: 3 })
}

// 获取我的收藏列表
export const getArticlesCollectAPI = (
  params: OptListParams,
): Promise<ServiceResponse<OptListResponse>> => {
  return request.get('/h5/interview/opt/list', {
    params: {
      page: params.page || 1, // 当前页
      pageSize: params.pageSize || 5, // 每页条数
      optType: 2, // 操作类型：1->点赞，2->收藏
    },
  })
}

// 获取我的喜欢列表
export const getArticlesLikeAPI = (
  params: OptListParams,
): Promise<ServiceResponse<OptListResponse>> => {
  return request.get('/h5/interview/opt/list', {
    params: {
      page: params.page, // 当前页
      pageSize: params.pageSize || 5, // 可选
      optType: 1, // 表示喜欢
    },
  })
}

// 获取我的浏览历史（optType 3：接口实测与 1/2 同一地址，仅类型不同）
export const getArticlesHistoryAPI = (
  params: OptListParams,
): Promise<ServiceResponse<OptListResponse>> => {
  return request.get('/h5/interview/opt/list', {
    params: {
      page: params.page || 1, // 当前页
      pageSize: params.pageSize || 5, // 每页条数
      optType: 3, // 操作类型：3->浏览记录
    },
  })
}
