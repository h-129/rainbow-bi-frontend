<template>
  <div id="my_chart_div">
    <div class="tools_div">
      <a-form ref="formRef" layout="inline">
        <a-form-item label="名称" name="name">
          <a-input v-model:value="params.name" placeholder="请输入名称"/>
        </a-form-item>
        <a-form-item label="图表类型" name="chartType">
          <a-select v-model:value="params.chartType" placeholder="请选择图标类型" style="width: 120px">
            <a-select-option value="折线图 ">折线图</a-select-option>
            <a-select-option value="柱状图">柱状图</a-select-option>
            <a-select-option value="饼图">饼图</a-select-option>
            <a-select-option value="堆叠图">堆叠图</a-select-option>
            <a-select-option value="雷达图">雷达图</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-space>
            <a-button :icon="h(SearchOutlined)" type="primary" @click="searchBtn">查询</a-button>
            <a-button :icon="h(RedoOutlined)" @click="resetBtn">重置</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </div>
    <div class="list_div">
      <a-list :data-source="chartList" :grid="{ gutter: 16, xs: 1, sm: 2, md: 4, lg: 4, xl: 4, xxl: 4 }">
        <template #renderItem="{ item }">
          <a-list-item>
            <a-card>
              <a-card-meta :title="item.name">
                <template #avatar>
                  <a-avatar :src="uStore.getUser.avatarUrl"/>
                </template>
                <template #description>
                  图表类型：
                  <a-tag color="#f50">{{ item.chartType }}</a-tag>
                </template>
              </a-card-meta>
              <div v-if="item.status===0">
                <a-result status="warning">
                  <template #title>
                    图表等待生成中...
                  </template>
                </a-result>
              </div>
              <div v-if="item.status===1">
                <a-result status="info">
                  <template #title>
                    图表生成中...
                  </template>
                </a-result>
              </div>
              <div v-if="item.status===2" class="chart_div">
                <VChart :key="item.id" :option="item.genChart" autoresize/>
              </div>
              <div v-if="item.status===3">
                <a-result status="error">
                  <template #title>
                    图表生成失败
                  </template>
                </a-result>
              </div>
              <template #actions>
                <a-button :icon="h(EyeOutlined)" size="small" type="primary">详情</a-button>
              </template>
            </a-card>
          </a-list-item>
        </template>
      </a-list>
      <a-pagination
          v-model:current="params.pageNum"
          v-model:pageSize="params.pageSize"
          :page-size-options="[8, 16, 24, 32]"
          :show-total="showTotal"
          :total="total"
          show-size-changer
          style="display: flex; justify-content: left;"
          @change="handlePageChange"
          @showSizeChange="handlePageSizeChange"
      />
    </div>
  </div>
</template>

<script setup>
import {getChartList} from "@/api/chart/index.js";
import {h, onMounted, reactive, ref} from "vue";
import {message} from "ant-design-vue";
import 'echarts'
import {EyeOutlined, RedoOutlined, SearchOutlined} from "@ant-design/icons-vue";
import {userStore} from "@/stores/user/index.js";

const uStore = userStore()
//定义数据源
const chartList = ref([])
//查询参数
const params = reactive({
  pageNum: 1,
  pageSize: 8,
  name: '',
  chartType: ''
})
const formRef = ref()
const total = ref(0)
//查询按钮
const searchBtn = () => {
  loadData()
}
//重置按钮
const resetBtn = () => {
  params.name = ''
  params.chartType = ''
  loadData()
}
// 处理页码变化
const handlePageChange = (page) => {
  params.pageNum = page
  loadData()
}
// 处理每页数量变化
const handlePageSizeChange = (current, pageSize) => {
  params.pageSize = pageSize
  params.pageNum = 1
  loadData()
}
const showTotal = (total, range) => {
  return `共${total}条`
}
//获取数据
const loadData = async () => {
  try {
    const {data} = await getChartList(params)
    const {records} = data
    chartList.value = records
    total.value = data.total
  } catch (e) {
    message.error(e.message || '获取数据失败')
  }

}
onMounted(() => {
  //加载数据
  loadData()
})
</script>

<style lang="scss" scoped>
#my_chart_div {
  .tools_div {
    margin: 10px 10px;
  }

  .list_div {
    .ant-card {
      width: auto;
      min-width: 320px; /* 设置最小宽度避免过窄 */
      max-width: 320px;
      margin-bottom: 8px;
    }

    .chart_div {
      height: 300px;
      overflow: visible;
    }
  }
}
</style>