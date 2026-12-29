<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="article-view">
    <van-nav-bar title="面经详情" left-arrow @click-left="router.back()" />
    <div class="article-content">详情页内容（后续章节实现）</div>
  </div>
</template>

<style lang="scss" scoped>
.article-content {
  padding: 16px;
}
</style>
