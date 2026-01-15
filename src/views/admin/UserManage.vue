<template>
  <div id="user_manage_div">
    <div class="tools_div">
      <a-form :model="searchModel" layout="inline">
        <a-form-item label="用户名" name="username">
          <a-input v-model:value="searchModel.username" placeholder="请输入用户名"/>
        </a-form-item>
        <a-form-item label="昵称" name="nickname">
          <a-input v-model:value="searchModel.nickname" placeholder="请输入昵称"/>
        </a-form-item>
        <a-form-item>
          <a-button :icon="h(SearchOutlined)" type="primary" @click="searchBtn">查询</a-button>
        </a-form-item>
        <a-form-item>
          <a-button :icon="h(ReloadOutlined)" @click="resetBtn">重置</a-button>
        </a-form-item>
      </a-form>
    </div>
    <div class="table_div">
      <a-table :columns="columns" :dataSource="tableList" :pagination="pagination" tableLayout="auto"
               @change="handleTableChange">
        <template #bodyCell="{record, column}">
          <template v-if="column.dataIndex === 'avatarUrl'">
            <a-avatar :src="record.avatarUrl"/>
          </template>
          <template v-else-if="column.dataIndex==='gender'">
            <div>
              <a-tag v-if="record.gender === 0" color="blue">男</a-tag>
              <a-tag v-else-if="record.gender === 1" color="pink">女</a-tag>
              <a-tag v-else-if="record.gender === 2" color="blue">保密</a-tag>
            </div>
          </template>
          <template v-else-if="column.dataIndex==='userRole'">
            <div>
              <a-tag v-if="record.userRole === 0" color="#87d068">普通用户</a-tag>
              <a-tag v-else-if="record.userRole === 1" color="#108ee9">管理员</a-tag>
            </div>
          </template>
          <template v-else-if="column.dataIndex==='userStatus'">
            <div>
              <a-tag v-if="record.userStatus === 0" color="#87d068">正常</a-tag>
              <a-tag v-else-if="record.userStatus === 1" color="#f50">封禁</a-tag>
            </div>
          </template>
          <template v-else-if="column.key==='action'">
            <a-row>
              <a-col :span="12">
                <a-button type="primary" @click="editBtn(record)">编辑</a-button>
              </a-col>
              <a-col :span="12">
                <a-popconfirm
                    cancel-text="取消"
                    ok-text="确定"
                    title="确定删除该用户吗?"
                    @confirm="deleteBtn(record)"
                >
                  <a-button danger>删除</a-button>
                </a-popconfirm>
              </a-col>
            </a-row>
          </template>
        </template>
      </a-table>
    </div>
    <!--    弹框-->
    <div class="dialog_div">
      <a-modal v-model:open="modal.visible" :title="modal.title" @ok="submitBtn">
        <a-form ref="formRef" :model="formModel" :rules="rules">
          <a-row>
            <a-col>
              <a-form-item label="昵称" name="nickname">
                <a-input v-model:value="formModel.nickname"/>
              </a-form-item>
            </a-col>
            <a-col>
              <a-form-item label="手机号" name="phone">
                <a-input v-model:value="formModel.phone"/>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row>
            <a-col>
              <a-form-item label="邮箱" name="email">
                <a-input v-model:value="formModel.email"/>
              </a-form-item>
            </a-col>
            <a-col>
              <a-form-item label="性别" name="gender">
                <a-select v-model:value="formModel.gender" style="width: 120px">
                  <a-select-option :value="0">男</a-select-option>
                  <a-select-option :value="1">女</a-select-option>
                  <a-select-option :value="2">保密</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row>
            <a-col>
              <a-form-item label="角色" name="userRole">
                <a-select v-model:value="formModel.userRole" style="width: 120px">
                  <a-select-option :value="0">普通用户</a-select-option>
                  <a-select-option :value="1">管理员</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col>
              <a-form-item label="状态" name="userStatus">
                <a-radio-group v-model:value="formModel.userStatus">
                  <a-radio :value="0">正常</a-radio>
                  <a-radio :value="1">封禁</a-radio>
                </a-radio-group>
              </a-form-item>
            </a-col>
          </a-row>
        </a-form>
      </a-modal>
    </div>
  </div>
</template>

