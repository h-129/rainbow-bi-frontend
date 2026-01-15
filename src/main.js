import {createApp} from 'vue'
import App from './App.vue'
import router from "@/router/index.js";
import {createPinia} from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import './permission.js'
import VChart from "vue-echarts";

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
const app = createApp(App)
//使用路由
app.use(router)
//使用pinia
app.use(pinia)
//使用antd组件
app.use(Antd)
app.component('VChart', VChart)
app.mount('#app')
