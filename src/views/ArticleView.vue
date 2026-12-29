<script lang="ts" setup>
import {
  getArticleDetailAPI,
  getArticlesHistoryAPI,
  updateCollectAPI,
  updateHistoryAPI,
  updateLikeAPI,
  type ArticleRowItem,
} from '@/apis/article'
import { showSuccessToast, showToast } from 'vant'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { onImgError, secureHtml, secureImg } from '@/utils/url'

// 获取页面路由
const route = useRoute()
// 获取路由参数 id
const id = route.params.id

// 文章详情
const article = ref<ArticleRowItem>()

// 记录浏览历史
// 后端 GET /h5/interview/show 不会自动写入浏览记录，需显式上报 optType=3；
// 而 POST /h5/interview/opt 与点赞/收藏一样是「开关」语义，重复上报会把记录删除，
// 所以先查一次历史列表去重，确认没记过再上报
const recordHistory = async (articleId: string) => {
  const res = await getArticlesHistoryAPI({ page: 1, pageSize: 100 })
  const exists = res.data.rows.some((row) => row.id === articleId)
  if (!exists) {
    await updateHistoryAPI(articleId)
  }
}

// 获取文章详情
const getArticleDetail = async () => {
  try {
    const res = await getArticleDetailAPI(id as string)
    // 保存文章数据
    article.value = res.data
    // 详情加载成功后再记录浏览，加载失败时不产生脏数据；上报失败静默处理
    recordHistory(id as string).catch(() => {})
  } catch {
    // 加载失败的提示已由响应拦截器给出，这里兜底避免未捕获异常
  }
}
getArticleDetail()

const toggleLike = async () => {
  if (!article.value) return
  const prev = article.value.likeFlag
  article.value.likeFlag = prev === 1 ? 0 : 1
  try {
    await updateLikeAPI(article.value.id)
    if (article.value.likeFlag) {
      article.value.likeCount = Number(article.value.likeCount) + 1
      showSuccessToast('点赞成功')
    } else {
      article.value.likeCount = Number(article.value.likeCount) - 1
      showToast('取消点赞')
    }
  } catch {
    // 请求失败回滚本地状态，保证图标与实际数据一致
    article.value.likeFlag = prev
  }
}

const toggleCollect = async () => {
  if (!article.value) return
  const prev = article.value.collectFlag
  article.value.collectFlag = prev === 1 ? 0 : 1
  try {
    await updateCollectAPI(article.value.id)
    if (article.value.collectFlag === 1) {
      showSuccessToast('收藏成功')
    } else {
      showToast('取消收藏')
    }
  } catch {
    article.value.collectFlag = prev
  }
}
</script>

<template>
  <div class="detail-page">
    <van-nav-bar left-text="返回" left-arrow @click-left="$router.back()" fixed title="面经详情" />
    <header class="header">
      <h1>{{ article?.stem }}</h1>
      <p>
        {{ article?.createdAt }} | {{ article?.views }} 浏览量 | {{ article?.likeCount }} 点赞数
      </p>
      <p>
        <img :src="secureImg(article?.avatar)" alt="" @error="onImgError" />
        <span>{{ article?.creator }}</span>
      </p>
    </header>
    <!-- 通过 v-html 渲染富文本内容，内嵌的 http 资源需改写为 https -->
    <main class="body" v-html="secureHtml(article?.content)"></main>
    <div class="opt">
      <van-icon
        @click="toggleCollect"
        :class="{ active: article?.collectFlag === 1 }"
        name="star-o"
      />
      <van-icon @click="toggleLike" :class="{ active: article?.likeFlag === 1 }" name="like-o" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.detail-page {
  margin-top: 44px;
  overflow: hidden;
  padding: 0 15px;

  .header {
    h1 {
      font-size: 24px;
    }

    p {
      color: #999;
      font-size: 12px;
      display: flex;
      align-items: center;
    }

    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }
  }

  .opt {
    position: fixed;
    bottom: 100px;
    right: 0;

    > .van-icon {
      margin-right: 20px;
      background: #fff;
      width: 40px;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 50%;
      box-shadow: 2px 2px 10px #ccc;
      font-size: 18px;

      &.active {
        background: #fec635;
        color: #fff;
      }
    }
  }
}
</style>