<script setup>
import {reactive, h, ref, onMounted, computed} from "vue";
import {userList} from "@/api/user/index.js";
import {SearchOutlined, ReloadOutlined, EditOutlined} from "@ant-design/icons-vue";
import {message} from "ant-design-vue";
import {editUser, deleteUser} from "@/api/user/index.js";
//搜索框表单对象
const searchModel = reactive({
  pageNum: 1,
  pageSize: 1,
  username: '',
  nickname: ''
})
const total = ref(0)
const pagination = computed(() => ({
  defaultPageSize: searchModel.pageSize,
  pageSizeOptions: ['5', '10', '20', '50'],
  total: total.value,
  current: searchModel.pageNum,
  pageSize: searchModel.pageSize,
  showSizeChanger: true,
  showTotal: () => {
    return `共${total.value}条`
  },
}))
//弹框对象
const modal = reactive({
  visible: false,
  title: '',
})
//表单对象
const formModel = reactive({
  id: '',
  nickname: '',
  phone: '',
  email: '',
  avatarUrl: '',
  gender: '',
  userRole: '',
  userStatus: '',
})
//表单实例
const formRef = ref()
const rules = reactive({
  nickname: [
    {required: true, message: '请输入昵称', trigger: 'blur'},
    {min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur'}
  ],
  email: [
    {required: true, message: '请输入邮箱', trigger: 'blur'},
    {type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur'}
  ],
  gender: [
    {required: true, message: '请选择性别', trigger: 'blur'},
  ],
  userRole: [
    {required: true, message: '请选择角色', trigger: 'blur'},
  ],
  userStatus: [
    {required: true, message: '请选择状态', trigger: 'blur'},
  ]
})
const tableList = ref([])
//列字段
const columns = ref([])
columns.value = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 80
  },
  {
    title: '用户名',
    dataIndex: 'username',
    key: 'username',
    width: 120
  },
  {
    title: '昵称',
    dataIndex: 'nickname',
    key: 'nickname',
    width: 180
  }, {
    title: '头像',
    dataIndex: 'avatarUrl',
    key: 'avatarUrl',
  },
  {
    title: '性别',
    dataIndex: 'gender',
    key: 'gender',
  }, {
    title: '手机号',
    dataIndex: 'phone',
    key: 'phone',
    width: 180
  }, {
    title: '邮箱',
    dataIndex: 'email',
    key: 'email',
    width: 180
  }, {
    title: '角色',
    dataIndex: 'userRole',
    key: 'userRole',
  }, {
    title: '状态',
    dataIndex: 'userStatus',
    key: 'userStatus',
  }, {
    title: '注册时间',
    dataIndex: 'createTime',
    key: 'createTime'
  }, {
    title: '更新时间',
    dataIndex: 'updateTime',
    key: 'updateTime',
  }, {
    title: '操作',
    key: 'action',
    align: 'center',
    width: 200
  }
]
//搜索按钮
const searchBtn = async () => {
  searchModel.pageNum = 1
  await getData()
}
//重置按钮
const resetBtn = () => {
  searchModel.username = ''
  searchModel.nickname = ''
  searchModel.pageNum = 1
  getData()
}
//编辑按钮
const editBtn = (record) => {
  modal.title = '编辑用户'
  modal.visible = true
  Object.assign(formModel, record)
}
//删除按钮
const deleteBtn = async (record) => {
  try {
    const {data} = await deleteUser(record.id)
    if (data) {
      message.success("删除成功")
    }
  } catch (e) {
    message.error(e.message)
  } finally {
    searchModel.pageNum = 1
    await getData()
  }
}
//提交
const submitBtn = async () => {
  try {
    let res = await formRef.value.validate()
    if (!res) return
    const {data} = await editUser(formModel)
    if (data) {
      message.success("修改成功")
    }
  } catch (e) {
    message.error(e.message || '表单校验失败')
  } finally {
    modal.visible = false
    await getData()
  }
}
//表格分页参数
const handleTableChange = (page) => {
  searchModel.pageNum = page.current
  searchModel.pageSize = page.pageSize
  getData()
}
//获取用户列表数据
const getData = async () => {
  try {
    const {data} = await userList(searchModel)
    tableList.value = data.records || []
    total.value = data.total
  } catch (e) {
    message.error(e.message)
  }
}
onMounted(() => {
  getData()
})
</script>

<style lang="scss" scoped>
#user_manage_div {
  .tools_div, .table_div {
    padding: 20px;
    margin: 20px 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
}
</style>