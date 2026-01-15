<template>
  <div id="error_div">
    <!-- 图片 -->
    <div>
      <img alt="404 错误" src="@/assets/404_images/404_1.png"/>
    </div>

    <!-- 标题 -->
    <h1>404</h1>
    <p>页面未找到</p>

    <!-- 操作按钮 -->
    <a-button type="primary" @click="router.push('/')">
      返回首页
    </a-button>
  </div>
</template>

<script setup>
import {useRouter} from 'vue-router';

const router = useRouter();
</script>

<style lang="scss" scoped>
#error_div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #111;
  color: white;
}
</style>
