import {createRouter, createWebHashHistory} from "vue-router";
import LoginPage from "@/views/auth/LoginPage.vue";
import RegisterPage from "@/views/auth/RegisterPage.vue";
import HomePage from "@/views/HomePage.vue";
import UserManage from "@/views/admin/UserManage.vue";
import NotFound from "@/views/error/NotFound.vue";
import UserProfile from "@/views/user/UserProfile.vue";
import AboutPage from "@/views/AboutPage.vue";
import AnalyticsPage from "@/views/user/AnalyticsPage.vue";
import MyChartPage from "@/views/user/MyChartPage.vue";
import AnalyticsAsyncPage from "@/views/user/AnalyticsAsyncPage.vue";

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomePage,
    }, {
        path: '/user/analytics',
        name: '智能分析',
        component: AnalyticsPage
    },
    {
        path: '/user/analytics-async',
        name: '智能分析-异步',
        component: AnalyticsAsyncPage
    },
    {
        path: '/user/my-chart',
        name: '我的图表',
        component: MyChartPage
    },
    {
        path: '/admin/user-manage',
        name: '用户管理',
        component: UserManage
    },
    {
        path: '/user/profile',
        name: '用户信息',
        component: UserProfile
    },
    {
        path: '/about',
        name: '关于',
        component: AboutPage,
    },
    // 公共页
    {
        path: "/login",
        name: "用户登录",
        component: LoginPage
    },
    {
        path: "/register",
        name: "用户注册",
        component: RegisterPage
    },
    // 404
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound
    }
];

//创建路由
const router = createRouter({
    history: createWebHashHistory(),
    routes
})
//导出
export default router