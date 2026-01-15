import axios from "axios";
import {userStore} from "@/stores/user/index.js";
//创建axios配置
const config = {
    baseURL: '/api',
    timeout: 10000,
}
//创建axios实例
const request = axios.create(config)
//请求拦截器
request.interceptors.request.use(
    (config) => {
        // 添加token
        const token = userStore().getToken
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)
//响应拦截器
request.interceptors.response.use(
    (response) => {
        const {code, msg} = response.data
        if (code !== 200) {
            return Promise.reject(new Error(msg || '请求失败'))
        }
        return response.data
    },
    (error) => {
        return Promise.reject(error)
    }
)
//默认导出
export default request