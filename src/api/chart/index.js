import request from "@/utils/request.js";
//添加图表
export const addChart = (file, extraData = {}) => {
    const formData = new FormData()

    // 添加文件
    formData.append('file', file)

    // 添加额外的表单数据
    Object.keys(extraData).forEach((key) => {
        const value = extraData[key]
        // 只添加有效值
        if (value !== undefined && value !== null) {
            formData.append(key, value)
        }
    })

    return request({
        url: '/chart/gen',
        method: 'post',
        data: formData,
        // headers: {
        //   'Content-Type': 'multipart/form-data',
        // },
        transformRequest: [(data) => data], // 阻止默认转换成json字符串
    })
}
//获取图表列表
export const getChartList = (data) => {
    return request({
        url: '/chart/list',
        method: 'post',
        data
    })
}
//添加图表(异步)
export const addChartAsync = (file, extraData = {}) => {
    const formData = new FormData()

    // 添加文件
    formData.append('file', file)

    // 添加额外的表单数据
    Object.keys(extraData).forEach((key) => {
        const value = extraData[key]
        // 只添加有效值
        if (value !== undefined && value !== null) {
            formData.append(key, value)
        }
    })

    return request({
        url: '/chart/genAsync',
        method: 'post',
        data: formData,
        // headers: {
        //   'Content-Type': 'multipart/form-data',
        // },
        transformRequest: [(data) => data], // 阻止默认转换成json字符串
    })
}