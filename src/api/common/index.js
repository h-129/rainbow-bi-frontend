import request from "@/utils/request.js";
//获取验证码
export const getCaptchaImg = () => {
    return request({
        url: '/common/captcha',
        method: 'get'
    })
}
//上传文件
export const uploadImage = (data) => {
    return request({
        url: '/common/upload/image',
        method: 'post',
        data
    })
}