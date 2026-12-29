// 通用服务器返回格式
export interface ServiceResponse<T> {
  code: number
  message: string
  data: T // T 表示变化的类型（泛型）
}
