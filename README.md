# 面经 · interview-ai

《Web 前端开发框架》第四章课程项目 —— 基于 **Vue 3 + TypeScript** 的移动端「面经」刷题 H5 应用。

| 项目信息 | 内容 |
| --- | --- |
| 姓名 | 孙梓锋 |
| 班级 | 计算机 2 班 |
| 学号 | 25137010231 |
| 类型 | 移动端 H5（VW 适配，设计稿宽度 375px） |
| 后端 | 课程演示接口 `https://interview-api-t.itheima.net/` |

---

## 一、功能清单

- **账号**：登录、注册、退出登录（二次确认）
- **首页**：`推荐` / `最新` 双 Tab 切换、下拉刷新、触底无限滚动、结束文案与空数据占位
- **列表页**：面经（推荐）、收藏、喜欢 —— 三个 Tab 独立分页缓存，切换不重复请求
- **详情**：文章正文渲染、**点赞** / **收藏**（乐观更新，失败自动回滚）
- **个人中心**：用户信息、**历史记录**、我的收藏、我的喜欢、退出登录
- **鉴权**：请求拦截器自动附加 `Authorization: Bearer <token>`；响应 401 时清除本地 token 并跳转登录页；路由守卫白名单仅放行 `login` / `register`
- **体验**：页面标题随路由变化、加载轻提示（失败必关闭，不卡遮罩）、主题色统一为 `#fa6d1d`

## 二、技术栈

| 依赖 | 版本 | 用途 |
| --- | --- | --- |
| Vue | ^3.5.x | 组合式 API + `<script setup>` |
| TypeScript | ~5.9 | 全量类型，接口返回均有 `interface` 定义 |
| Vite | ^7.x | 构建、dev server、`vue-devtools` |
| Vue Router | ^4.5 | **Hash 模式** + 全部路由懒加载 |
| Pinia | ^3.x | 状态管理 |
| Vant | ^4.9 | 移动端组件库，**按需引入**（`unplugin-vue-components` + VantResolver） |
| Axios | ^1.13 | 请求封装与拦截器 |
| postcss-px-to-viewport | ^1.1 | **px → vw 适配**（`viewportWidth: 375`） |
| ESLint 9 + Prettier 3 + oxlint | — | 代码规范与质量门 |

## 三、目录结构

```
src/
├─ apis/            # 接口层：user.ts / article.ts / common.ts
├─ components/      # 公共组件：ArticleItem
├─ utils/           # request.ts（axios 实例 + 拦截器）、token 存取
├─ views/           # 页面：Layout / Login / Register / Home / Article
│  └─ user/         # 个人中心子路由：History / Collect / Like / User
├─ router/          # 路由表 + 全局守卫
├─ App.vue
└─ main.ts
```

## 四、快速开始

```bash
npm install

npm run dev        # 开发 http://localhost:5173
npm run build      # 打包，产物在 dist/
npm run preview    # 本地预览打包结果 http://localhost:4173

npm run type-check # vue-tsc 类型检查
npm run lint       # ESLint
npm run format     # Prettier
```

> 演示建议：浏览器 F12 → `Ctrl+Shift+M` 切换到设备模拟，视口 **375 × 667**（或 390 × 844）。
> 直接用桌面宽度看会因为 vw 适配而整体放大。

## 五、接口一览

基地址 `https://interview-api-t.itheima.net/`

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/login` | 登录，返回 `token` |
| POST | `/register` | 注册 |
| GET | `/profiles/user` | 当前用户信息 |
| GET | `/profiles/article` | 文章列表（`page` / `per_page` / `channelId`） |
| GET | `/profiles/article/{id}` | 文章详情 |
| PUT | `/profiles/article/{id}/like` | 点赞 |
| POST | `/opt/list` | 操作记录（`optType`：1 点赞 / 2 收藏 / 3 浏览） |
| POST | `/opt/{id}/{type}` | 收藏 / 点赞状态提交 |

## 六、移动端适配

- `index.html` 中 `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- `postcss.config.js` 用 `postcss-px-to-viewport`，`viewportWidth: 375`（Vant 设计稿宽度）
- 换算关系 `1px = 100/375 vw ≈ 0.2667vw`；构建后样式表内 **36 处 vw，仅保留 6 处必要的 1px 边框**
- 主题色通过 `:root:root { --van-primary-color: #fa6d1d }` 覆盖（不能加 `scoped`）

## 七、打包与部署

- `vite.config.ts` 设 `base: './'`（相对路径），路由用 **Hash 模式**
- 因此 `dist/` 可直接放到任意静态服务器 / 对象存储 / 代码托管平台的 Pages，**无需服务端重写规则**，子目录部署也不会白屏
- 一键脚本见 `deploy.sh`（build → commit → push）

## 八、说明

- 后端为课程提供的公共演示服务，题库数据只读共享，点赞/收藏计数会被其他人影响，属正常现象。
- 仓库遵循 `.gitignore`，`node_modules/` 与 `dist/` 不入库；克隆后执行 `npm install` 即可。
