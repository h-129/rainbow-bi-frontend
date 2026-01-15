<template>
  <div id="analytics_async_page">
    <a-form ref="formRef" :label-col="{ span: 6, style: 'text-align: right' }" :model="formModel" :rules="rules"
            :wrapper-col="{ span: 18 }"
            layout="horizontal">

      <a-form-item label="名称" name="name">
        <a-input v-model:value="formModel.name" placeholder="请输入名称"/>
      </a-form-item>
      <a-form-item label="分析目标" name="goal">
        <a-textarea v-model:value="formModel.goal" placeholder="请输入分析目标"/>
      </a-form-item>
      <a-form-item label="Excel数据文件" name="fileList">
        <a-upload v-model:fileList="formModel.fileList" :before-upload="handleBeforeUpload"
                  :max-count="1" @change="handleChangeUpload">
          <a-button>
            <upload-outlined/>
            上传CSV文件
          </a-button>
        </a-upload>
      </a-form-item>
      <a-form-item label="图标类型" name="chartType">
        <a-select v-model:value="formModel.chartType" placeholder="请选择图标类型">
          <a-select-option value="折线图 ">折线图</a-select-option>
          <a-select-option value="柱状图">柱状图</a-select-option>
          <a-select-option value="饼图">饼图</a-select-option>
          <a-select-option value="堆叠图">堆叠图</a-select-option>
          <a-select-option value="雷达图">雷达图</a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item>
        <div class="btn_div">
          <a-row>
            <a-col offset="12" span="6">
              <a-button :loading="loading" type="primary" @click="submitBtn">提交</a-button>
            </a-col>
            <a-col span="6">
              <a-button @click="formRef.resetFields()">重置</a-button>
            </a-col>
          </a-row>
        </div>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup>
import {UploadOutlined} from "@ant-design/icons-vue";
import {reactive, ref} from "vue";
import {addChart, addChartAsync} from "@/api/chart/index.js";
import {message} from "ant-design-vue";
//定义表单对象 实例
const formModel = reactive({
  id: '',
  name: '网站数据分析',//名称
  goal: '请帮我分析一下网站用户增长趋势',//分析目标
  chartType: '折线图',//图标类型
  fileList: []//文件列表
})
const file = ref({})//文件对象
const formRef = ref()
const rules = reactive({
  name: [
    {required: true, message: '请输入名称', trigger: 'blur'},
    {min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur'}
  ],
  goal: [
    {required: true, message: '请输入分析目标', trigger: 'blur'},
    {min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur'}
  ],
  fileList: [
    {required: true, message: '请上传文件', trigger: 'blur'},
  ],
  chartType: [
    {required: true, message: '请选择图标类型', trigger: 'blur'},
  ]
})
//提交加载状态
const loading = ref(false)
//处理图片上传
const handleBeforeUpload = (file) => {
  return false
}
//处理图片上传成功
const handleChangeUpload = (info) => {
  file.value = info.file
}
//提交按钮
const submitBtn = async () => {
  loading.value = true
  try {
    await formRef.value.validate()
    const params = {
      name: formModel.name,
      goal: formModel.goal,
      chartType: formModel.chartType
    }
    const {data} = await addChartAsync(file.value, params)
    if (data) {
      loading.value = false
      message.success("分析任务提交成功,稍后请在我的图表页面查看")
    }

  } catch (e) {
    message.error(e.message || '表单校验失败')
    loading.value = false
  }

}
</script>

<style lang="scss" scoped>
#analytics_async_page {
  width: 90%;
  max-width: 600px;
  margin: 0 auto;
}
</style>