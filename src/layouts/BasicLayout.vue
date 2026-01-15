<template>
  <div id="basic_layout">
    <a-layout style="min-height: 100vh">
      <a-layout-header class="header">
        <GlobalHeader/>
      </a-layout-header>
      <a-layout-content class="content">
        <router-view/>
      </a-layout-content>
      <a-layout-footer class="footer"> 版权信息</a-layout-footer>
    </a-layout>
  </div>
</template>

<script setup>
import GlobalHeader from '@/components/GlobalHeader.vue'
</script>

<style lang="scss" scoped>
#basic_layout {
  .header {
    margin-bottom: 10px;
    background-color: #fff;
  }

  .content {
    padding: 20px;
    background-color: #fff;
  }

  .footer {
    background-color: #efefef;
    padding: 16px;
    bottom: 0;
    left: 0;
    right: 0;
    text-align: left;
  }
}
</style>
