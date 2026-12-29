import { createRouter, createWebHashHistory } from 'vue-router'
import { getStorageToken } from '@/utils/storage'

// 路由懒加载：页面组件按需打包，访问时才加载
const ArticleView = () => import('@/views/ArticleView.vue')
const HistoryView = () => import('@/views/HistoryView.vue')
const LayoutView = () => import('@/views/LayoutView.vue')
const LoginView = () => import('@/views/LoginView.vue')
const RegisterView = () => import('@/views/RegisterView.vue')
const HomeView = () => import('@/views/tabbar/HomeView.vue')
const CollectView = () => import('@/views/tabbar/CollectView.vue')
const LikeView = () => import('@/views/tabbar/LikeView.vue')
const UserView = () => import('@/views/tabbar/UserView.vue')

const router = createRouter({
  // 静态网站托管使用 Hash 路由模式
  history: createWebHashHistory(import.meta.env.BASE_URL),
  // 滚动行为：进入新页面回到顶部，返回时恢复原位置
  // 修复：首页 van-list 无限滚动后点进详情，沿用列表滚动高度导致详情顶部被顶出视口
  scrollBehavior(to, from, savedPosition) {
    // 浏览器前进/后退带回原位置（如从详情返回列表，仍停在原来那条帖子）
    if (savedPosition) return savedPosition
    // 其余情况一律从顶部开始
    return { top: 0 }
  },
  routes: [
    {
      path: '/article/:id',
      component: ArticleView, // 文章详情页
      meta: {
        title: '文章详情',
      },
    },
    {
      path: '/history',
      component: HistoryView, // 历史记录（个人中心进入，不带底部导航）
      meta: {
        title: '历史记录',
      },
    },
    {
      path: '/login',
      component: LoginView, // 登录页
      meta: {
        title: '登录',
      },
    },
    {
      path: '/register',
      component: RegisterView, // 注册页
      meta: {
        title: '注册',
      },
    },
    {
      path: '/',
      component: LayoutView, // 首页布局容器
      redirect: '/home', // 重定向到首页
      children: [
        {
          path: 'home',
          component: HomeView, // 首页
          meta: {
            title: '首页',
          },
        },
        {
          path: 'collect',
          component: CollectView, // 收藏
          meta: {
            title: '收藏',
          },
        },
        {
          path: 'like',
          component: LikeView, // 喜欢
          meta: {
            title: '喜欢',
          },
        },
        {
          path: 'user',
          component: UserView, // 我的
          meta: {
            title: '我的',
          },
        },
      ],
    },
  ],
})

// 路由白名单
const whiteList = ['/login', '/register']

// 路由守卫 - beforeEach 前置导航守卫
router.beforeEach((to) => {
  // 如有路由中有标题信息
  if (to.meta.title) {
    // 设置页面标题为：标题名称 | 网站名称
    document.title = to.meta.title + ' | 面经'
  }
  // 路由鉴权
  const token = getStorageToken()
  // 是否有 token
  if (token) {
    return true // 有 token 放行跳转到 to.path
  } else if (whiteList.includes(to.path)) {
    return true // 白名单也放行
  } else {
    return '/login' // 重定向到登录页
  }
})

export default router
