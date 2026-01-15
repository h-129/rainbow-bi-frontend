import request from "@/utils/request.js";
//用户登录
export const userLogin = (data) => {
    return request({
        url: '/user/login',
        method: 'post',
        data
    })
}
//用户注册
export const userRegister = (data) => {
    return request({
        url: '/user/register',
        method: 'post',
        data
    })
}
//获取用户列表
export const userList = (data) => {
    return request({
        url: '/user/list',
        method: 'post',
        data
    })
}
//获取用户信息
export const getUserInfo = () => {
    return request({
        url: '/user/info',
        method: 'get'
    })
}
//编辑用户信息
export const editUser = (data) => {
    return request({
        url: '/user/update',
        method: 'put',
        data
    })
}
//删除用户
export const deleteUser = (id) => {
    return request({
        url: `/user/delete/${id}`,
        method: 'delete'
    })
}
//修改密码
export const resetPwd = (data) => {
    return request({
        url: '/user/resetPwd',
        method: 'put',
        data
    })
}