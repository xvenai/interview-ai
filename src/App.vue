<script setup lang="ts"></script>

<template>
  <!-- 路由视图 -->
  <router-view />
</template>

<!-- style 注意这里不能用 scoped，表示样式全局生效 -->
<style>
:root:root {
  --van-primary-color: #fa6d1d;
}
</style>
