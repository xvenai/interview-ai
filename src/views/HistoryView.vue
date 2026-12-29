<script setup lang="ts">
import ArticleItem from '@/components/ArticleItem.vue'
import { getArticlesHistoryAPI, type ArticleRowItem } from '@/apis/article'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const list = ref<ArticleRowItem[]>([])
const isLoading = ref(false)
const isFinished = ref(false)
const isEmpty = ref(false)
const page = ref(1)

// van-list 挂载即触发 @load，因此这里不要再手动调用一次请求
const getHistoryList = async () => {
  const res = await getArticlesHistoryAPI({ page: page.value })
  if (page.value === 1) {
    // 第一页，替换数据
    list.value = res.data.rows
    isEmpty.value = res.data.rows.length === 0
  } else {
    // 后续页，追加数据
    list.value.push(...res.data.rows)
  }
  // 更新加载状态
  isLoading.value = false
  // 更新页码
  page.value++
  // 更新是否加载完成
  if (page.value > res.data.pageTotal) {
    isFinished.value = true
  }
}
</script>

<template>
  <div class="history-view">
    <van-nav-bar fixed title="历史记录" left-text="返回" left-arrow @click-left="router.back()" />
    <van-empty v-if="isEmpty" description="还没有浏览过面经" />
    <van-list
      v-else
      v-model:loading="isLoading"
      :finished="isFinished"
      finished-text="没有更多了"
      @load="getHistoryList"
    >
      <ArticleItem v-for="item in list" :key="item.id" :article="item" />
    </van-list>
  </div>
</template>

<style lang="scss" scoped>
.history-view {
  margin-top: 46px;
  background: #f5f5f5;
  min-height: calc(100vh - 46px);
}
</style>
