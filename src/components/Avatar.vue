<template>
  <div id="avatar_div">
    <a-dropdown>
      <a-avatar :src="avatarUrl"/>
      <template #overlay>
        <a-menu>
          <a-menu-item>
            <router-link to="/user/profile">修改资料</router-link>
          </a-menu-item>
          <a-menu-item>
            <span @click="logout">退出登录</span>
          </a-menu-item>
        </a-menu>
      </template>
    </a-dropdown>
  </div>
</template>
<script setup>
import {userStore} from "@/stores/user/index.js";
import {computed} from "vue";
import {useRouter} from "vue-router";

const router = useRouter()
const uStore = userStore()
const avatarUrl = computed(() => {
  const {avatarUrl} = uStore.getUser
  return avatarUrl
})
//退出登录
const logout = () => {
  uStore.clear()
  router.push('/login')
}
</script>

<style lang="scss" scoped>

</style>