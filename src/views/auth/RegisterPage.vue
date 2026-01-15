<template>
  <div id="user_login_page_div">
    <div class="box_div">
      <a-flex align="center" justify="center" style="height: 100vh;">
        <div class="form_div">
          <h2 class="title_div">用户注册中心</h2>
          <a-form :model="formModel" :rules="rules" autocomplete="off" name="basic" @finish="handleSubmit">
            <a-form-item name="username">
              <a-input v-model:value="formModel.username" placeholder="请输入用户名">
                <template #prefix>
                  <UserOutlined/>
                </template>
              </a-input>
            </a-form-item>

            <a-form-item name="password">
              <a-input-password v-model:value="formModel.password" placeholder="请输入密码">
                <template #prefix>
                  <LockOutlined/>
                </template>
              </a-input-password>
            </a-form-item>
            <a-form-item name="confirmPassword">
              <a-input-password v-model:value="formModel.confirmPassword" placeholder="请输入确认密码">
                <template #prefix>
                  <LockOutlined/>
                </template>
              </a-input-password>
            </a-form-item>
            <div class="tips_div">
              已有账号?
              <router-link to="/login">前往登录</router-link>
            </div>

            <a-form-item>
              <a-button html-type="submit" style="width: 100%" type="primary">注册</a-button>
            </a-form-item>
          </a-form>
        </div>
      </a-flex>
    </div>
  </div>
</template>

<script setup>
import {reactive} from 'vue'
import {UserOutlined, LockOutlined} from '@ant-design/icons-vue'
import {message} from 'ant-design-vue'
import {userRegister} from "@/api/user/index.js";

const formModel = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})
//表单校验规则
const rules = {
  username: [
    {required: true, message: '请输入账号!'},
    {min: 5, message: '账号不能小于5位'},
    {max: 16, message: '账号不能大于16位'},
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_]*$/,
      message: '用户名必须以字母开头，只能包含字母、数字和下划线'
    }
  ],
  password: [
    {required: true, message: '请输入密码!'},
    {min: 6, message: '账号不能小于6位'}
  ],
  confirmPassword: [
    {required: true, message: '请输入确认密码!'}
    , {
      validator: (rule, value) => {
        if (value !== formModel.password) {
          return Promise.reject('两次输入的密码不一致!');
        }
        return Promise.resolve();
      }
    }
  ]
}
//提交表单校验成功后处理函数
const handleSubmit = async () => {
  // 设置loading消息
  const hideLoading = message.loading('注册中...')
  try {
    const {data, code} = await userRegister(formModel)
    if (code === 200 && data) {
      message.success("注册成功")
    }
  } catch (e) {
    message.error(e.message)
  } finally {
    hideLoading()
  }
}
</script>
<style lang="scss" scoped>
#user_login_page_div {
 

  .box_div {
    .form_div {
      min-width: 420px;
      width: 420px;
      margin: 0 auto;
      border-radius: 20px;
      background-color: white;
      padding: 30px;
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);

      .title_div {
        text-align: center;
        font-size: 24px;
        margin-bottom: 16px;
      }

      .tips_div {
        color: #bbb;
        text-align: right;
        font-size: 13px;
        margin-bottom: 16px;
      }
    }
  }
}
</style>
