/**
 * 图片地址适配
 *
 * 站点发布到 GitHub Pages 后走的是 HTTPS，而接口返回的头像、正文图片是
 * http://teachoss.itheima.net/... 开头的地址，该图床本身不支持 HTTPS，
 * 浏览器会按「混合内容（Mixed Content）」策略直接拦截，表现为头像一片空白。
 * 处理方式：http 图片统一改走 HTTPS 图片代理，代理也失败时回退到本地默认头像。
 */

// 本地兜底头像，放在 public 目录，随 dist 一起发布
export const DEFAULT_AVATAR = './avatar-default.png'

// 支持抓取 http 源站的 HTTPS 图片代理
const IMG_PROXY = 'https://wsrv.nl/?url='

/** 把 http 图片地址改写为走代理的 https 地址 */
export const secureImg = (url?: string) => {
  if (!url) return DEFAULT_AVATAR
  return /^http:\/\//i.test(url) ? IMG_PROXY + encodeURIComponent(url) : url
}

/** 富文本内容里内嵌的 http 资源同样改写 */
export const secureHtml = (html?: string) =>
  html?.replace(
    /(src|href)="(http:\/\/[^"]+)"/gi,
    (_, attr: string, url: string) => `${attr}="${IMG_PROXY}${encodeURIComponent(url)}"`,
  )

/** 图片加载失败时回退到本地默认头像，避免留下空白 */
export const onImgError = (e: Event) => {
  const img = e.target as HTMLImageElement
  if (img.dataset.fallback) return
  img.dataset.fallback = '1'
  img.src = DEFAULT_AVATAR
}
