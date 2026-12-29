<script setup lang="ts">
import { ref } from 'vue'
import ArticleItem from '@/components/ArticleItem.vue'
import { getArticlesAPI, type ArticleRowItem } from '@/apis/article'

const list = ref<ArticleRowItem[]>([])
const current = ref(1)
const sorter = ref('weight_desc')
const activeTab = ref<'recommend' | 'latest'>('recommend')
const isLoading = ref(false)
const isFinished = ref(false)

// 获取文章列表
const getArticles = async () => {
  const res = await getArticlesAPI({
    pageSize: 10,
    current: current.value,
    sorter: sorter.value,
  })
  if (current.value === 1) {
    // 第一页直接赋值
    list.value = res.data.rows
  } else {
    // 非第一页追加数据
    list.value.push(...res.data.rows)
  }
  // 更新加载标记
  isLoading.value = false
  current.value++
  // 判断是否已加载完毕
  if (current.value > res.data.pageTotal) {
    isFinished.value = true
  }
}

// 切换 推荐 / 最新
const switchTab = (tab: 'recommend' | 'latest') => {
  if (activeTab.value === tab) return
  activeTab.value = tab
  sorter.value = tab === 'recommend' ? 'weight_desc' : ''
  current.value = 1
  isFinished.value = false
  list.value = []
  getArticles()
}
</script>

<template>
  <div class="home-view">
    <!-- 顶部导航栏 -->
    <nav class="my-nav van-hairline--bottom">
      <a :class="{ active: activeTab === 'recommend' }" @click="switchTab('recommend')">推荐</a>
      <a :class="{ active: activeTab === 'latest' }" @click="switchTab('latest')">最新</a>
      <div class="logo">
        <h1 class="logo-text">面经</h1>
      </div>
    </nav>
    <!-- 文章列表 -->
    <div class="article-list">
      <van-list
        v-model:loading="isLoading"
        :finished="isFinished"
        finished-text="没有更多了"
        @load="getArticles"
      >
        <ArticleItem v-for="item in list" :key="item.id" :article="item" />
      </van-list>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-view {
  margin-bottom: 50px;
  margin-top: 44px;

  .my-nav {
    height: 44px;
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 999;
    background: #fff;
    display: flex;
    align-items: center;

    > a {
      color: #999;
      font-size: 14px;
      line-height: 44px;
      margin-left: 20px;
      position: relative;
      transition: all 0.3s;
      cursor: pointer;

      &::after {
        content: '';
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: 0;
        width: 0;
        height: 2px;
        background: #222;
        transition: all 0.3s;
      }

      &.active {
        color: #222;

        &::after {
          width: 14px;
        }
      }
    }

    .logo {
      flex: 1;
      display: flex;
      justify-content: flex-end;

      .logo-text {
        font-size: 18px;
        font-weight: bold;
        color: var(--van-primary-color);
        margin-right: 16px;
        line-height: 44px;
      }
    }
  }
}
</style>
