<template>
  <div id="user_profile_div">
    <a-row :gutter="20">
      <a-col :span="8">
        <a-card title="个人信息">
          <UserAvatar :avatarUrl="avatarUrl" class="user_avatar_div" @update-avatar="handleAvatarUpdate"/>
          <a-descriptions :column="1" title="个人信息">
            <a-descriptions-item label="用户名">{{ username }}</a-descriptions-item>
            <a-descriptions-item label="昵称">{{ nickname }}</a-descriptions-item>
            <a-descriptions-item label="性别">{{
                gender === 0 ? "男" : gender === 1 ? "女" : "保密"
              }}
            </a-descriptions-item>
            <a-descriptions-item label="手机号码">{{ phone }}</a-descriptions-item>
            <a-descriptions-item label="用户邮箱">{{ email }}</a-descriptions-item>
            <a-descriptions-item label="角色">{{ userRole === 1 ? "管理员" : "普通用户" }}</a-descriptions-item>
            <a-descriptions-item label="注册时间">{{ createTime }}</a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>
      <a-col :span="16">
        <a-card title="基本信息">
          <a-tabs v-model:activeKey="activeKey">
            <a-tab-pane key="1" tab="基本资料">
              <a-form ref="formRef" :label-col="{ span: 2 }" :model="formModel" :rules="rules" label-align="right">
                <a-form-item label="昵称" name="nickname">
                  <a-input v-model:value="formModel.nickname" placeholder="请输入昵称"/>
                </a-form-item>
                <a-form-item label="手机号" name="phone">
                  <a-input v-model:value="formModel.phone" placeholder="请输入手机号"/>
                </a-form-item>
                <a-form-item label="邮箱" name="email">
                  <a-input v-model:value="formModel.email" placeholder="请输入邮箱"/>
                </a-form-item>
                <a-form-item label="性别" name="gender">
                  <a-radio-group v-model:value="formModel.gender">
                    <a-radio :value="0">男</a-radio>
                    <a-radio :value="1">女</a-radio>
                    <a-radio :value="2">保密</a-radio>
                  </a-radio-group>
                </a-form-item>
              </a-form>
              <div class="btn_div">
                <a-row :gutter="16">
                  <a-col>
                    <a-button type="primary" @click="submitBtn">保存</a-button>
                  </a-col>
                  <a-col>
                    <a-button danger type="primary" @click="resetBtn">关闭</a-button>
                  </a-col>
                </a-row>
              </div>
            </a-tab-pane>
            <a-tab-pane key="2" tab="修改密码">
              <a-form :label-col="{ span: 3 }" :model="changePasswordModel" :rules="rules" label-align="right">
                <a-form-item label="旧密码" name="oldPassword">
                  <a-input-password v-model:value="changePasswordModel.oldPassword" placeholder="请输入旧密码"/>
                </a-form-item>
                <a-form-item label="新密码" name="newPassword">
                  <a-input-password v-model:value="changePasswordModel.newPassword" placeholder="请输入新密码"/>
                </a-form-item>
                <a-form-item label="确认密码" name="confirmPassword">
                  <a-input-password v-model:value="changePasswordModel.confirmPassword" placeholder="请输入确认密码"/>
                </a-form-item>
              </a-form>
              <div class="btn_div">
                <a-row :gutter="16">
                  <a-col>
                    <a-button type="primary" @click="submitBtn">保存</a-button>
                  </a-col>
                  <a-col>
                    <a-button danger type="primary" @click="resetBtn">关闭</a-button>
                  </a-col>
                </a-row>
              </div>
            </a-tab-pane>
          </a-tabs>
        </a-card>
      </a-col>
    </a-row>

  </div>
</template>

<script setup>
import UserAvatar from "@/views/user/profile/UserAvatar.vue";
import {userStore} from "@/stores/user/index.js";
import {onMounted, reactive, ref} from "vue";
import {useRouter} from "vue-router";
import {resetPwd, editUser, getUserInfo} from "@/api/user/index.js";
import {message} from "ant-design-vue";

const router = useRouter()
const uStore = userStore()
const user = uStore.getUser
//解构获取用户信息
const {
  username,
  nickname,
  gender,
  avatarUrl,
  email,
  phone,
  createTime,
  userRole
} = user
//编辑用户资料
const formModel = reactive({
  id: '',
  nickname: '',
  gender: '',
  avatarUrl: '',
  email: '',
  phone: '',
})
//修改密码表单
const changePasswordModel = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})
//表单实例
const formRef = ref()
const rules = reactive({
  nickname: [
    {required: true, message: '请输入昵称', trigger: 'blur'},
    {min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur'}
  ],
  phone: [
    {required: true, message: '请输入手机号', trigger: 'blur'},
    {pattern: /^1[3456789]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur'}
  ],
  email: [
    {required: true, message: '请输入邮箱', trigger: 'blur'},
    {type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur'}
  ],
  gender: [
    {required: true, message: '请选择性别', trigger: 'blur'},
  ],
  confirmPassword: [
    {required: true, message: '请输入确认密码!'}
    , {
      validator: (rule, value) => {
        if (value !== changePasswordModel.newPassword) {
          return Promise.reject('两次输入的密码不一致!');
        }
        return Promise.resolve();
      }
    }
  ],
  newPassword: [
    {required: true, message: '请输入新密码', trigger: 'blur'},
    {min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur'}
  ],
  oldPassword: [
    {required: true, message: '请输入旧密码', trigger: 'blur'},
    {min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur'}
  ]
})
//tab栏选项
const activeKey = ref('1')
//监听子组件
const handleAvatarUpdate = (url) => {
  console.log("头像已经更新")
  formModel.avatarUrl = url
}
//保存按钮
const submitBtn = async () => {
  const isValid = await formRef.value.validate()
  if (!isValid) return
  const value = activeKey.value;
  try {
    if (value === '1') {
      //修改用户信息
      const {data} = await editUser(formModel)
      if (data) {
        message.success("资料修改成功")
        await router.push({
          path: '/'
        })
      }
    } else {
      //修改密码
      const {data} = await resetPwd(changePasswordModel)
      if (data) {
        message.success("密码修改成功")
        uStore.clear()
        await router.push({
          path: '/login'
        })
      }
    }
  } catch (e) {
    message.error(e.message)
  } finally {
    //重新拉取用户信息
    const {data} = await getUserInfo()
    uStore.setUser(data)
  }
}
//取消按钮
const resetBtn = () => {
  formRef.value.resetFields()
  router.push({
    path: '/'
  })
}
onMounted(() => {
  Object.assign(formModel, user)
})
</script>

<style lang="scss" scoped>
#user_profile_div {
  margin: 20px 20px;

  .user_avatar_div {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .btn_div {
    display: flex;
    justify-content: flex-start;
    align-items: center;
  }
}
</style>