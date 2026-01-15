<template>
  <div id="global_header">
    <a-row :wrap="false">
      <a-col flex="120px">
        <router-link to="/">
          <div class="title_bar">
            <div class="logo">
              <img alt="" src="../assets/logo/logo.svg" width="20px"/>
            </div>
            <div class="title">用户中心</div>
          </div>
        </router-link>
      </a-col>
      <a-col flex="auto">
        <a-menu v-model:selectedKeys="current" :items="items" mode="horizontal" @click="goTo"/>
      </a-col>
      <a-col flex="120px">
        <div class="right_menu">
          <template v-if="uStore.isLogin">
            <a-row :wrap="false">
              <a-col flex="auto">
                <span class="nickname">{{ uStore.getUser.nickname }}</span>
              </a-col>
              <a-col flex="none">
                <UserAvatar/>
              </a-col>
            </a-row>
          </template>
          <template v-else>
            <a-button type="primary" @click="goToLogin">登录</a-button>
          </template>
        </div>

      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import {computed, h, ref} from 'vue'
import {
  HomeOutlined,
  PlusCircleOutlined,
  SmileOutlined,
  UnorderedListOutlined,
  PictureOutlined, CrownOutlined, BarChartOutlined, PieChartOutlined,
} from '@ant-design/icons-vue'
import {userStore} from '@/stores/user/index.js'
import {useRouter} from 'vue-router'
import UserAvatar from "@/components/Avatar.vue";

const router = useRouter()
const uStore = userStore()
//用户头像
const avatar = computed(() => {
  const {userAvatar} = uStore.getUser
  return userAvatar
})
//当前要高亮的菜单项
const current = ref(['/'])
//原始菜单数据
const originItem = [
  {
    key: '/',
    icon: () => h(HomeOutlined),
    label: '首页',
    title: 'Home',
  }, {
    key: '/user/analytics',
    icon: () => h(BarChartOutlined),
    label: '智能分析',
    title: 'Analytics',
  }, {
    key: '/user/analytics-async',
    icon: () => h(BarChartOutlined),
    label: '智能分析(异步)',
    title: 'AnalyticsAsync',
  },
  {
    key: '/user/my-chart',
    icon: () => h(PieChartOutlined),
    label: '我的图表',
    title: 'MyChart',
  },
  {
    key: '/admin/user-manage',
    icon: () => h(CrownOutlined),
    label: '用户管理',
    title: 'UserManage',
  },
  {
    key: '/about',
    icon: () => h(SmileOutlined),
    label: '关于',
    title: 'About',
  },
]
const items = computed(() => filterMenu(originItem))
//跳转事件
const goTo = ({key}) => {
  router.push({
    path: key,
  })
}
//根据用户角色过滤菜单项
const filterMenu = (menu) => {
  return menu?.filter((item) => {
    if (item?.key?.startsWith('/admin')) {
      if (!uStore.isLogin || uStore.getUser.userRole !== 1) {
        return false
      }
    }
    return true
  })
}
//每次刷新后回到当前页面 监听路由变化更新高亮项
router.afterEach((to, from, next) => {
  current.value = [to.path]
})
// 跳转到登录页面
const goToLogin = () => {
  router.push('/login')
}
</script>
<style lang="scss" scoped>
#global_header {
  .title_bar {
    display: flex;
    align-items: center;

    .title {
      font-size: 16px;
      color: black;
      margin-left: 18px;
    }
  }

  .right_menu {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;

    .nickname {
      font-weight: bold;
      color: #333;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

}
</style>
