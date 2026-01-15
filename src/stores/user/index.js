import {defineStore} from "pinia";

export const userStore = defineStore("userStore", {
    state: () => {
        return {
            token: '',
            user: {}
        }
    },
    getters: {
        getToken(state) {
            return state.token
        },
        getUser(state) {
            return state.user
        },
        isLogin(state) {
            return !!state.token
        },
    },
    actions: {
        setToken(token) {
            this.token = token
        },
        setUser(user) {
            this.user = user
        },
        clear() {
            this.token = ''
            this.user = {}
        },
    },
    persist: {
        storage: localStorage,
        pick: ['token', 'user'],
    },
})