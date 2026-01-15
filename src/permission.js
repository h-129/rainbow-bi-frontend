import router from "@/router/index.js";
import {message} from "ant-design-vue";
import {userStore} from "@/stores/user/index.js";
//路由拦截
router.beforeEach(async (to, from, next) => {
    const uStore = userStore();
    //白名单路径直接放行
    const whiteList = ['/login', '/register']
    if (whiteList.includes(to.path)) {
        next()
        return
    }
    const toUrl = to.fullPath
    if (toUrl.startsWith('/admin')) {
        if (!uStore.isLogin || uStore.getUser.userRole !== 1) {
            await message.error('无权限！')
            next(`/login?redirect=${to.fullPath}`)
        }
    }
    next()
})