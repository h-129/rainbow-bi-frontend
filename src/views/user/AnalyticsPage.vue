<template>
  <div id="analytic_div">
    <a-flex gap="large" justify="space-between">
      <div class="left_div">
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
      <div class="right_div">
        <a-card style="margin-bottom: 24px" title="可视化图表">
          <div v-if="status">
            tip:请先在左侧进行提交
            <a-spin :spinning="loading">
              <template #tip>
                正在生成图表...
              </template>
            </a-spin>
          </div>
          <VChart :key="chartKey" :option="chartOption" autoresize class="chart"/>
        </a-card>
        <a-card title="分析报告">
          <div v-if="status">
            tip:请先在左侧进行提交
            <a-spin :spinning="loading">
              <template #tip>
                正在生成报告...
              </template>
            </a-spin>
          </div>
          <div class="result_div">{{ chartResult }}</div>
        </a-card>
      </div>
    </a-flex>

  </div>
</template>

<script setup>
import {ref, reactive} from "vue";
import 'echarts'
import {UploadOutlined} from "@ant-design/icons-vue";
import {message} from "ant-design-vue";
import {addChart} from "@/api/chart/index.js";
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
//图表key强制刷新
const chartKey = ref(0)
//返回的图表结论
const chartResult = ref('')
const chartOption = ref({})
//提交加载状态
const loading = ref(false)
const status = ref(true)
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
    const {data} = await addChart(file.value, params)
    if (data) {
      loading.value = false
      message.success("分析成功")
      const {option, result, chartId} = data
      chartOption.value = option
      chartResult.value = result
      formModel.id = chartId
      chartKey.value++ //强制刷新图表
      status.value = false//展示隐藏
    }

  } catch (e) {
    message.error(e.message || '表单校验失败')
    loading.value = false
  }

}
</script>

<style lang="scss" scoped>
#analytic_div {
  .left_div {
    min-width: 300px;
    flex: 1;

    .btn_div {
      width: 100%;
    }
  }

  .right_div {
    flex: 2;
    min-width: 300px;

    .chart {
      width: 100%;
      height: 300px;
    }

    .result_div {
      font-weight: bold;
    }
  }
}
</style>
