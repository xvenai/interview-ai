<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { ArticleRowItem } from '@/apis/article'
import { onImgError, secureImg } from '@/utils/url'

const props = defineProps<{ article: ArticleRowItem }>()
const router = useRouter()

// 跳转到面经详情页
const goDetail = () => {
  router.push(`/article/${props.article.id}`)
}
</script>

<template>
  <van-cell class="article-item" @click="goDetail">
    <template #title>
      <div class="head">
        <img :src="secureImg(article.avatar)" alt="" @error="onImgError" />
        <div class="con">
          <p class="title van-ellipsis">{{ article.stem }}</p>
          <p class="other">{{ article.creator }} | {{ article.createdAt }}</p>
        </div>
      </div>
    </template>
    <template #label>
      <!-- 通过 v-html 渲染富文本内容 -->
      <div class="body van-multi-ellipsis--l2" v-html="article.content"></div>
      <div class="foot">点赞 {{ article.likeCount }} | 浏览 {{ article.views }}</div>
    </template>
  </van-cell>
</template>

<style lang="scss" scoped>
.article-item {
  .head {
    display: flex;

    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }

    .con {
      flex: 1;
      overflow: hidden;
      padding-left: 10px;

      p {
        margin: 0;
        line-height: 1.5;

        &.title {
          width: 280px;
        }

        &.other {
          font-size: 10px;
          color: #999;
        }
      }
    }
  }

  .body {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-top: 10px;
  }

  .foot {
    font-size: 12px;
    color: #999;
    margin-top: 10px;
  }
}
</style>
