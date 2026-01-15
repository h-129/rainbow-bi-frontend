<template>
  <div id="user_login_page_div">
    <div class="box_div">
      <a-flex align="center" justify="center" style="height: 100vh;">
        <div class="form_div">
          <h2 class="title_div">用户登录中心</h2>
          <a-form ref="formRef" :model="formModel" :rules="rules" autocomplete="off"
                  @finish="handleSubmit">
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
            <a-form-item name="code">
              <div class="captcha_div">
                <a-input v-model:value="formModel.code" placeholder="请输入验证码" style="width: 220px;">
                  <template #prefix>
                    <SafetyOutlined/>
                  </template>
                </a-input>
                <img :src="imgUrl" alt="" height="35px" width="100px" @click="getImgData">
              </div>
            </a-form-item>
            <div class="tips_div">
              没有账号?
              <router-link to="/register">立即注册</router-link>
            </div>

            <a-form-item>
              <a-button html-type="submit" style="width: 100%" type="primary">登录</a-button>
            </a-form-item>
          </a-form>
        </div>
      </a-flex>
    </div>
  </div>
</template>

<script setup>
import {onMounted, reactive, ref} from 'vue'
import {UserOutlined, LockOutlined, SafetyOutlined} from '@ant-design/icons-vue'
import {message} from 'ant-design-vue'
import {userStore} from '@/stores/user/index.js'
import captcha from '@/assets/images/tmp/img.png'
import {getCaptchaImg} from "@/api/common/index.js";
import {userLogin, getUserInfo} from "@/api/user/index.js";
import {useRouter} from "vue-router";
//使用router进行跳转
const router = useRouter()
const imgUrl = ref(captcha)
const uStore = userStore()
const formModel = reactive({
  username: 'admin',
  password: '123456',
  code: '', // 验证码
  uuid: '' // 验证码的uuid
})
//表单实例
const formRef = ref()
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
    {min: 6, message: '密码不能小于6位'}
  ],
  code: [
    {required: true, message: '请输入验证码!'}
  ]
}
//获取验证码
const getImgData = async () => {
  const {data} = await getCaptchaImg()
  imgUrl.value = data.img
  formModel.uuid = data.uuid
}
//处理表单提交
const handleSubmit = async () => {
  //表单校验
  // 设置loading消息
  const hideLoading = message.loading('登录中...')
  try {
    const {data, code} = await userLogin(formModel)
    if (code === 200 && data) {
      uStore.setToken(data.token)
      //同时获取用户信息
      const res = await getUserInfo()
      uStore.setUser(res.data)
      message.success("登录成功")
      //跳转到后台页面
      await router.push('/')
    }
  } catch (e) {
    message.error(e.message || '登录异常')
    await getImgData() //刷新验证码
  } finally {
    hideLoading()
  }
}
onMounted(() => {
  getImgData()
})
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

      .captcha_div {
        display: flex;
        justify-content: space-between;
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
