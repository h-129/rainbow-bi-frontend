<script setup>
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import moment from 'moment'
import 'moment/dist/locale/zh-cn'
import BasicLayout from "@/layouts/BasicLayout.vue";

// 设置moment的中文语言环境
moment.locale('zh-cn')
</script>

<template>
  <a-config-provider :locale="zhCN">
    <div id="app">
      <BasicLayout/>
    </div>
  </a-config-provider>
</template>

<style scoped>
</style>
